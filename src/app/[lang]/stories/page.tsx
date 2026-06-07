import { SectionHeading } from '@/components/ui/SectionHeading';
import { LinkButton } from '@/components/ui/Button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stories & Inspiration',
  description: 'Coming soon — a community of birth flower stories. Share your story and discover how others connect with their birth flowers.',
  robots: { index: false, follow: true },
};

export default function StoriesPage() {
  return (
    <div className="py-24 px-4 text-center">
      <div className="mx-auto max-w-2xl">
        <span className="text-6xl mb-6 block" aria-hidden="true">📖</span>
        <SectionHeading>Stories &amp; Inspiration</SectionHeading>
        <p className="text-ink-light text-lg mb-4 leading-relaxed">
          We are building a community where birth flower stories bloom.
        </p>
        <p className="text-ink-light mb-8 leading-relaxed">
          Soon, you will be able to share your birth flower story — how it connects
          to your identity, your memories, and the people you love. Each story will
          become part of our living archive of floral connection.
        </p>
        <p className="text-copper font-serif text-lg italic mb-8">
          Coming in Phase 2
        </p>
        <LinkButton href="/en/generator" variant="outline">
          Discover Your Birth Flower →
        </LinkButton>
      </div>
    </div>
  );
}
