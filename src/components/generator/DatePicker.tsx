'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { DAYS_IN_MONTH } from '@/lib/constants';
import { t, type Locale, SUPPORTED_LOCALES } from '@/lib/i18n';

const ZH_MONTH_NAMES = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月',
];

const EN_MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function DatePicker({ compact = false, locale = 'en' }: { compact?: boolean; locale?: Locale }) {
  const router = useRouter();
  const [month, setMonth] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);

  const monthNames = locale === 'zh' ? ZH_MONTH_NAMES : EN_MONTH_NAMES;

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (month === null || day === null) return;
      router.push(`/${locale}/generator/${month}-${day}`);
    },
    [month, day, router, locale]
  );

  const daysInSelectedMonth = month !== null ? DAYS_IN_MONTH[month - 1] : 31;

  const isComplete = month !== null && day !== null;

  return (
    <form
      onSubmit={handleSubmit}
      className={`${compact ? 'flex flex-wrap gap-3 items-end' : 'space-y-6'}`}
    >
      {/* Month select */}
      <div className={compact ? 'flex-1 min-w-[120px]' : ''}>
        <label
          htmlFor="birth-month"
          className="block text-sm font-medium text-ink mb-2"
        >
          {t('generator.month', locale)}
        </label>
        <select
          id="birth-month"
          value={month ?? ''}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            setMonth(val || null);
            setDay(null);
          }}
          className="w-full rounded-lg border border-copper/20 bg-cream px-4 py-3 text-ink
                     focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent
                     appearance-none cursor-pointer"
          aria-required="true"
        >
          <option value="">{t('generator.selectMonth', locale)}</option>
          {monthNames.map((name, i) => (
            <option key={i} value={i + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* Day select */}
      <div className={compact ? 'flex-1 min-w-[100px]' : ''}>
        <label
          htmlFor="birth-day"
          className="block text-sm font-medium text-ink mb-2"
        >
          {t('generator.day', locale)}
        </label>
        <select
          id="birth-day"
          value={day ?? ''}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            setDay(val || null);
          }}
          disabled={month === null}
          className="w-full rounded-lg border border-copper/20 bg-cream px-4 py-3 text-ink
                     focus:outline-none focus:ring-2 focus:ring-copper focus:border-transparent
                     appearance-none cursor-pointer
                     disabled:opacity-40 disabled:cursor-not-allowed"
          aria-required="true"
        >
          <option value="">{t('generator.selectDay', locale)}</option>
          {Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1).map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={!isComplete}
        variant="primary"
        size={compact ? 'md' : 'lg'}
        className={compact ? '' : 'w-full'}
      >
        {isComplete ? t('generator.reveal', locale) : t('generator.chooseDate', locale)}
      </Button>
    </form>
  );
}
