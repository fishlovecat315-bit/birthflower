import Link from 'next/link';

export default function LangNotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-6xl mb-6" aria-hidden="true">🌸</p>
        <h1 className="font-serif text-3xl text-ink mb-4">Page Not Found</h1>
        <p className="text-ink-light leading-relaxed mb-8">
          Even the most beautiful gardens have paths that lead nowhere.
          Let us guide you back to somewhere blooming.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/en"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5
                       bg-copper text-cream rounded-full hover:bg-copper-light transition-colors
                       text-sm font-medium"
          >
            Return Home
          </Link>
          <Link
            href="/en/generator"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5
                       border border-copper text-copper rounded-full hover:bg-copper
                       hover:text-cream transition-colors text-sm font-medium"
          >
            Discover Your Flower
          </Link>
        </div>
      </div>
    </div>
  );
}
