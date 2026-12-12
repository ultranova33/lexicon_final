import { dayNumber } from './day';
import { sideOf, type Side } from './modes';
import type { Topic, Track, Weak } from './types';

/** The next unread stop on one topic's line. */
export function nextUnread(topics: Topic[], track: string, read: Set<string>): Topic | undefined {
  return topics.filter((t) => t.track === track).sort((a, b) => a.order - b.order).find((t) => !read.has(t.slug));
}

/**
 * Today's suggestion. Nobody is tied to a topic: it moves to a different one each day,
 * and always offers that topic's earliest unread stop. The reader is free to pick anything else.
 */
export function todaysPick(topics: Topic[], allTracks: Track[], day: string, read: Set<string>, side?: Side): Topic {
  const tracks = side ? allTracks.filter((t) => sideOf(t) === side) : allTracks;
  const start = dayNumber(day) % tracks.length;
  for (let i = 0; i < tracks.length; i++) {
    const next = nextUnread(topics, tracks[(start + i) % tracks.length].id, read);
    if (next) return next;
  }
  return topics.find((t) => tracks.some((x) => x.id === t.track)) ?? topics[0];
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** The same Byte for everyone each day, never the same article as today's card. */
export function dailyByte(topics: Topic[], day: string, avoid: string): Topic {
  // a step with no factor in common with the article count walks every article before repeating
  let step = 37;
  while (gcd(step, topics.length) !== 1) step++;
  const i = (dayNumber(day) * step) % topics.length;
  return topics[i].slug === avoid ? topics[(i + 1) % topics.length] : topics[i];
}

/** Up to two unread stops just before this one. */
export function skippedStops(topics: Topic[], topic: Topic, read: Set<string>): Topic[] {
  const line = topics.filter((t) => t.track === topic.track).sort((a, b) => a.order - b.order);
  const i = line.findIndex((t) => t.slug === topic.slug);
  return line.slice(Math.max(0, i - 2), i).filter((t) => !read.has(t.slug));
}

/** How many questions a round will have: two per article read, five at most. */
export const revisionSize = (read: Set<string>) => Math.min(5, read.size * 2);

export type RevisionItem = { slug: string; q: number };

/** Five questions: the oldest mistakes first, then a mix from articles already read. */
export function pickRevision(weak: Weak[], read: string[], random: () => number = Math.random, size = 5): RevisionItem[] {
  const picked: RevisionItem[] = [...weak].sort((a, b) => a.at - b.at).slice(0, size).map(({ slug, q }) => ({ slug, q }));
  const taken = new Set(picked.map((p) => `${p.slug}:${p.q}`));
  const rest = [...new Set(read)].flatMap((slug) => [0, 1].map((q) => ({ slug, q }))).filter((p) => !taken.has(`${p.slug}:${p.q}`));
  while (picked.length < size && rest.length) picked.push(rest.splice(Math.floor(random() * rest.length), 1)[0]);
  return picked;
}
