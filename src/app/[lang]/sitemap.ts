import type { MetadataRoute } from 'next';
import { SITE_URL, MONTH_SLUGS } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `${SITE_URL}/en`;
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    // Pillar page
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    // Generator shell
    {
      url: `${baseUrl}/generator`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Flower Library index
    {
      url: `${baseUrl}/flowers`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Monthly deep-dive pages (all 12 — only Jan-Mar have full content now)
    ...MONTH_SLUGS.map((slug) => ({
      url: `${baseUrl}/flowers/${slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    // Generator result pages × 365
    ...generateResultPageEntries(baseUrl, lastModified),
    // Placeholder pages
    {
      url: `${baseUrl}/stories`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/gifts`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
  ];

  return entries;
}

function generateResultPageEntries(
  baseUrl: string,
  lastModified: Date
): MetadataRoute.Sitemap {
  const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const entries: MetadataRoute.Sitemap = [];

  for (let month = 1; month <= 12; month++) {
    const days = DAYS_IN_MONTH[month - 1];
    for (let day = 1; day <= days; day++) {
      entries.push({
        url: `${baseUrl}/generator/${month}-${day}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}
