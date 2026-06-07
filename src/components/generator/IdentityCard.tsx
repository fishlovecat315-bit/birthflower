import type { FlowerData, Celebrity } from '@/lib/types';
import { ScentButton } from './ScentButton';
import { CelebrityList } from './CelebrityList';
import { ShareBar } from './ShareBar';
import { SITE_URL } from '@/lib/constants';

type IdentityCardProps = {
  flower: FlowerData;
  month: number;
  day: number;
  monthName: string;
  celebrities: Celebrity[];
};

export function IdentityCard({
  flower,
  month,
  day,
  monthName,
  celebrities,
}: IdentityCardProps) {
  const personalityLine =
    flower.personalityTraits[0] || `You carry the spirit of the ${flower.name}.`;
  const shareUrl = `${SITE_URL}/en/generator/${month}-${day}`;
  const cardImageUrl = `${SITE_URL}/en/api/og?month=${month}&day=${day}`;

  return (
    <div className="bg-cream rounded-2xl border border-copper/20 overflow-hidden shadow-sm">
      {/* Top: Flower illustration area */}
      <div className="relative bg-copper-subtle/30 h-64 md:h-80 flex items-center justify-center">
        <span className="text-copper/20 text-[120px] leading-none font-serif select-none" aria-hidden="true">
          &#10047;
        </span>
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <p className="text-copper text-sm font-medium uppercase tracking-widest">
            {monthName} {day}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-ink mt-1">
            {flower.name}
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 md:p-10 space-y-8">
        {/* Personality secret */}
        <div>
          <p className="text-xs font-medium text-copper uppercase tracking-widest mb-3">
            Your Floral Identity
          </p>
          <blockquote className="font-serif text-xl md:text-2xl text-ink leading-relaxed">
            &ldquo;{personalityLine}&rdquo;
          </blockquote>
          {flower.personalityTraits[1] && (
            <p className="mt-3 text-ink-light leading-relaxed">
              {flower.personalityTraits[1]}
            </p>
          )}
        </div>

        {/* Symbolism badges */}
        <div className="flex flex-wrap gap-2">
          {flower.symbolism.map((trait) => (
            <span
              key={trait}
              className="inline-block px-3 py-1.5 rounded-full bg-copper-subtle text-copper
                         text-sm font-medium"
            >
              {trait}
            </span>
          ))}
        </div>

        {/* Scent interaction */}
        <div className="py-4 border-y border-copper/10">
          <ScentButton fragrance={flower.fragranceDescription} />
        </div>

        {/* Celebrities */}
        {celebrities.length > 0 && (
          <CelebrityList celebrities={celebrities} />
        )}

        {/* Share bar */}
        <div>
          <p className="text-xs font-medium text-ink-muted uppercase tracking-widest mb-3">
            Share Your Bloom
          </p>
          <ShareBar
            flowerName={flower.name}
            shareText={personalityLine}
            shareUrl={shareUrl}
            cardImageUrl={cardImageUrl}
          />
        </div>
      </div>
    </div>
  );
}
