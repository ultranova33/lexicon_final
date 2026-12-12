import { and, asc, eq } from 'drizzle-orm';
import { localDay } from '../day';
import { isMode } from '../modes';
import type { State, SyncEvent } from '../types';
import { db } from './db';
import { reads, users, weak } from './schema';

type User = typeof users.$inferSelect;

export async function loadState(user: User): Promise<State> {
  const [done, wrong] = await Promise.all([
    db().select().from(reads).where(eq(reads.userId, user.id)).orderBy(asc(reads.completedAt)),
    db().select().from(weak).where(eq(weak.userId, user.id)),
  ]);
  return {
    user: { username: user.username, timezone: user.timezone, reminders: user.reminders, mode: isMode(user.mode) ? user.mode : 'tech' },
    reads: done.map((r) => ({ slug: r.slug, day: r.localDay, at: r.completedAt.getTime() })),
    weak: wrong.map((w) => ({ slug: w.slug, q: w.questionIndex, at: w.wrongAt.getTime() })),
    pushKey: process.env.VAPID_PUBLIC_KEY ?? null,
  };
}

/** Safe to receive the same event twice: the device retries until it hears back. */
export async function applyEvents(user: User, events: SyncEvent[]) {
  await db().transaction(async (tx) => {
    const miss = (slug: string, q: number, at: Date) =>
      tx.insert(weak).values({ userId: user.id, slug, questionIndex: q, wrongAt: at }).onConflictDoNothing();
    const clear = (slug: string, q: number) =>
      tx.delete(weak).where(and(eq(weak.userId, user.id), eq(weak.slug, slug), eq(weak.questionIndex, q)));
    for (const e of [...events].sort((a, b) => a.at - b.at)) {
      const at = new Date(e.at);
      if (e.type === 'read') {
        const added = await tx.insert(reads).values({
          userId: user.id, eventId: e.id, slug: e.slug, completedAt: at,
          localDay: localDay(e.at, user.timezone), seconds: e.seconds, quizScore: e.right.length,
        }).onConflictDoNothing().returning({ id: reads.eventId });
        if (!added.length) continue;
        for (const q of e.wrong) await miss(e.slug, q, at);
        for (const q of e.right) await clear(e.slug, q);
      } else if (e.correct) await clear(e.slug, e.q);
      else await miss(e.slug, e.q, at);
    }
  });
}
