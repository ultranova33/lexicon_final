import { dayNumber } from './day';
import type { Topic, Track, Weak } from './types';

/** Today's card follows the reader's topic in order, so it never skips a stop. */
export function todaysPick(topics: Topic[], tracks: Track[], current: string, read: Set<string>): Topic {
  const start = Math.max(0, tracks.findIndex((t) => t.id === current));
  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[(start + i) % tracks.length].id;
    const next = topics.filter((t) => t.track === track).sort((a, b) => a.order - b.order).find((t) => !read.has(t.slug));
    if (next) return next;
  }
  return topics[0];
}

/** The same Byte for everyone each day, never the same article as today's card. */
export function dailyByte(topics: Topic[], day: string, avoid: string): Topic {
  // 37 shares no factor with the article count, so this walks every article before repeating
  const i = (dayNumber(day) * 37) % topics.length;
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
