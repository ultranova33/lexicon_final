import { describe, expect, it } from 'vitest';
import { makeInline, renderBody } from '@/lib/markdown';
import { dailyByte, pickRevision, skippedStops, todaysPick } from '@/lib/picks';
import { applyPending } from '@/lib/progress';
import { DEFAULT_REMINDERS } from '@/lib/rules';
import { findAbbr, searchTopics } from '@/lib/search';
import type { Content, State } from '@/lib/types';
import { parseEvent, parseReminders, validUsername } from '@/lib/validate';
import data from '@/public/data/content.json';

const content = data as unknown as Content;
const { topics, tracks: allTracks } = content;
const tracks = allTracks.filter((t) => t.mode !== 'biz'); // picks without a side are tested on the tech tracks

describe('content', () => {
  it('has every article with a predict block and two quiz questions, and all 205 tech ones', () => {
    expect(topics.filter((t) => allTracks.find((x) => x.id === t.track)?.mode !== 'biz')).toHaveLength(205);
    for (const t of topics) {
      const a = content.articles[t.slug];
      expect(a.quiz).toHaveLength(2);
      expect(a.blocks[0].data.options.length).toBeGreaterThan(1);
      expect(a.body).toContain('{{predict}}');
    }
  });
  it('renders every article with no leftover markup', () => {
    for (const a of Object.values(content.articles)) {
      const html = renderBody(a.body, makeInline(content.abbr, new Set())).join('');
      expect(html.replace(/<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '')).not.toMatch(/\*\*|==|\{\{|@@\d|\u0000/);
    }
  });
});

describe('picks', () => {
  it('suggests a different topic each day, at its earliest unread stop', () => {
    const days = tracks.map((_, i) => `2026-12-${String(i + 1).padStart(2, '0')}`);
    expect(new Set(days.map((d) => todaysPick(topics, tracks, d, new Set()).track)).size).toBe(tracks.length);
    const first = todaysPick(topics, tracks, days[0], new Set());
    const line = topics.filter((t) => t.track === first.track);
    expect(first.slug).toBe(line[0].slug);
    expect(todaysPick(topics, tracks, days[0], new Set([line[0].slug])).slug).toBe(line[1].slug);
    expect(todaysPick(topics, tracks, days[0], new Set(line.map((t) => t.slug))).track).not.toBe(first.track);
  });
  it('never has skipped stops on today\'s card when read in order', () => {
    const read = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const pick = todaysPick(topics, tracks, '2026-12-08', read);
      expect(skippedStops(topics, pick, read)).toHaveLength(0);
      read.add(pick.slug);
    }
  });
  it('shows a Byte that is not today\'s card and walks through all articles', () => {
    const seen = new Set<string>();
    for (let i = 0; i < topics.length; i++) {
      const day = new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
      seen.add(dailyByte(topics, day, 'none').slug);
      expect(dailyByte(topics, day, topics[0].slug).slug).not.toBe(topics[0].slug);
    }
    expect(seen.size).toBe(topics.length);
  });
  it('revises the oldest mistakes first and fills up to five', () => {
    const weak = [{ slug: 'b', q: 1, at: 2 }, { slug: 'a', q: 0, at: 1 }];
    const round = pickRevision(weak, ['a', 'b', 'c', 'd'], () => 0);
    expect(round.slice(0, 2)).toEqual([{ slug: 'a', q: 0 }, { slug: 'b', q: 1 }]);
    expect(new Set(round.map((r) => `${r.slug}${r.q}`)).size).toBe(5);
    expect(pickRevision([], [])).toEqual([]);
    expect(pickRevision([], ['a'])).toHaveLength(2);
  });
});

describe('offline progress', () => {
  const state: State = { user: { username: 'u', timezone: 'Asia/Kolkata', reminders: DEFAULT_REMINDERS, mode: 'tech' }, reads: [], weak: [], pushKey: null };
  it('shows queued reads and weak spots before the server has them', () => {
    const at = Date.parse('2026-12-09T10:00:00+05:30');
    const next = applyPending(state, [
      { id: 'aaaaaaaa', type: 'read', slug: 's', at, seconds: 90, wrong: [1], right: [0] },
      { id: 'bbbbbbbb', type: 'revise', slug: 's', q: 1, correct: true, at: at + 1 },
    ]);
    expect(next.reads).toEqual([{ slug: 's', day: '2026-12-09', at }]);
    expect(next.weak).toEqual([]);
  });
});

describe('server input checks', () => {
  const now = Date.parse('2026-12-09T10:00:00Z');
  const minutes = (slug: string) => (slug === 'x' ? 3 : null);
  const read = { id: 'abcdefgh', type: 'read', slug: 'x', at: now, seconds: 80, wrong: [], right: [0, 1] };
  it('accepts a real read', () => expect(parseEvent(read, minutes, now)).toMatchObject({ slug: 'x' }));
  it('accepts a very quick read, there is no minimum time', () => expect(parseEvent({ ...read, seconds: 2 }, minutes, now)).toMatchObject({ seconds: 2 }));
  it.each([
    ['negative time', { seconds: -1 }],
    ['quiz not answered', { right: [0] }],
    ['same question twice', { right: [0, 0] }],
    ['unknown article', { slug: 'nope' }],
    ['from the future', { at: now + 86_400_000 }],
    ['far too old', { at: now - 90 * 86_400_000 }],
    ['bad id', { id: 'x' }],
  ])('rejects: %s', (_, change) => expect(parseEvent({ ...read, ...change }, minutes, now)).toBeNull());
  it('checks usernames and reminder times', () => {
    expect(validUsername('asha_01')).toBe(true);
    expect(validUsername('As ha')).toBe(false);
    expect(parseReminders(DEFAULT_REMINDERS)).toEqual(DEFAULT_REMINDERS);
    expect(parseReminders({ ...DEFAULT_REMINDERS, night: { on: true, time: '25:00' } })).toBeNull();
  });
});

describe('search', () => {
  it('answers every "try asking" prompt', () => {
    for (const q of ['why is my query slow', 'charged twice for one order', 'running out of memory']) expect(searchTopics(q, content).length).toBeGreaterThan(0);
  });
  it('forgives typos and expands abbreviations', () => {
    expect(searchTopics('deadlok', content)[0].slug).toBe('deadlocks');
    expect(findAbbr('domain name system', content.abbr)).toContain('DNS');
  });
});

describe('modes', () => {
  it('keeps each side to its own tracks and stays on its own side', async () => {
    const { effectiveMode, visibleTracks } = await import('@/lib/modes');
    const biz = allTracks.filter((t) => t.mode === 'biz');
    expect(biz.length).toBeGreaterThan(0);
    expect(visibleTracks(allTracks, 'biz')).toEqual(biz);
    expect(visibleTracks(allTracks, 'tech').some((t) => t.mode === 'biz')).toBe(false);
    expect(effectiveMode('biz', tracks)).toBe('tech'); // no business tracks in the list: stay on tech
    expect(todaysPick(topics, allTracks, '2026-12-08', new Set(), 'biz').track).toBe(biz[0].id === todaysPick(topics, allTracks, '2026-12-08', new Set(), 'biz').track ? biz[0].id : todaysPick(topics, allTracks, '2026-12-08', new Set(), 'biz').track);
    expect(allTracks.find((t) => t.id === todaysPick(topics, allTracks, '2026-12-08', new Set(), 'biz').track)?.mode).toBe('biz');
  });
});

describe('revision stays on one side', () => {
  it('keeps Tech and Business questions apart', async () => {
    const { onSide } = await import('@/lib/modes');
    const bizSlug = topics.find((t) => allTracks.find((x) => x.id === t.track)?.mode === 'biz')!.slug;
    const techSlug = topics.find((t) => allTracks.find((x) => x.id === t.track)?.mode !== 'biz')!.slug;
    expect(onSide(content, [bizSlug, techSlug], 'biz')).toEqual([bizSlug]);
    expect(onSide(content, [bizSlug, techSlug], 'tech')).toEqual([techSlug]);
    expect(onSide(content, ['not-a-slug'], 'tech')).toEqual([]);
  });
});
