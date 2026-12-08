import { eq } from 'drizzle-orm';
import { checkSecret, clearFailures, recordFailure, startSession, tooManyFailures } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { fail, json, open } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { normaliseUsername, validPassword, validUsername } from '@/lib/validate';

export const POST = open(async (body) => {
  const username = normaliseUsername(body.username);
  if (!validUsername(username) || !validPassword(body.password)) return fail('Wrong username or password.', 401);
  if (await tooManyFailures(username)) return fail('Too many tries. Wait 15 minutes, then try again.', 429);
  const [user] = await db().select().from(users).where(eq(users.username, username)).limit(1);
  if (!user || !(await checkSecret(user.passwordHash, body.password))) {
    await recordFailure(username);
    return fail('Wrong username or password.', 401);
  }
  await clearFailures(username);
  await startSession(user.id);
  return json({ ok: true });
});
