'use client';

import { useState } from 'react';

export function ScentButton({ fragrance }: { fragrance: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div>
      <button
        onClick={() => setRevealed(true)}
        className="inline-flex items-center gap-2 px-4 py-2 border border-copper text-copper
                   rounded-full hover:bg-copper hover:text-cream transition-colors text-sm
                   focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        aria-label={`Reveal the fragrance description of this flower`}
      >
        <span aria-hidden="true">🌸</span>
        Breathe In
      </button>
      {revealed && (
        <p
          className="mt-3 text-ink-light italic animate-[fadeIn_1s_ease-out]
                     motion-reduce:animate-none"
          role="status"
        >
          {fragrance}
        </p>
      )}
    </div>
  );
}
