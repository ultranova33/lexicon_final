import { eq } from 'drizzle-orm';
import { isTrack } from '@/lib/server/content';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { parseReminders } from '@/lib/validate';

export const POST = signedIn(async (user, body) => {
  const change: Partial<typeof users.$inferInsert> = {};
  if (body.track !== undefined) {
    if (!isTrack(body.track)) return fail('Unknown topic.');
    change.track = body.track;
  }
  if (body.reminders !== undefined) {
    const reminders = parseReminders(body.reminders);
    if (!reminders) return fail('Check the reminder times.');
    change.reminders = reminders;
  }
  if (Object.keys(change).length) await db().update(users).set(change).where(eq(users.id, user.id));
  return json({ ok: true });
});
