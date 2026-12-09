
export const SLOTS = ['morning', 'evening', 'night'] as const;
export const DEFAULT_REMINDERS = {
  morning: { on: true, time: '08:30' },
  evening: { on: true, time: '17:30' },
  night: { on: true, time: '21:30' },
};
