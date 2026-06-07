import Link from 'next/link';
import type { MonthData } from '@/lib/types';

export function MonthCard({ month }: { month: MonthData }) {
  const [primary, secondary] = month.flowers;

  return (
    <Link
      href={`/en/flowers/${month.slug}`}
      className="group block bg-cream-dark rounded-lg p-6 border border-copper/10
                 hover:border-copper/30 hover:shadow-md transition-all duration-300
                 focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
    >
      {/* Month name */}
      <span className="text-xs font-medium text-copper uppercase tracking-widest">
        {month.name}
      </span>

      {/* Flower names */}
      <h3 className="font-serif text-xl md:text-2xl text-ink mt-2 mb-1 group-hover:text-copper transition-colors">
        {primary.name}
        <span className="text-ink-light font-sans text-base font-normal"> & </span>
        {secondary.name}
      </h3>

      {/* Season */}
      <p className="text-ink-light text-sm mt-1">{month.season}</p>

      {/* Flower language */}
      <p className="text-copper text-sm mt-3 italic font-serif">
        &ldquo;{month.flowerLanguage}&rdquo;
      </p>

      {/* Symbolism pills */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {primary.symbolism.slice(0, 3).map((trait) => (
          <span
            key={trait}
            className="inline-block px-2.5 py-0.5 text-xs rounded-full
                       bg-copper-subtle text-copper font-medium"
          >
            {trait}
          </span>
        ))}
      </div>
    </Link>
  );
}
