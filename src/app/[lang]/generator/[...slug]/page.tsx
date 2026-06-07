import { notFound } from 'next/navigation';
import { getFlowerByDate, getCelebrities, getMonthNameFromNumber, getAllDaySlugs } from '@/lib/content';
import { IdentityCard } from '@/components/generator/IdentityCard';
import { LinkButton } from '@/components/ui/Button';
import { DecorativeBorder } from '@/components/ui/DecorativeBorder';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ lang: string; slug: string[] }>;
}

function parseSlug(slug: string[]): { month: number; day: number } | null {
  const raw = slug[0];
  if (!raw) return null;
  const match = raw.match(/^(\d{1,2})-(\d{1,2})$/);
  if (!match) return null;
  const month = parseInt(match[1], 10);
  const day = parseInt(match[2], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return { month, day };
}

export async function generateStaticParams() {
  const slugs = getAllDaySlugs();
  // Return params for BOTH locales so all 365×2 pages are pre-rendered
  const params: { lang: string; slug: string[] }[] = [];
  for (const { slug } of slugs) {
    for (const lang of ['en', 'zh']) {
      params.push({ lang, slug: [slug] });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const parsed = parseSlug(slug);
  if (!parsed) return { title: 'Not Found' };

  const { month, day } = parsed;
  const flower = getFlowerByDate(month, day, locale);
  if (!flower) return { title: 'Not Found' };

  const monthName = getMonthNameFromNumber(month, locale);
  const title = locale === 'zh'
    ? `${monthName}${day}日生日花：${flower.name} — 数字身份卡`
    : `${monthName} ${day} Birth Flower: ${flower.name}`;
  const personalityLine = flower.personalityTraits[0] || '';
  const description = locale === 'zh'
    ? `你的生日花是${flower.name}。${personalityLine} 发现你的生日花揭示的个性、与你共享花期的名人以及你的花卉的秘密含义。`
    : `Your birth flower is the ${flower.name}. ${personalityLine} Discover what your birth flower reveals about your personality, famous people who share it, and your flower's secret meaning.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${locale}/generator/${month}-${day}` },
    openGraph: {
      title, description,
      url: `${SITE_URL}/${locale}/generator/${month}-${day}`,
      images: [{ url: `${SITE_URL}/en/api/og?month=${month}&day=${day}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image', title, description,
      images: [`${SITE_URL}/en/api/og?month=${month}&day=${day}`],
    },
  };
}

export default async function GeneratorResultPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const parsed = parseSlug(slug);
  if (!parsed) notFound();

  const { month, day } = parsed;
  const flower = getFlowerByDate(month, day, locale);
  if (!flower) notFound();

  const monthName = getMonthNameFromNumber(month, locale);
  const celebrities = getCelebrities(month, day);
  const personalityLine = flower.personalityTraits[0] || '';

  return (
    <>
      <JsonLd
        type="Article"
        data={{
          headline: `${monthName} ${day} Birth Flower: ${flower.name}`,
          description: `Your birth flower is the ${flower.name}. ${personalityLine}`,
          datePublished: '2026-01-01',
          author: { name: SITE_NAME, url: SITE_URL },
          image: `${SITE_URL}/en/api/og?month=${month}&day=${day}`,
        }}
      />

      <article className="py-12 md:py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <IdentityCard
            flower={flower}
            month={month}
            day={day}
            monthName={monthName}
            celebrities={celebrities}
          />

          <DecorativeBorder className="my-10" />

          <div className="text-center space-y-6">
            <h2 className="font-serif text-2xl text-ink">
              Want to Know the Full Story?
            </h2>
            <p className="text-ink-light leading-relaxed max-w-lg mx-auto">
              Dive deep into the mythology, history, and modern magic of the{' '}
              {flower.name}. Discover its Victorian secret language, the perfume
              that captures its soul, and how to bring its energy into your daily life.
            </p>
            <LinkButton
              href={`/en/flowers/${monthName.toLowerCase()}`}
              variant="primary"
              size="lg"
            >
              Explore the {flower.name}&apos;s Full Story →
            </LinkButton>
          </div>

          <DecorativeBorder className="my-10" />

          <div className="text-center">
            <p className="text-ink-light text-sm mb-4">
              Curious about a friend&apos;s birth flower?
            </p>
            <LinkButton href="/en/generator" variant="outline">
              Try Another Date →
            </LinkButton>
          </div>
        </div>
      </article>
    </>
  );
}
