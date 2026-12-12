import { isMode } from '@/lib/modes';
import { DEFAULT_REMINDERS } from '@/lib/rules';
import { hashSecret, newRecoveryCode, startSession, tooManySignups } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { fail, json, open } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { normaliseUsername, validPassword, validTimeZone, validUsername } from '@/lib/validate';

export const POST = open(async (body, req) => {
  const username = normaliseUsername(body.username);
  if (!validUsername(username)) return fail('Usernames are 3 to 20 characters: a to z, 0 to 9 and _.');
  if (!validPassword(body.password)) return fail('Use a password of at least 8 characters.');
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (await tooManySignups(ip)) return fail('Lots of new accounts from your network just now. Try again in 15 minutes.', 429);
  const recoveryCode = newRecoveryCode();
  const [user] = await db().insert(users).values({
    username,
    passwordHash: await hashSecret(body.password),
    recoveryHash: await hashSecret(recoveryCode),
    mode: isMode(body.mode) ? body.mode : 'tech',
    timezone: validTimeZone(body.timezone) ? body.timezone : 'Asia/Kolkata',
    reminders: DEFAULT_REMINDERS,
  }).onConflictDoNothing().returning({ id: users.id });
  if (!user) return fail('That username is taken. Try another.', 409);
  await startSession(user.id);
  return json({ recoveryCode });
});
