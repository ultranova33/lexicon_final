// Who gets a reminder right now. Pure so it can be tested; the cron route does the sending.
import { dayNumber } from './day';
import { SLOTS } from './rules';
import type { Reminders, Slot } from './types';

export const WINDOW_MINUTES = 30; // cron runs every 15, so a slot is never missed
const QUIET_AFTER_DAYS = 5;
const PAUSE_AFTER_DAYS = 14;

export type Due = Slot | 'pause' | null;

export function dueReminder(input: {
  reminders: Reminders;
  minutes: number; // reader's wall clock, minutes after midnight
  readToday: boolean;
  daysSinceOpen: number;
  sentToday: string[];
  pauseSent: boolean;
}): Due {
  if (input.readToday) return null; // stop as soon as they have read
  let enabled: Slot[] = SLOTS.filter((s) => input.reminders[s].on);
  const due = (slot: Slot) => {
    const [h, m] = input.reminders[slot].time.split(':').map(Number);
    const late = input.minutes - (h * 60 + m);
    return late >= 0 && late < WINDOW_MINUTES;
  };
  if (input.daysSinceOpen >= PAUSE_AFTER_DAYS) {
    return !input.pauseSent && enabled.length > 0 && due(enabled[0]) ? 'pause' : null;
  }
  if (input.daysSinceOpen >= QUIET_AFTER_DAYS) enabled = enabled.slice(0, 1); // one a day
  if (input.sentToday.length >= 3) return null;
  return enabled.find((s) => due(s) && !input.sentToday.includes(s)) ?? null;
}

// {title} and {hook} come from the article, {streak} from the reader. No guilt, no fake urgency.
const COPY: Record<Slot, string[]> = {
  morning: [
    'Next stop: {title}. A few minutes, perfect for the bus.', 'Today\'s read is ready: {title}.', '{hook}',
    'One idea with your morning chai: {title}.', 'Waiting at the stop? {title} fits right there.', 'Fresh ticket: {title}.',
    'Before class: {hook}', 'Three minutes on {title}, then you are done.', 'Good morning. {title} is up next.', 'A small one to start the day: {title}.',
  ],
  evening: [
    'Chai break question: {hook}', '{hook}', 'Curious? {title} has the answer.', 'Something to wonder about: {hook}',
    'Break time. {title} takes a few minutes.', 'Quick one between things: {hook}', 'Heading home? Try {title}.',
    'Could you explain this to a friend? {hook}', 'Snack sized: {title}.', 'Here is a good one: {hook}',
  ],
  night: [
    '{streak} day streak. One short read keeps it going.', 'Wind down with {title}.', 'Before you sleep: {hook}',
    'Last stop of the day: {title}.', 'A calm few minutes: {title}.', 'Still time for one read: {title}.',
    'Tonight\'s idea: {hook}', 'Close the day with {title}.', 'One page, then lights out: {title}.', 'Quiet moment? {title} is ready.',
  ],
};

export function reminderText(slot: Slot, day: string, info: { title: string; hook: string; streak: number }): string {
  const list = COPY[slot];
  let i = dayNumber(day) % list.length; // a different line from yesterday
  if (slot === 'night' && i === 0 && info.streak < 2) i = 5; // no streak line without a streak
  return list[i].replace('{title}', info.title).replace('{hook}', info.hook).replace('{streak}', String(info.streak));
}

export const PAUSE_TEXT = 'We are pausing reminders for now. Open Lexicon whenever you like and they start again.';
