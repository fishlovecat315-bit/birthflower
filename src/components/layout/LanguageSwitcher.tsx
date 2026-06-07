'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from '@/lib/i18n';

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (newLocale: Locale) => {
    // Replace /{currentLocale}/ with /{newLocale}/
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    // Set cookie for middleware detection on next visit
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000;SameSite=Lax`;
    router.push(newPath);
  };

  return (
    <div className="flex items-center gap-1 border-l border-copper/10 pl-3 ml-2" role="group" aria-label="Language selector">
      {SUPPORTED_LOCALES.map((locale) => (
        <button
          key={locale}
          onClick={() => handleSwitch(locale)}
          className={`px-2 py-1 text-xs font-medium rounded transition-colors
            ${locale === currentLocale
              ? 'bg-copper text-cream'
              : 'text-ink-light hover:text-ink hover:bg-copper-subtle'
            }
            focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2
          `}
          aria-current={locale === currentLocale ? 'true' : undefined}
          aria-label={LOCALE_LABELS[locale]}
          title={LOCALE_LABELS[locale]}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
