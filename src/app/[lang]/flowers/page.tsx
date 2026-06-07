import { SectionHeading } from '@/components/ui/SectionHeading';
import { MonthGrid } from '@/components/home/MonthGrid';
import { DecorativeBorder } from '@/components/ui/DecorativeBorder';
import { getAvailableMonths } from '@/lib/content';
import { SITE_URL } from '@/lib/constants';
import { SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';
import type { Metadata } from 'next';

interface Props { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const title = locale === 'zh' ? '花卉图书馆 — 逐月浏览生日花' : 'Flower Library — Browse Birth Flowers by Month';
  return {
    title,
    description: 'Browse all 12 months of birth flowers. Discover the meanings, history, and modern inspiration behind every birth flower — January through December.',
    alternates: { canonical: `${SITE_URL}/${locale}/flowers` },
  };
}

export default async function FlowerLibraryPage({ params }: Props) {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const months = getAvailableMonths(locale);

  return (
    <div className="py-16 md:py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          subtitle="Browse our complete collection of birth flowers, month by month. Each month reveals two flowers with deep histories, rich symbolism, and modern inspiration."
        >
          Flower Library
        </SectionHeading>

        <DecorativeBorder className="mb-12" />

        <MonthGrid months={months} />

        {months.length < 12 && (
          <div className="mt-12 p-8 rounded-xl bg-cream-dark border border-copper/10 text-center">
            <h2 className="font-serif text-2xl text-ink mb-3">More Blooms Coming Soon</h2>
            <p className="text-ink-light max-w-md mx-auto leading-relaxed">
              We are carefully crafting the stories of April through December&apos;s birth
              flowers — each with the same depth of mythology, history, and modern
              inspiration. Check back soon, or explore your own birth flower above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
