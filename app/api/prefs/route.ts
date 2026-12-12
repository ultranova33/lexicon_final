import { eq } from 'drizzle-orm';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { isMode } from '@/lib/modes';
import { parseReminders } from '@/lib/validate';

export const POST = signedIn(async (user, body) => {
  const change: Partial<typeof users.$inferInsert> = {};
  if (body.reminders !== undefined) {
    const reminders = parseReminders(body.reminders);
    if (!reminders) return fail('Check the reminder times.');
    change.reminders = reminders;
  }
  if (body.mode !== undefined) {
    if (!isMode(body.mode)) return fail('Pick Tech, Business or Both.');
    change.mode = body.mode;
  }
  if (Object.keys(change).length) await db().update(users).set(change).where(eq(users.id, user.id));
  return json({ ok: true });
});
