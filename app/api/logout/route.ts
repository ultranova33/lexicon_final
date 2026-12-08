import { and, eq } from 'drizzle-orm';
import { currentUser, endSession } from '@/lib/server/auth';
import { db } from '@/lib/server/db';
import { json, open } from '@/lib/server/http';
import { pushSubscriptions } from '@/lib/server/schema';

export const POST = open(async (body) => {
  // a logged out phone should stop getting this reader's reminders
  const user = await currentUser();
  if (user && typeof body.endpoint === 'string') {
    await db().delete(pushSubscriptions).where(and(eq(pushSubscriptions.endpoint, body.endpoint), eq(pushSubscriptions.userId, user.id)));
  }
  await endSession();
  return json({ ok: true });
});
