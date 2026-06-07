'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Page error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-6xl mb-6" aria-hidden="true">🌿</p>
        <h1 className="font-serif text-3xl text-ink mb-4">Something Went Wrong</h1>
        <p className="text-ink-light leading-relaxed mb-8">
          A garden sometimes needs a moment to recover. Please try again, and the blooms will return.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5
                       bg-copper text-cream rounded-full hover:bg-copper-light transition-colors
                       text-sm font-medium"
          >
            Try Again
          </button>
          <Link
            href="/en"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5
                       border border-copper text-copper rounded-full hover:bg-copper
                       hover:text-cream transition-colors text-sm font-medium"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
