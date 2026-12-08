import { localDay } from './day';
import type { State, SyncEvent, Weak } from './types';

/** Shows events that have not reached the server yet, so offline reading still counts on screen. */
export function applyPending(state: State, events: SyncEvent[]): State {
  let reads = state.reads;
  let weak: Weak[] = state.weak;
  const mark = (slug: string, q: number, wrong: boolean, at: number) => {
    const had = weak.some((w) => w.slug === slug && w.q === q);
    if (!wrong) weak = weak.filter((w) => !(w.slug === slug && w.q === q));
    else if (!had) weak = [...weak, { slug, q, at }];
  };
  for (const e of events) {
    if (e.type === 'read') {
      reads = [...reads, { slug: e.slug, day: localDay(e.at, state.user.timezone), at: e.at }];
      e.wrong.forEach((q) => mark(e.slug, q, true, e.at));
      e.right.forEach((q) => mark(e.slug, q, false, e.at));
    } else mark(e.slug, e.q, !e.correct, e.at);
  }
  return { ...state, reads, weak };
}
