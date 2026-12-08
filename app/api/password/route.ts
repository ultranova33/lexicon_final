import { eq } from 'drizzle-orm';
import { checkSecret, clearFailures, endAllSessions, hashSecret, recordFailure, startSession, tooManyFailures } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { validPassword } from '@/lib/validate';

export const POST = signedIn(async (user, body) => {
  if (!validPassword(body.next)) return fail('Use a new password of at least 8 characters.');
  if (await tooManyFailures(user.username)) return fail('Too many tries. Wait 15 minutes, then try again.', 429);
  if (typeof body.current !== 'string' || !(await checkSecret(user.passwordHash, body.current))) {
    await recordFailure(user.username);
    return fail('Your current password is not right.', 403);
  }
  await db().update(users).set({ passwordHash: await hashSecret(body.next) }).where(eq(users.id, user.id));
  await clearFailures(user.username);
  await endAllSessions(user.id); // other devices are signed out
  await startSession(user.id);
  return json({ ok: true });
});
