'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SITE_NAME } from '@/lib/constants';
import { t, type Locale, SUPPORTED_LOCALES } from '@/lib/i18n';
import type { TranslationKey } from '@/lib/i18n';

// Nav item slugs (locale-agnostic)
const NAV_ITEMS: { slug: string; labelKey: TranslationKey; comingSoon?: boolean }[] = [
  { slug: '/generator', labelKey: 'nav.explore' },
  { slug: '/flowers', labelKey: 'nav.library' },
  { slug: '/stories', labelKey: 'nav.stories', comingSoon: true },
  { slug: '/gifts', labelKey: 'nav.gifts', comingSoon: true },
];

export function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Extract locale from pathname: /en/xyz → en, /zh/xyz → zh
  const rawLocale = pathname.split('/')[1];
  const locale: Locale = SUPPORTED_LOCALES.includes(rawLocale as Locale)
    ? (rawLocale as Locale)
    : 'en';

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-copper/10">
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label={t('nav.explore', locale) === 'Explore My Birth Flower' ? 'Main navigation' : '主导航'}
      >
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="font-serif text-xl md:text-2xl text-copper hover:text-copper-light transition-colors focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2 rounded"
          >
            {SITE_NAME}
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${locale}${item.slug}`}
                  className={`relative px-3 py-2 text-sm font-medium rounded transition-colors
                    ${pathname.startsWith(`/${locale}${item.slug}`)
                      ? 'text-copper'
                      : 'text-ink-light hover:text-ink'
                    }
                    focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2
                  `}
                  aria-current={pathname.startsWith(`/${locale}${item.slug}`) ? 'page' : undefined}
                >
                  {t(item.labelKey, locale)}
                  {item.comingSoon && (
                    <span className="absolute -top-0.5 -right-1 text-[10px] text-copper-light italic">
                      {t('nav.comingSoon', locale)}
                    </span>
                  )}
                </Link>
              ))}
            </div>

            <LanguageSwitcher currentLocale={locale} />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded text-ink hover:bg-copper-subtle transition-colors focus-visible:outline-2 focus-visible:outline-copper"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-copper/10 py-4 pb-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.slug}
                href={`/${locale}${item.slug}`}
                className={`block px-3 py-3 text-base font-medium rounded transition-colors
                  ${pathname.startsWith(`/${locale}${item.slug}`)
                    ? 'text-copper bg-copper-subtle'
                    : 'text-ink-light hover:text-ink hover:bg-cream-dark'
                  }
                `}
                onClick={() => setMobileOpen(false)}
              >
                {t(item.labelKey, locale)}
                {item.comingSoon && (
                  <span className="ml-2 text-xs text-copper-light italic">{t('nav.comingSoon', locale)}</span>
                )}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-copper/10 px-3">
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
