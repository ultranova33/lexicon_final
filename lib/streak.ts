import { addDays, weekStart } from './day';

/** Confetti is saved for every third day of a streak. */
export const CELEBRATE_EVERY = 3;

export type Streak = { streak: number; best: number; frozen: Set<string>; freezeUsedOn: string | null };

/**
 * One freeze per Monday-to-Sunday week. It is applied automatically to the first missed
 * day of that week, is gone once used, and never carries over.
 */
export function evaluateStreak(readDays: Iterable<string>, today: string): Streak {
  const days = new Set(readDays);
  const frozen = new Set<string>();
  const usedWeeks = new Map<string, string>();
  let run = 0;
  let best = 0;
  const first = [...days].sort()[0];
  if (first) {
    for (let day = first; day <= today; day = addDays(day, 1)) {
      if (days.has(day)) run++;
      else if (day === today) break; // today is not over yet
      else if (run > 0 && !usedWeeks.has(weekStart(day))) {
        usedWeeks.set(weekStart(day), day);
        frozen.add(day);
      } else run = 0;
      best = Math.max(best, run);
    }
  }
  return { streak: run, best, frozen, freezeUsedOn: usedWeeks.get(weekStart(today)) ?? null };
}

/** The streak to celebrate if finishing an article now earns confetti, otherwise 0. */
export function celebration(readDays: Iterable<string>, today: string): number {
  const days = new Set(readDays);
  if (days.has(today)) return 0; // only the first read of the day moves the streak
  const { streak } = evaluateStreak(days.add(today), today);
  return streak % CELEBRATE_EVERY === 0 ? streak : 0;
}
