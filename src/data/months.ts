import type { MonthData } from '@/lib/types';
import { january } from './flowers/january';
import { february } from './flowers/february';
import { march } from './flowers/march';
import { april } from './flowers/april';
import { may } from './flowers/may';
import { june } from './flowers/june';
import { july } from './flowers/july';
import { august } from './flowers/august';
import { september } from './flowers/september';
import { october } from './flowers/october';
import { november } from './flowers/november';
import { december } from './flowers/december';

const ALL_MONTHS: Record<string, MonthData> = {
  january, february, march, april, may, june,
  july, august, september, october, november, december,
};

export function getAllMonths(): MonthData[] {
  return [
    january, february, march, april, may, june,
    july, august, september, october, november, december,
  ];
}

export function getMonthBySlug(slug: string): MonthData | null {
  return ALL_MONTHS[slug] || null;
}

export function getMonthByIndex(index: number): MonthData | null {
  const months = getAllMonths();
  return months.find((m) => m.index === index) || null;
}
