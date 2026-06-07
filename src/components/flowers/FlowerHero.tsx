import type { FlowerData } from '@/lib/types';

export function FlowerHero({
  flower,
  isPrimary = true,
}: {
  flower: FlowerData;
  isPrimary?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-cream-dark border border-copper/10">
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image panel */}
        <div className="relative aspect-[4/5] md:aspect-auto bg-copper-subtle/50 flex items-center justify-center p-8">
          <div className="text-copper/30 text-[160px] leading-none font-serif select-none" aria-hidden="true">
            &#10047;
          </div>
          {/* Placeholder for botanical illustration */}
          <p className="absolute bottom-4 right-4 text-xs text-ink-muted italic">
            Botanical illustration
          </p>
        </div>

        {/* Text panel */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <span className="text-xs font-medium text-copper uppercase tracking-widest">
            {isPrimary ? 'Primary Birth Flower' : 'Secondary Birth Flower'}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink mt-2 mb-1">
            {flower.name}
          </h2>
          <p className="text-ink-light italic text-lg mb-6">
            <em>{flower.scientificName}</em>
          </p>

          {/* Symbolism list */}
          <div className="flex flex-wrap gap-2 mb-6">
            {flower.symbolism.map((s) => (
              <span
                key={s}
                className="inline-block px-3 py-1 text-sm rounded-full
                           bg-copper/10 text-copper font-medium"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Quick facts */}
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-ink-muted">Family</dt>
              <dd className="text-ink font-medium">{flower.family}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Native to</dt>
              <dd className="text-ink font-medium">{flower.nativeRegions.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Blooms in</dt>
              <dd className="text-ink font-medium">
                {flower.bloomingMonths.map((m) => {
                  const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                  return names[m - 1];
                }).join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Victorian meaning</dt>
              <dd className="text-ink font-medium text-xs leading-tight">&ldquo;{flower.victorianMeaning.slice(0, 60)}...&rdquo;</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
