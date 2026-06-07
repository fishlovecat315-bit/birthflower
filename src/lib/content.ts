import { getMonthBySlug, getMonthByIndex, getAllMonths } from '@/data/months';
import { getMappingForDate } from '@/data/date-mapping';
import { getCelebritiesForDate } from '@/data/celebrities';
import { getMonthName, getMonthSlug } from './date-utils';
import { zhFlowerTranslations } from '@/data/translations/zh-flowers';
import type { FlowerData, MonthData, Celebrity } from './types';
import type { Locale } from './i18n';

/** Deep merge translation into a FlowerData object */
function translateFlower(flower: FlowerData, locale: Locale): FlowerData {
  if (locale === 'en') return flower;

  const t = zhFlowerTranslations[flower.scientificName];
  if (!t) return flower;

  return {
    ...flower,
    name: t.name,
    symbolism: t.symbolism,
    colorMeanings: t.colorMeanings,
    victorianMeaning: t.victorianMeaning,
    personalityTraits: t.personalityTraits,
    mythology: t.mythology,
    historyStory: t.historyStory,
    celebrityAnecdote: t.celebrityAnecdote,
    modernLifeTips: t.modernLifeTips,
    tableSettingIdeas: t.tableSettingIdeas,
    fragranceDescription: t.fragranceDescription,
    perfumeRecommendations: t.perfumeRecommendations.map((p, i) => ({
      ...flower.perfumeRecommendations[i],
      ...p,
    })),
    imageAlt: t.imageAlt,
  };
}

function translateMonth(month: MonthData, locale: Locale): MonthData {
  if (locale === 'en') return month;
  return {
    ...month,
    flowers: [translateFlower(month.flowers[0], locale), translateFlower(month.flowers[1], locale)],
  };
}

/** Get a month's data by its URL slug, with optional locale translation */
export function getFlowerByMonth(slug: string, locale: Locale = 'en'): MonthData | null {
  const month = getMonthBySlug(slug);
  if (!month) return null;
  return translateMonth(month, locale);
}

/** Get a month's data by its numeric index, with optional locale translation */
export function getFlowerByMonthIndex(index: number, locale: Locale = 'en'): MonthData | null {
  const month = getMonthByIndex(index);
  if (!month) return null;
  return translateMonth(month, locale);
}

/** Get the assigned flower for a specific date, with optional locale translation */
export function getFlowerByDate(month: number, day: number, locale: Locale = 'en'): FlowerData | null {
  const monthData = getMonthByIndex(month);
  if (!monthData) return null;

  const mapping = getMappingForDate(month, day);
  if (!mapping) return null;

  const flower = monthData.flowers[mapping.flowerIndex];
  return translateFlower(flower, locale);
}

/** Get which of the two monthly flowers is assigned to a date (0 or 1) */
export function getFlowerIndexForDate(month: number, day: number): 0 | 1 {
  const mapping = getMappingForDate(month, day);
  return mapping?.flowerIndex ?? 0;
}

/** Get celebrities born on a specific date */
export function getCelebrities(month: number, day: number): Celebrity[] {
  return getCelebritiesForDate(month, day);
}

/** Get all available months, with optional locale translation */
export function getAvailableMonths(locale: Locale = 'en'): MonthData[] {
  return getAllMonths().map((m) => translateMonth(m, locale));
}

/** Get month name from numeric month */
export function getMonthNameFromNumber(month: number, locale: Locale = 'en'): string {
  if (locale === 'zh') {
    const zhMonths = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    return zhMonths[month - 1];
  }
  return getMonthName(month);
}

/** Get month slug from numeric month */
export function getMonthSlugFromNumber(month: number): string {
  return getMonthSlug(month);
}

/** Get all valid month-day slugs for generateStaticParams */
export function getAllDaySlugs(): { month: number; day: number; slug: string }[] {
  const slugs: { month: number; day: number; slug: string }[] = [];
  const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  for (let month = 1; month <= 12; month++) {
    const days = DAYS_IN_MONTH[month - 1];
    for (let day = 1; day <= days; day++) {
      slugs.push({ month, day, slug: `${month}-${day}` });
    }
  }
  return slugs;
}
