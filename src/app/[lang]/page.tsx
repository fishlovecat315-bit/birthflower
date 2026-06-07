import { HeroBanner } from '@/components/home/HeroBanner';
import { MonthGrid } from '@/components/home/MonthGrid';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DecorativeBorder } from '@/components/ui/DecorativeBorder';
import { LinkButton } from '@/components/ui/Button';
import { getAvailableMonths } from '@/lib/content';
import { SITE_URL, DEFAULT_DESCRIPTION } from '@/lib/constants';
import { SUPPORTED_LOCALES, type Locale, t } from '@/lib/i18n';
import type { Metadata } from 'next';

interface Props { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const title = locale === 'zh'
    ? '生日花：十二个月完整指南'
    : 'Birth Flowers: The Complete Guide to All 12 Months';
  return {
    title,
    description: DEFAULT_DESCRIPTION,
    alternates: { canonical: `${SITE_URL}/${locale}` },
    openGraph: { title, description: DEFAULT_DESCRIPTION, url: `${SITE_URL}/${locale}` },
  };
}

export default async function PillarPage({ params }: Props) {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const months = getAvailableMonths(locale);

  return (
    <>
      <HeroBanner locale={locale} />

      <DecorativeBorder />

      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            subtitle={locale === 'zh'
              ? '每个月有两种生日花——一种主花，一种副花。它们共同讲述你是谁的故事。'
              : 'Each month carries two birth flowers — one primary, one secondary. Together they tell the story of who you are.'}
          >
            {locale === 'zh' ? '逐月探索生日花' : 'Explore Birth Flowers by Month'}
          </SectionHeading>

          <MonthGrid months={months} />

          {months.length < 12 && (
            <div className="mt-10 text-center">
              <p className="text-ink-muted text-sm mb-4">
                {t('home.moreComing', locale)}
              </p>
            </div>
          )}
        </div>
      </section>

      <DecorativeBorder />

      <section className="py-16 md:py-24 px-4 bg-cream-dark">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-ink mb-4"
            dangerouslySetInnerHTML={{ __html: t('home.quick.heading', locale) }} />
          <p className="text-ink-light text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            {t('home.quick.subtitle', locale)}
          </p>
          <LinkButton href={`/${locale}/generator`} variant="primary" size="lg">
            {t('home.quick.cta', locale)}
          </LinkButton>
        </div>
      </section>

      <DecorativeBorder />

      <section className="py-16 md:py-24 px-4">
        <div className="mx-auto max-w-3xl">
          <SectionHeading>{t('home.history.heading', locale)}</SectionHeading>
          <div className="prose prose-lg max-w-none text-ink-light leading-relaxed space-y-4">
            <p>{t('home.history.p1', locale)}</p>
            <p>{t('home.history.p2', locale)}</p>
            <p>{t('home.history.p3', locale)}</p>
          </div>
        </div>
      </section>
    </>
  );
}
