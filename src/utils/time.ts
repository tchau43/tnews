import dayjs from 'dayjs';

export const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;

export function workedDurationExcludingLunch(checkInISO: string, nowDate: Date): number {
  const start = dayjs(checkInISO);
  const end = dayjs(nowDate);

  if (end.isBefore(start)) return 0;

  const lunchStart = start.hour(12).minute(0).second(0).millisecond(0);
  const lunchEnd = start.hour(13).minute(0).second(0).millisecond(0);

  const startMs = start.valueOf();
  const endMs = end.valueOf();
  const lunchStartMs = lunchStart.valueOf();
  const lunchEndMs = lunchEnd.valueOf();
  const overlapMs = Math.max(
    0,
    Math.min(endMs, lunchEndMs) - Math.max(startMs, lunchStartMs)
  );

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
