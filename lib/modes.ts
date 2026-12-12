// Tech and Business sides of the app. Nobody is locked in: switching is one tap and the streak is shared.
import type { Content, Mode, Track } from './types';

export type Side = 'tech' | 'biz';
export const isMode = (v: unknown): v is Mode => v === 'tech' || v === 'biz';
export const MODE_LABELS: [Mode, string][] = [['tech', 'Tech'], ['biz', 'Business']];

export const sideOf = (track: Track | undefined): Side => (track?.mode === 'biz' ? 'biz' : 'tech');
/** Until Business articles are published, everyone is simply on Tech and no switch is shown. */
export const hasBiz = (tracks: Track[]) => tracks.some((t) => t.mode === 'biz');
export const effectiveMode = (mode: Mode, tracks: Track[]): Mode => (hasBiz(tracks) ? mode : 'tech');
export const visibleTracks = (tracks: Track[], mode: Mode) => tracks.filter((t) => sideOf(t) === mode);

export const NOTICE_VERSION = '1';
export const NOTICE_TEXT = 'Lexicon\u2019s business articles are for learning only. They are not investment, tax or legal advice, and Lexicon is not a SEBI registered adviser or analyst. Figures can be out of date, so check the sources in each article before deciding anything. Never invest money you cannot afford to lose.';
export const NOTICE_SHORT = 'Education only, not investment advice. Figures can be out of date: check the sources above.';
export const NOTICE_KEY = 'lx.notice';
export const INTRO_KEY = 'lx.myb';

/** Keeps only the slugs written for one side, so revision and weak spots never mix Tech with Business. */
export function onSide(content: Pick<Content, 'tracks' | 'topics'>, slugs: string[], side: Side): string[] {
  const biz = new Set(content.tracks.filter((t) => t.mode === 'biz').map((t) => t.id));
  const trackOf = new Map(content.topics.map((t) => [t.slug, t.track]));
  return slugs.filter((s) => {
    const track = trackOf.get(s);
    return track !== undefined && biz.has(track) === (side === 'biz');
  });
}
