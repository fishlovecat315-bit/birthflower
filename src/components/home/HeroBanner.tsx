import { LinkButton } from '@/components/ui/Button';
import { t, type Locale } from '@/lib/i18n';

export function HeroBanner({ locale }: { locale: Locale }) {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 text-center px-4">
      <div className="mx-auto max-w-4xl">
        <p className="font-serif text-copper text-lg md:text-xl mb-4 animate-fade-in-up">
          {t('home.badge', locale)}
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-ink leading-tight mb-6 animate-fade-in-up">
          {t('home.heading', locale)}
        </h1>
        <p className="text-ink-light text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up">
          {t('home.subtitle', locale)}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <LinkButton href={`/${locale}/generator`} variant="primary" size="lg">
            {t('home.cta.primary', locale)}
          </LinkButton>
          <LinkButton href={`/${locale}/flowers`} variant="outline" size="lg">
            {t('home.cta.secondary', locale)}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
