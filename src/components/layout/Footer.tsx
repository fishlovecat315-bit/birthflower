import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';
import { t, type Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const exploreLinks = [
    { labelKey: 'footer.generator' as const, href: `/${locale}/generator` },
    { labelKey: 'footer.library' as const, href: `/${locale}/flowers` },
    { labelKey: 'footer.january' as const, href: `/${locale}/flowers/january` },
    { labelKey: 'footer.february' as const, href: `/${locale}/flowers/february` },
    { labelKey: 'footer.march' as const, href: `/${locale}/flowers/march` },
  ];

  const aboutLinks = [
    { labelKey: 'footer.aboutLink' as const, href: `/${locale}/about` },
    { labelKey: 'footer.privacy' as const, href: `/${locale}/privacy` },
    { labelKey: 'footer.terms' as const, href: `/${locale}/terms` },
  ];

  return (
    <footer className="bg-ink text-cream mt-auto" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link
              href={`/${locale}`}
              className="font-serif text-2xl text-cream hover:text-copper-light transition-colors"
            >
              {SITE_NAME}
            </Link>
            <p className="mt-3 text-cream/60 text-sm leading-relaxed max-w-xs">
              {t('footer.tagline', locale)}
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="font-serif text-lg text-cream mb-4">
              {t('footer.explore', locale)}
            </h3>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-cream text-sm transition-colors"
                  >
                    {t(link.labelKey, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About links */}
          <div>
            <h3 className="font-serif text-lg text-cream mb-4">
              {t('footer.about', locale)}
            </h3>
            <ul className="space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/60 hover:text-cream text-sm transition-colors"
                  >
                    {t(link.labelKey, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/10 text-center text-cream/40 text-xs">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. {t('footer.copyright', locale)}</p>
        </div>
      </div>
    </footer>
  );
}
