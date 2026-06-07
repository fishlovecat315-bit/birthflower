import { MonthCard } from './MonthCard';
import type { MonthData } from '@/lib/types';

export function MonthGrid({ months }: { months: MonthData[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {months.map((month) => (
        <MonthCard key={month.slug} month={month} />
      ))}
    </div>
  );
}
