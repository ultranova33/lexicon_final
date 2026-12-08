import { eq } from 'drizzle-orm';
import { minutesOf } from '@/lib/server/content';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { applyEvents, loadState } from '@/lib/server/state';
import type { SyncEvent } from '@/lib/types';
import { parseEvent, validTimeZone } from '@/lib/validate';

export const POST = signedIn(async (user, body) => {
  // events recorded by someone else on a shared phone must not land here
  if (body.username !== user.username) return fail('These reads belong to another account.', 409);
  if (!Array.isArray(body.events) || body.events.length > 200) return fail('Too many events.');
  if (validTimeZone(body.timezone) && body.timezone !== user.timezone) {
    await db().update(users).set({ timezone: body.timezone }).where(eq(users.id, user.id));
    user.timezone = body.timezone;
  }
  const now = Date.now();
  const events = body.events.map((e) => parseEvent(e, minutesOf, now)).filter((e): e is SyncEvent => e !== null);
  await applyEvents(user, events);
  await db().update(users).set({ lastSeenAt: new Date() }).where(eq(users.id, user.id));
  return json(await loadState(user));
});
