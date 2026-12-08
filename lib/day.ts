/** A reading day rolls over at 03:00 in the reader's time zone, so late-night reading counts for the day before. */
export const ROLLOVER_HOURS = 3;

export function isTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Wall clock date (YYYY-MM-DD) and minutes after midnight in a time zone. */
export function wallClock(at: number, timeZone: string): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(at));
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export const localDay = (at: number, timeZone: string) => wallClock(at - ROLLOVER_HOURS * 3_600_000, timeZone).date;

// Day keys are plain calendar dates, so the arithmetic is done in UTC to avoid daylight saving surprises.
export const dayNumber = (key: string) => Math.round(Date.parse(`${key}T00:00:00Z`) / 86_400_000);
export const addDays = (key: string, n: number) => new Date((dayNumber(key) + n) * 86_400_000).toISOString().slice(0, 10);
/** Monday is 0. */
export const weekday = (key: string) => (new Date(`${key}T00:00:00Z`).getUTCDay() + 6) % 7;
export const weekStart = (key: string) => addDays(key, -weekday(key));
