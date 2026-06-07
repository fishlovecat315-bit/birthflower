import type { FlowerData } from '@/lib/types';

export function FlowerOrigin({ flower }: { flower: FlowerData }) {
  return (
    <section className="space-y-8">
      {/* Mythology */}
      <div>
        <h3 className="font-serif text-2xl text-ink mb-4">
          Mythology &amp; Ancient Tales
        </h3>
        <div className="prose prose-lg max-w-none text-ink-light leading-relaxed space-y-4">
          {flower.mythology.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="border-t border-copper/10 pt-8">
        <h3 className="font-serif text-2xl text-ink mb-4">
          History &amp; Cultural Significance
        </h3>
        <div className="prose prose-lg max-w-none text-ink-light leading-relaxed space-y-4">
          {flower.historyStory.split('\n\n').map((paragraph, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }}
            />
          ))}
        </div>
      </div>

      {/* Celebrity anecdote */}
      {flower.celebrityAnecdote && (
        <blockquote className="border-l-4 border-copper/30 pl-6 py-2 my-6">
          <p className="text-ink-light italic leading-relaxed">
            {flower.celebrityAnecdote}
          </p>
        </blockquote>
      )}

      {/* Victorian meaning highlight */}
      <div className="bg-copper-subtle rounded-lg p-6 mt-6">
        <h4 className="font-serif text-lg text-copper mb-2">Victorian Floriography</h4>
        <p className="text-ink-light leading-relaxed">{flower.victorianMeaning}</p>
      </div>

      {/* Color meanings */}
      {Object.keys(flower.colorMeanings).length > 0 && (
        <div className="mt-8">
          <h4 className="font-serif text-xl text-ink mb-4">Color Meanings</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.entries(flower.colorMeanings).map(([color, meaning]) => (
              <div key={color} className="flex gap-3 items-start p-3 rounded-lg bg-cream-dark">
                <span className="font-medium text-copper text-sm whitespace-nowrap pt-0.5">
                  {color}
                </span>
                <span className="text-ink-light text-sm">{meaning}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
