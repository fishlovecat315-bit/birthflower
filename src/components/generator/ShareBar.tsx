'use client';

import { useState } from 'react';

type ShareBarProps = {
  flowerName: string;
  shareText: string;
  shareUrl: string;
  cardImageUrl: string;
};

export function ShareBar({ flowerName, shareText, shareUrl, cardImageUrl }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const encodedText = encodeURIComponent(
    `My birth flower is the ${flowerName}! 🌸 "${shareText}" Discover yours at`
  );
  const encodedUrl = encodeURIComponent(shareUrl);

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const pinterestUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedText}&media=${encodeURIComponent(cardImageUrl)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadCard = () => {
    window.open(cardImageUrl, '_blank');
  };

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <button
        onClick={handleDownloadCard}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-copper text-cream rounded-full
                   hover:bg-copper-light transition-colors text-sm font-medium
                   focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        aria-label={`Download your ${flowerName} birth flower card`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Download Card
      </button>

      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 border border-copper/20 text-ink
                   hover:bg-copper-subtle rounded-full transition-colors text-sm
                   focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        aria-label="Share on Twitter"
      >
        Share on X
      </a>

      <a
        href={pinterestUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2.5 border border-copper/20 text-ink
                   hover:bg-copper-subtle rounded-full transition-colors text-sm
                   focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        aria-label="Share on Pinterest"
      >
        Pin It
      </a>

      <button
        onClick={handleCopyLink}
        className="inline-flex items-center gap-2 px-4 py-2.5 border border-copper/20 text-ink
                   hover:bg-copper-subtle rounded-full transition-colors text-sm
                   focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        aria-label="Copy link to clipboard"
      >
        {copied ? '✓ Copied!' : 'Copy Link'}
      </button>
    </div>
  );
}
