import { describe, expect, it } from 'vitest';
import { dueReminder, reminderText } from '@/lib/reminders';
import { DEFAULT_REMINDERS, SLOTS } from '@/lib/rules';

const at = (h: number, m = 0) => h * 60 + m;
const base = { reminders: DEFAULT_REMINDERS, minutes: at(8, 30), readToday: false, daysSinceOpen: 0, sentToday: [] as string[], pauseSent: false };

describe('reminders', () => {
  it('sends each slot once, inside its window', () => {
    expect(dueReminder(base)).toBe('morning');
    expect(dueReminder({ ...base, minutes: at(8, 29) })).toBeNull();
    expect(dueReminder({ ...base, minutes: at(9, 0) })).toBeNull();
    expect(dueReminder({ ...base, sentToday: ['morning'], minutes: at(8, 45) })).toBeNull();
    expect(dueReminder({ ...base, sentToday: ['morning'], minutes: at(17, 30) })).toBe('evening');
  });
  it('stops as soon as the reader has read', () => {
    for (const minutes of [at(8, 30), at(17, 30), at(21, 30)]) expect(dueReminder({ ...base, readToday: true, minutes })).toBeNull();
  });
  it('respects a switched off slot', () => {
    const reminders = { ...DEFAULT_REMINDERS, morning: { on: false, time: '08:30' } };
    expect(dueReminder({ ...base, reminders })).toBeNull();
  });
  it('drops to one a day after 5 quiet days', () => {
    expect(dueReminder({ ...base, daysSinceOpen: 5 })).toBe('morning');
    expect(dueReminder({ ...base, daysSinceOpen: 5, minutes: at(17, 30) })).toBeNull();
  });
  it('says it is pausing once after 14 days, then stays quiet', () => {
    expect(dueReminder({ ...base, daysSinceOpen: 14 })).toBe('pause');
    expect(dueReminder({ ...base, daysSinceOpen: 20, pauseSent: true })).toBeNull();
  });
  it('never repeats a line two days running and has no em dashes', () => {
    for (const slot of SLOTS) {
      for (const streak of [0, 9]) {
        const lines = Array.from({ length: 25 }, (_, i) => reminderText(slot, new Date(Date.UTC(2026, 11, 1 + i)).toISOString().slice(0, 10), { title: 'DNS', hook: 'Why?', streak }));
        lines.forEach((line, i) => {
          expect(line).not.toBe(lines[i - 1]);
          expect(line).not.toMatch(/—|\{|\}/);
          if (streak < 2) expect(line).not.toContain('day streak');
        });
      }
    }
  });
});
