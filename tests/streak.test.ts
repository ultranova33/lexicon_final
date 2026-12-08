import { describe, expect, it } from 'vitest';
import { localDay, weekday, weekStart } from '@/lib/day';
import { celebration, evaluateStreak } from '@/lib/streak';

// 2026-12-07 is a Monday
describe('streak and weekly freeze', () => {
  it('counts consecutive days and does not punish an unfinished today', () => {
    expect(evaluateStreak(['2026-12-07', '2026-12-08'], '2026-12-09')).toMatchObject({ streak: 2, best: 2, freezeUsedOn: null });
  });
  it('covers the first missed day of a week automatically', () => {
    const s = evaluateStreak(['2026-12-07', '2026-12-09'], '2026-12-09');
    expect(s.streak).toBe(2);
    expect([...s.frozen]).toEqual(['2026-12-08']);
    expect(s.freezeUsedOn).toBe('2026-12-08');
  });
  it('breaks on a second miss in the same week', () => {
    expect(evaluateStreak(['2026-12-07', '2026-12-09', '2026-12-11'], '2026-12-11').streak).toBe(1);
  });
  it('gives a new freeze each Monday and never carries one over', () => {
    const s = evaluateStreak(['2026-12-11', '2026-12-13', '2026-12-15'], '2026-12-15');
    expect(s.streak).toBe(3); // 12th uses last week's, 14th uses this week's
    expect([...s.frozen]).toEqual(['2026-12-12', '2026-12-14']);
  });
  it('is zero with no reading', () => {
    expect(evaluateStreak([], '2026-12-09')).toMatchObject({ streak: 0, best: 0 });
  });
});

describe('reading day', () => {
  const at = (iso: string) => Date.parse(iso);
  it('rolls over at 03:00 in the reader\'s time zone', () => {
    expect(localDay(at('2026-12-09T02:59:00+05:30'), 'Asia/Kolkata')).toBe('2026-12-08');
    expect(localDay(at('2026-12-09T03:00:00+05:30'), 'Asia/Kolkata')).toBe('2026-12-09');
  });
  it('knows the week starts on Monday', () => {
    expect(weekday('2026-12-07')).toBe(0);
    expect(weekStart('2026-12-13')).toBe('2026-12-07');
  });
});

describe('confetti', () => {
  const days = ['2026-12-07', '2026-12-08'];
  it('comes on every third day of a streak', () => {
    expect(celebration(days, '2026-12-09')).toBe(3);
    expect(celebration([...days, '2026-12-09'], '2026-12-10')).toBe(0);
    expect(celebration([...days, '2026-12-09', '2026-12-10', '2026-12-11'], '2026-12-12')).toBe(6);
  });
  it('only for the first read of the day', () => {
    expect(celebration([...days, '2026-12-09'], '2026-12-09')).toBe(0);
  });
});
