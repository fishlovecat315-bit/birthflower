import { notFound } from 'next/navigation';
import { getFlowerByMonth } from '@/lib/content';
import { FlowerHero } from '@/components/flowers/FlowerHero';
import { FlowerOrigin } from '@/components/flowers/FlowerOrigin';
import { FlowerModernLife } from '@/components/flowers/FlowerModernLife';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DecorativeBorder } from '@/components/ui/DecorativeBorder';
import { LinkButton } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqJsonLd } from '@/components/seo/FaqJsonLd';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { SITE_URL, SITE_NAME } from '@/lib/constants';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ lang: string; month: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, month: slug } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const monthData = getFlowerByMonth(slug, locale);
  if (!monthData) return { title: 'Not Found' };

  const [primary, secondary] = monthData.flowers;
  const title = `${monthData.name} Birth Flowers: ${primary.name} & ${secondary.name} — Complete Guide`;
  const description = `Discover the ${monthData.name} birth flowers — ${primary.name} and ${secondary.name}. Meanings, history, mythology, perfume recommendations, and modern inspiration for ${monthData.name} birthdays.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/en/flowers/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/en/flowers/${slug}`,
    },
  };
}

export default async function MonthlyFlowerPage({ params }: Props) {
  const { lang, month: slug } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const monthData = getFlowerByMonth(slug, locale);

  if (!monthData) {
    notFound();
  }

  const [primary, secondary] = monthData.flowers;

  const faqItems = [
    {
      question: `What is the birth flower for ${monthData.name}?`,
      answer: `The birth flowers for ${monthData.name} are the ${primary.name} (primary) and the ${secondary.name} (secondary). The ${primary.name} symbolizes ${primary.symbolism.slice(0, 3).join(', ')}, while the ${secondary.name} represents ${secondary.symbolism.slice(0, 3).join(', ')}.`,
    },
    {
      question: `What does the ${primary.name} symbolize?`,
      answer: `The ${primary.name} symbolizes ${primary.symbolism.join(', ')}. In Victorian floriography, the ${primary.name} meant: "${primary.victorianMeaning.slice(0, 120)}..."`,
    },
    {
      question: `What does the ${secondary.name} symbolize?`,
      answer: `The ${secondary.name} symbolizes ${secondary.symbolism.join(', ')}. In Victorian floriography, the ${secondary.name} meant: "${secondary.victorianMeaning.slice(0, 120)}..."`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: `${SITE_URL}/en` },
          { name: 'Flower Library', url: `${SITE_URL}/en/flowers` },
          { name: `${monthData.name} Birth Flowers`, url: `${SITE_URL}/en/flowers/${slug}` },
        ]}
      />
      <FaqJsonLd items={faqItems} />
      <JsonLd
        type="Article"
        data={{
          headline: `${monthData.name} Birth Flowers: ${primary.name} & ${secondary.name}`,
          description: `Complete guide to ${monthData.name} birth flowers — meanings, history, mythology, and modern inspiration.`,
          datePublished: '2026-01-01',
          author: { name: SITE_NAME, url: SITE_URL },
        }}
      />

      <article>
        {/* ACT 1: ENCOUNTER */}
        <div className="py-12 md:py-20 px-4">
          <div className="mx-auto max-w-7xl">
            <nav className="mb-8 text-sm text-ink-muted" aria-label="Breadcrumb">
              <a href="/en" className="hover:text-copper transition-colors">Home</a>
              <span className="mx-2">/</span>
              <a href="/en/flowers" className="hover:text-copper transition-colors">Flower Library</a>
              <span className="mx-2">/</span>
              <span className="text-ink">{monthData.name}</span>
            </nav>

            <header className="mb-16 text-center">
              <span className="text-xs font-medium text-copper uppercase tracking-widest">
                {monthData.season}
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-ink mt-3 mb-4">
                {monthData.name} Birth Flowers
              </h1>
              <p className="text-ink-light text-xl max-w-2xl mx-auto leading-relaxed">
                {monthData.flowerLanguage && (
                  <span className="block font-serif text-2xl text-copper italic mb-2">
                    &ldquo;{monthData.flowerLanguage}&rdquo;
                  </span>
                )}
              </p>
            </header>

            {/* Primary Flower Hero */}
            <FlowerHero flower={primary} isPrimary />
            <div className="mt-8" />
            {/* Secondary Flower Hero */}
            <FlowerHero flower={secondary} isPrimary={false} />
          </div>
        </div>

        <DecorativeBorder />

        {/* ACT 2: ORIGINS */}
        <div className="py-16 md:py-24 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeading subtitle="From ancient temples to Victorian drawing rooms, these flowers have stories to tell.">
              Origins &amp; Mythology
            </SectionHeading>

            <div className="space-y-20">
              <FlowerOrigin flower={primary} />
              <DecorativeBorder />
              <FlowerOrigin flower={secondary} />
            </div>
          </div>
        </div>

        <DecorativeBorder />

        {/* ACT 3: MODERN LIFE */}
        <div className="py-16 md:py-24 px-4">
          <div className="mx-auto max-w-4xl">
            <SectionHeading subtitle="Bring your birth flower into your daily life — through scent, style, and ritual.">
              Into the Modern World
            </SectionHeading>

            <div className="space-y-20">
              <FlowerModernLife flower={primary} />
              <DecorativeBorder />
              <FlowerModernLife flower={secondary} />
            </div>
          </div>
        </div>

        <DecorativeBorder />

        {/* CTA to Generator */}
        <div className="py-16 md:py-24 px-4 text-center bg-cream-dark">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl text-ink mb-4">
              Discover Your Personal Birth Flower
            </h2>
            <p className="text-ink-light text-lg mb-8 leading-relaxed">
              Enter your exact birth date to reveal your personal flower, personality traits,
              and the famous figures who share your bloom.
            </p>
            <LinkButton href="/en/generator" variant="primary" size="lg">
              Reveal My Birth Flower →
            </LinkButton>
          </div>
        </div>
      </article>
    </>
  );
}
