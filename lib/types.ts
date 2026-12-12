export type Mode = 'tech' | 'biz';
export type Track = { id: string; name: string; color: string; mode?: 'tech' | 'biz'; group?: string };
export type Topic = { track: string; sub: string; order: number; title: string; slug: string; level: number; keywords: string };
export type Question = { q: string; options: string[]; answer: number; why: string };
export type Article = {
  slug: string; title: string; track: string; minutes: number; hook: string; byte: string; teaser: string; explain: string;
  body: string; checked?: boolean;
  /** Business notes: the company card on Home and the at-a-glance box in the article. */
  card?: { name?: string; sector: string; country?: string; does: string; facts: [string, string][] };
  sources: { title: string; url: string }[];
  glossary: { term: string; def: string }[];
  quiz: Question[];
  blocks: { type: string; data: Question }[];
};
export type Content = { tracks: Track[]; topics: Topic[]; articles: Record<string, Article>; abbr: Record<string, [string, string]> };

export type Slot = 'morning' | 'evening' | 'night';
export type Reminders = Record<Slot, { on: boolean; time: string }>;

export type Read = { slug: string; day: string; at: number };
export type Weak = { slug: string; q: number; at: number };
export type Profile = { username: string; timezone: string; reminders: Reminders; mode: Mode };
export type State = { user: Profile; reads: Read[]; weak: Weak[]; pushKey: string | null };

/** Things that happen on the device, possibly offline, and are sent to the server later. */
export type SyncEvent =
  | { id: string; type: 'read'; slug: string; at: number; seconds: number; wrong: number[]; right: number[] }
  | { id: string; type: 'revise'; slug: string; q: number; correct: boolean; at: number };
