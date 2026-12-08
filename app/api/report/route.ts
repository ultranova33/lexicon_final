import { and, eq, gt, sql } from 'drizzle-orm';
import { minutesOf } from '@/lib/server/content';
import { db } from '@/lib/server/db';
import { fail, json, signedIn } from '@/lib/server/http';
import { errorReports } from '@/lib/server/schema';

export const POST = signedIn(async (user, body) => {
  const slug = typeof body.slug === 'string' ? body.slug : '';
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 1000) : '';
  if (minutesOf(slug) === null || note.length < 3) return fail('Tell us a little about what looks wrong.');
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(errorReports)
    .where(and(eq(errorReports.userId, user.id), gt(errorReports.createdAt, new Date(Date.now() - 86_400_000))));
  if (n >= 20) return fail('That is a lot of reports for one day. Try again tomorrow.', 429);
  await db().insert(errorReports).values({ userId: user.id, slug, note });
  return json({ ok: true });
});
