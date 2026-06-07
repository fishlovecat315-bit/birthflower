import type { Celebrity } from '@/lib/types';

export function CelebrityList({ celebrities }: { celebrities: Celebrity[] }) {
  if (celebrities.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="font-serif text-xl text-ink mb-4">
        You Share Your Bloom With...
      </h3>
      <ul className="space-y-3">
        {celebrities.map((celebrity) => (
          <li
            key={celebrity.name}
            className="flex gap-4 items-start p-4 rounded-lg bg-cream-dark border border-copper/5"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-copper-subtle text-copper
                            flex items-center justify-center font-serif text-lg font-bold">
              {celebrity.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium text-ink">{celebrity.name}</p>
              <p className="text-xs text-ink-muted">{celebrity.description}</p>
              <p className="text-sm text-ink-light mt-1.5 leading-relaxed italic">
                &ldquo;{celebrity.flowerConnection}&rdquo;
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
