import type { DayFlowerMapping } from '@/lib/types';

// Maps every day of the year to one of the month's two birth flowers.
// Alternates between primary (0) and secondary (1) flowers.
// Special dates get the primary flower.
const SPECIAL_PRIMARY_DAYS = new Set([
  '1-1', '1-15', '2-14', '3-1', '3-17', '3-20',
  '4-1', '4-22', '5-1', '5-10', '6-1', '6-21',
  '7-1', '7-4', '8-1', '8-15', '9-1', '9-22',
  '10-1', '10-31', '11-1', '11-25', '12-1', '12-25', '12-31',
]);

export const dayFlowerMapping: DayFlowerMapping[] = [];

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

for (let month = 1; month <= 12; month++) {
  const days = DAYS_IN_MONTH[month - 1];
  for (let day = 1; day <= days; day++) {
    const key = `${month}-${day}`;
    // Special dates always get the primary flower (index 0)
    // Otherwise alternate: even days get primary, odd days get secondary
    const flowerIndex: 0 | 1 = SPECIAL_PRIMARY_DAYS.has(key)
      ? 0
      : day % 2 === 0
        ? 0
        : 1;
    dayFlowerMapping.push({ month, day, flowerIndex });
  }
}

export function getMappingForDate(month: number, day: number): DayFlowerMapping | null {
  return dayFlowerMapping.find((m) => m.month === month && m.day === day) || null;
}
