import { eq } from 'drizzle-orm';
import { currentUser } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { fail, guard, json } from '@/lib/server/http';
import { users } from '@/lib/server/schema';
import { loadState } from '@/lib/server/state';

export const dynamic = 'force-dynamic';

export const GET = () =>
  guard(async () => {
    const user = await currentUser();
    if (!user) return fail('Not logged in.', 401);
    await db().update(users).set({ lastSeenAt: new Date() }).where(eq(users.id, user.id));
    return json(await loadState(user));
  });
