// ──────────────────────────────────────────────
// PERFUME RECOMMENDATION
// ──────────────────────────────────────────────
export interface PerfumeRecommendation {
  name: string;
  brand: string;
  notes: string;
  description: string;
  affiliateUrl?: string;
}

// ──────────────────────────────────────────────
// FLOWER ENTITY
// ──────────────────────────────────────────────
export interface FlowerData {
  name: string;
  scientificName: string;
  family: string;
  nativeRegions: string[];
  bloomingMonths: number[];
  symbolism: string[];
  colorMeanings: Record<string, string>;
  victorianMeaning: string;
  personalityTraits: string[];
  mythology: string;
  historyStory: string;
  celebrityAnecdote: string | null;
  perfumeRecommendations: PerfumeRecommendation[];
  modernLifeTips: string[];
  tableSettingIdeas: string;
  fragranceDescription: string;
  fragranceNotes: string[];
  imagePath: string;
  imageAlt: string;
}

// ──────────────────────────────────────────────
// MONTH ENTITY
// ──────────────────────────────────────────────
export interface MonthData {
  index: number;
  name: string;
  slug: string;
  daysInMonth: number;
  season: string;
  flowerLanguage: string;
  flowers: [FlowerData, FlowerData];
}

// ──────────────────────────────────────────────
// DATE-TO-FLOWER MAPPING
// ──────────────────────────────────────────────
export interface DayFlowerMapping {
  month: number;
  day: number;
  flowerIndex: 0 | 1;
}

// ──────────────────────────────────────────────
// CELEBRITY
// ──────────────────────────────────────────────
export interface Celebrity {
  name: string;
  birthMonth: number;
  birthDay: number;
  description: string;
  flowerConnection: string;
}

// ──────────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  comingSoon?: boolean;
}
