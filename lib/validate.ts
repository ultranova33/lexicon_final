// Input rules used by the server (and by the forms, for friendly messages).
import { isTimeZone } from './day';
import { minimumSeconds, SLOTS } from './rules';
import type { Reminders, SyncEvent } from './types';

export const normaliseUsername = (v: unknown) => (typeof v === 'string' ? v.trim().toLowerCase() : '');
export const validUsername = (v: string) => /^[a-z0-9_]{3,20}$/.test(v);
export const validPassword = (v: unknown): v is string => typeof v === 'string' && v.length >= 8 && v.length <= 200;
export const validTimeZone = (v: unknown): v is string => typeof v === 'string' && v.length <= 64 && isTimeZone(v);

export function parseReminders(v: unknown): Reminders | null {
  if (!v || typeof v !== 'object') return null;
  const out = {} as Reminders;
  for (const slot of SLOTS) {
    const s = (v as Record<string, { on?: unknown; time?: unknown }>)[slot];
    if (!s || typeof s.on !== 'boolean' || typeof s.time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(s.time)) return null;
    out[slot] = { on: s.on, time: s.time };
  }
  return out;
}

const DAY = 86_400_000;
const isQuestion = (v: unknown) => v === 0 || v === 1;

/** Returns the event if it is believable, otherwise null. `minutes` is null for an unknown article. */
export function parseEvent(raw: unknown, minutesOf: (slug: string) => number | null, now: number): SyncEvent | null {
  const e = raw as Record<string, unknown> | null;
  if (!e || typeof e.id !== 'string' || !/^[\w-]{8,64}$/.test(e.id) || typeof e.slug !== 'string') return null;
  const minutes = minutesOf(e.slug);
  // offline reads can arrive late, but not from the future or from long ago
  if (minutes === null || typeof e.at !== 'number' || !(e.at <= now + 5 * 60_000 && e.at >= now - 60 * DAY)) return null;
  const at = Math.min(e.at, now);
  if (e.type === 'revise') {
    if (!isQuestion(e.q) || typeof e.correct !== 'boolean') return null;
    return { id: e.id, type: 'revise', slug: e.slug, q: e.q as number, correct: e.correct, at };
  }
  if (e.type === 'read') {
    const { wrong, right, seconds } = e;
    if (!Array.isArray(wrong) || !Array.isArray(right) || ![...wrong, ...right].every(isQuestion)) return null;
    if (wrong.length + right.length !== 2 || new Set([...wrong, ...right]).size !== 2) return null; // both quiz questions answered
    if (typeof seconds !== 'number' || !(seconds >= minimumSeconds(minutes))) return null;
    return { id: e.id, type: 'read', slug: e.slug, at, seconds: Math.min(Math.round(seconds), 7200), wrong: wrong as number[], right: right as number[] };
  }
  return null;
}
