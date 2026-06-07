import { MONTH_NAMES, MONTH_SLUGS, DAYS_IN_MONTH } from './constants';

export function getMonthName(month: number): string {
  if (month < 1 || month > 12) throw new Error(`Invalid month: ${month}`);
  return MONTH_NAMES[month - 1];
}

export function getMonthSlug(month: number): string {
  if (month < 1 || month > 12) throw new Error(`Invalid month: ${month}`);
  return MONTH_SLUGS[month - 1];
}

export function getMonthIndex(slug: string): number {
  const idx = MONTH_SLUGS.indexOf(slug as typeof MONTH_SLUGS[number]);
  if (idx === -1) throw new Error(`Invalid month slug: ${slug}`);
  return idx + 1;
}

export function getDaysInMonth(month: number): number {
  if (month < 1 || month > 12) throw new Error(`Invalid month: ${month}`);
  return DAYS_IN_MONTH[month - 1];
}

export function formatDayOrdinal(day: number): string {
  if (day < 1 || day > 31) throw new Error(`Invalid day: ${day}`);
  const j = day % 10;
  const k = day % 100;
  if (j === 1 && k !== 11) return `${day}st`;
  if (j === 2 && k !== 12) return `${day}nd`;
  if (j === 3 && k !== 13) return `${day}rd`;
  return `${day}th`;
}

export function parseMonthDay(slug: string): { month: number; day: number } | null {
  const match = slug.match(/^(\d{1,2})-(\d{1,2})$/);
  if (!match) return null;
  const month = parseInt(match[1], 10);
  const day = parseInt(match[2], 10);
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > (getDaysInMonth(month))) return null;
  return { month, day };
}
