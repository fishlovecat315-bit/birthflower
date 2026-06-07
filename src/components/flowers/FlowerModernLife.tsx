import type { FlowerData } from '@/lib/types';

export function FlowerModernLife({ flower }: { flower: FlowerData }) {
  return (
    <section className="space-y-10">
      {/* Perfume recommendations */}
      {flower.perfumeRecommendations.length > 0 && (
        <div>
          <h3 className="font-serif text-2xl text-ink mb-6">
            Perfume Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flower.perfumeRecommendations.map((perfume) => (
              <div
                key={perfume.name}
                className="bg-cream-dark rounded-lg p-6 border border-copper/5 hover:border-copper/20 transition-colors"
              >
                <h4 className="font-serif text-lg text-ink">{perfume.name}</h4>
                <p className="text-copper text-sm font-medium mt-1">{perfume.brand}</p>
                <p className="text-xs text-ink-muted mt-3 font-mono leading-relaxed">
                  {perfume.notes}
                </p>
                <p className="text-ink-light text-sm mt-3 leading-relaxed">
                  {perfume.description}
                </p>
                {perfume.affiliateUrl && (
                  <a
                    href={perfume.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-sm text-copper hover:text-copper-light underline underline-offset-2"
                  >
                    Shop →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modern life tips */}
      <div>
        <h3 className="font-serif text-2xl text-ink mb-6">
          Modern Life with {flower.name}s
        </h3>
        <ul className="space-y-4">
          {flower.modernLifeTips.map((tip, i) => (
            <li key={i} className="flex gap-4 items-start">
              <span
                className="flex-shrink-0 w-7 h-7 rounded-full bg-copper-subtle text-copper
                           flex items-center justify-center text-sm font-medium mt-0.5"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <p className="text-ink-light leading-relaxed">{tip}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Table setting ideas */}
      <div className="bg-cream-dark rounded-xl p-8 border border-copper/10">
        <h3 className="font-serif text-2xl text-ink mb-4">Table Setting Inspiration</h3>
        <p className="text-ink-light leading-relaxed">{flower.tableSettingIdeas}</p>
      </div>
    </section>
  );
}
