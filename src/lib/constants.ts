export const SITE_NAME = 'BirthFlower';
export const SITE_TAGLINE = 'Discover Your Bloom';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://birthflower.com';
export const DEFAULT_DESCRIPTION =
  'Discover the birth flower for every month of the year. Complete guide with meanings, history, and symbolism for all 24 birth flowers.';

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export const MONTH_SLUGS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
] as const;

export const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

export const SEASONS = ['Winter', 'Winter', 'Spring', 'Spring', 'Spring', 'Summer',
  'Summer', 'Summer', 'Autumn', 'Autumn', 'Autumn', 'Winter'] as const;
