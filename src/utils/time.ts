import { format, setHours, setMinutes, setSeconds } from 'date-fns';

export const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;

export function workedDurationExcludingLunch(checkInISO: string, nowDate: Date): number {
  const start = new Date(checkInISO);
  const end = nowDate;

  if (end <= start) return 0;

  const day = start;
  const lunchStart = setSeconds(setMinutes(setHours(new Date(day), 12), 0), 0);
  const lunchEnd = setSeconds(setMinutes(setHours(new Date(day), 13), 0), 0);

  const startMs = +start;
  const endMs = +end;
  const lunchStartMs = +lunchStart;
  const lunchEndMs = +lunchEnd;

  const overlapMs =
    Math.max(0, Math.min(endMs, lunchEndMs) - Math.max(startMs, lunchStartMs));

  const gross = endMs - startMs;
  const net = Math.max(0, gross - overlapMs);
  return net;
}

export function formatHm(ms: number): string {
  const m = Math.floor(ms / 60000);
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h}h ${mm}m`;
}