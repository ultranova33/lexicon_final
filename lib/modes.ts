// Tech and Business sides of the app. Nobody is locked in: Both is a choice, and so is switching.
import { dayNumber } from './day';
import type { Mode, Track } from './types';

export type Side = 'tech' | 'biz';
export const isMode = (v: unknown): v is Mode => v === 'tech' || v === 'biz' || v === 'both';
export const MODE_LABELS: [Mode, string][] = [['tech', 'Tech'], ['biz', 'Business'], ['both', 'Both']];

export const sideOf = (track: Track | undefined): Side => (track?.mode === 'biz' ? 'biz' : 'tech');
/** Until Business articles are published, everyone is simply on Tech and no switch is shown. */
export const hasBiz = (tracks: Track[]) => tracks.some((t) => t.mode === 'biz');
export const effectiveMode = (mode: Mode, tracks: Track[]): Mode => (hasBiz(tracks) ? mode : 'tech');
export const visibleTracks = (tracks: Track[], mode: Mode) => tracks.filter((t) => mode === 'both' || sideOf(t) === mode);

/** The sides on offer today, today's card first. With Both, the sides take turns day by day. */
export function sidesToday(mode: Mode, day: string): Side[] {
  if (mode !== 'both') return [mode];
  return dayNumber(day) % 2 === 0 ? ['tech', 'biz'] : ['biz', 'tech'];
}

export const NOTICE_VERSION = '1';
export const NOTICE_TEXT = 'Lexicon\u2019s business articles are for learning only. They are not investment, tax or legal advice, and Lexicon is not a SEBI registered adviser or analyst. Figures can be out of date, so check the sources in each article before deciding anything. Never invest money you cannot afford to lose.';
export const NOTICE_SHORT = 'Education only, not investment advice. Figures can be out of date: check the sources above.';
