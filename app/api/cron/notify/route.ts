// Called every 15 minutes by Supabase Cron (db/cron.sql) with a secret header.
import { inArray } from 'drizzle-orm';
import crypto from 'node:crypto';
import { dayNumber, localDay, wallClock } from '@/lib/day';
import { effectiveMode, isMode, sidesToday } from '@/lib/modes';
import { todaysPick } from '@/lib/picks';
import { dueReminder, PAUSE_TEXT, reminderText } from '@/lib/reminders';
import { content } from '@/lib/server/content';
import { db } from '@/lib/server/db';
import { fail, guard, json } from '@/lib/server/http';
import { pushReady, sendPush } from '@/lib/server/push';
import { notificationLog, pushSubscriptions, reads, users } from '@/lib/server/schema';
import { evaluateStreak } from '@/lib/streak';

export const dynamic = 'force-dynamic';

function authorised(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(req.headers.get('x-cron-secret') ?? '');
  const wanted = Buffer.from(secret);
  return given.length === wanted.length && crypto.timingSafeEqual(given, wanted);
}

export const POST = (req: Request) =>
  guard(async () => {
    if (!authorised(req)) return fail('Not allowed.', 401);
    if (!pushReady()) return fail('Push keys are not set.', 500);

    const subs = await db().select().from(pushSubscriptions);
    const ids = [...new Set(subs.map((s) => s.userId))];
    if (!ids.length) return json({ sent: 0, removed: 0, failed: [] });
    const [people, done, log] = await Promise.all([
      db().select().from(users).where(inArray(users.id, ids)),
      db().select({ userId: reads.userId, slug: reads.slug, day: reads.localDay }).from(reads).where(inArray(reads.userId, ids)),
      db().select().from(notificationLog).where(inArray(notificationLog.userId, ids)),
    ]);

    const now = Date.now();
    let sent = 0;
    let removed = 0;
    const failed: (number | null)[] = [];
    for (const user of people) {
      const today = localDay(now, user.timezone);
      const mine = done.filter((r) => r.userId === user.id);
      const myLog = log.filter((l) => l.userId === user.id);
      const slot = dueReminder({
        reminders: user.reminders,
        minutes: wallClock(now, user.timezone).minutes,
        readToday: mine.some((r) => r.day === today),
        daysSinceOpen: dayNumber(today) - dayNumber(localDay(user.lastSeenAt.getTime(), user.timezone)),
        sentToday: myLog.filter((l) => l.localDay === today).map((l) => l.slot),
        pauseSent: myLog.some((l) => l.slot === 'pause' && l.sentAt > user.lastSeenAt),
      });
      if (!slot) continue;

      // claim the slot first so an overlapping run cannot send twice
      const claimed = await db().insert(notificationLog).values({ userId: user.id, slot, localDay: today }).onConflictDoNothing().returning();
      if (!claimed.length) continue;

      const side = sidesToday(effectiveMode(isMode(user.mode) ? user.mode : 'tech', content.tracks), today)[0];
      const pick = todaysPick(content.topics, content.tracks, today, new Set(mine.map((r) => r.slug)), side);
      const info = { title: pick.title, hook: content.articles[pick.slug].hook, streak: evaluateStreak(mine.map((r) => r.day), today).streak };
      const payload = slot === 'pause'
        ? { title: 'Lexicon', body: PAUSE_TEXT, url: '/' }
        : { title: 'Lexicon', body: reminderText(slot, today, info), url: `/#/read/${pick.slug}` };
      for (const sub of subs.filter((s) => s.userId === user.id)) {
        const result = await sendPush(sub, payload);
        if (result.ok) sent++;
        else if (result.gone) removed++;
        else failed.push(result.status);
      }
    }
    // the counts show up in the cron log, which is the first place to look if reminders stop
    return json({ sent, removed, failed });
  });
