import { eq } from 'drizzle-orm';
import { checkSecret, clearFailures, endAllSessions, hashSecret, newRecoveryCode, normaliseCode, recordFailure, startSession, tooManyFailures } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { fail, json, open } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { normaliseUsername, validPassword, validUsername } from '@/lib/validate';

export const POST = open(async (body) => {
  const username = normaliseUsername(body.username);
  if (!validPassword(body.password)) return fail('Use a new password of at least 8 characters.');
  if (!validUsername(username)) return fail('That username and code do not match.', 401);
  if (await tooManyFailures(username)) return fail('Too many tries. Wait 15 minutes, then try again.', 429);
  const [user] = await db().select().from(users).where(eq(users.username, username)).limit(1);
  if (!user || !(await checkSecret(user.recoveryHash, normaliseCode(body.code)))) {
    await recordFailure(username);
    return fail('That username and code do not match.', 401);
  }
  const recoveryCode = newRecoveryCode(); // each code works once
  await db().update(users).set({ passwordHash: await hashSecret(body.password), recoveryHash: await hashSecret(recoveryCode) }).where(eq(users.id, user.id));
  await clearFailures(username);
  await endAllSessions(user.id);
  await startSession(user.id);
  return json({ recoveryCode });
});
