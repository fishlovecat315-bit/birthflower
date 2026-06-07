import { DatePicker } from '@/components/generator/DatePicker';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DecorativeBorder } from '@/components/ui/DecorativeBorder';
import { SITE_URL } from '@/lib/constants';
import { t, type Locale, SUPPORTED_LOCALES } from '@/lib/i18n';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';
  const title = locale === 'zh'
    ? '发现你的生日花 — 数字身份卡生成器'
    : 'Discover Your Birth Flower — Digital Identity Card Generator';
  const description = locale === 'zh'
    ? '输入你的出生日期，揭示专属于你的生日花。发现你的花朵关于你个性的揭示，与你共享花期的名人，以及你的生日花的秘密含义。'
    : "Enter your birth date to reveal your personal birth flower. Discover what your flower says about your personality, famous people who share it, and your flower's secret meaning.";
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/${locale}/generator` },
  };
}

export default async function GeneratorPage({ params }: Props) {
  const { lang } = await params;
  const locale: Locale = SUPPORTED_LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en';

  const steps = [
    { key: 'generator.step1.title' as const, descKey: 'generator.step1.desc' as const },
    { key: 'generator.step2.title' as const, descKey: 'generator.step2.desc' as const },
    { key: 'generator.step3.title' as const, descKey: 'generator.step3.desc' as const },
  ];

  return (
    <div className="py-16 md:py-24 px-4">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <span className="text-5xl mb-4 block" aria-hidden="true">🌸</span>
          <SectionHeading>
            {t('generator.title', locale)}
          </SectionHeading>
          <p className="text-ink-light text-lg leading-relaxed max-w-lg mx-auto">
            {t('generator.subtitle', locale)}
          </p>
        </div>

        <div className="bg-cream-dark rounded-2xl border border-copper/10 p-8 md:p-12">
          <DatePicker locale={locale} />
        </div>

        <DecorativeBorder className="mt-16 mb-8" />

        <div className="text-center">
          <h2 className="font-serif text-xl text-ink mb-3">
            {t('generator.howItWorks', locale)}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 text-left">
            {steps.map((step, i) => (
              <div key={i} className="p-5 rounded-lg bg-cream-dark border border-copper/5">
                <div className="w-8 h-8 rounded-full bg-copper-subtle text-copper flex items-center justify-center font-bold text-sm mb-3">
                  {i + 1}
                </div>
                <h3 className="font-serif text-lg text-ink mb-2">
                  {t(step.key, locale)}
                </h3>
                <p className="text-sm text-ink-light leading-relaxed">
                  {t(step.descKey, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
