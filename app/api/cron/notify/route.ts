// Called every 15 minutes by Supabase Cron (db/cron.sql) with a secret header.
import { eq, inArray } from 'drizzle-orm';
import crypto from 'node:crypto';
import webpush from 'web-push';
import { dayNumber, localDay, wallClock } from '@/lib/day';
import { todaysPick } from '@/lib/picks';
import { dueReminder, PAUSE_TEXT, reminderText } from '@/lib/reminders';
import { content } from '@/lib/server/content';
import { db } from '@/lib/server/db';
import { fail, guard, json } from '@/lib/server/http';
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
    const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, APP_URL } = process.env;
    if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) return fail('Push keys are not set.', 500);
    const subject = APP_URL?.startsWith('https://') ? APP_URL : 'https://lexicon.invalid';
    webpush.setVapidDetails(subject, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

    const subs = await db().select().from(pushSubscriptions);
    const ids = [...new Set(subs.map((s) => s.userId))];
    if (!ids.length) return json({ sent: 0 });
    const [people, done, log] = await Promise.all([
      db().select().from(users).where(inArray(users.id, ids)),
      db().select({ userId: reads.userId, slug: reads.slug, day: reads.localDay }).from(reads).where(inArray(reads.userId, ids)),
      db().select().from(notificationLog).where(inArray(notificationLog.userId, ids)),
    ]);

    const now = Date.now();
    let sent = 0;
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

      const pick = todaysPick(content.topics, content.tracks, user.track, new Set(mine.map((r) => r.slug)));
      const info = { title: pick.title, hook: content.articles[pick.slug].hook, streak: evaluateStreak(mine.map((r) => r.day), today).streak };
      const payload = JSON.stringify(
        slot === 'pause'
          ? { title: 'Lexicon', body: PAUSE_TEXT, url: '/' }
          : { title: 'Lexicon', body: reminderText(slot, today, info), url: `/#/read/${pick.slug}` },
      );
      for (const sub of subs.filter((s) => s.userId === user.id)) {
        try {
          await webpush.sendNotification({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, payload, { TTL: 3600 });
          sent++;
        } catch (error) {
          const status = (error as { statusCode?: number }).statusCode;
          if (status === 404 || status === 410) await db().delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, sub.endpoint));
        }
      }
    }
    return json({ sent });
  });
