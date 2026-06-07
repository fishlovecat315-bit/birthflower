import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gift Inspiration',
  description: 'Coming soon — curated gift guides based on birth flowers. Find the perfect meaningful gift for every birthday.',
  robots: { index: false, follow: true },
};

export default function GiftsPage() {
  return (
    <div className="py-24 px-4 text-center">
      <div className="mx-auto max-w-2xl">
        <span className="text-6xl mb-6 block" aria-hidden="true">🎁</span>
        <SectionHeading>Gift Inspiration</SectionHeading>
        <p className="text-ink-light text-lg mb-4 leading-relaxed">
          Thoughtful gifts inspired by the language of flowers.
        </p>
        <p className="text-ink-light mb-8 leading-relaxed">
          Soon, you will find curated gift guides for every relationship — from
          mothers to best friends, from romantic partners to colleagues. Each guide
          pairs birth flowers with meaningful gift ideas and the perfect words to
          accompany them.
        </p>
        <p className="text-copper font-serif text-lg italic mb-8">
          Coming in Phase 2
        </p>
        <LinkButton href="/en/flowers" variant="outline">
          Browse Flower Library →
        </LinkButton>
      </div>
    </div>
  );
}
