import { ImageResponse } from '@vercel/og';
import { getFlowerByDate, getMonthNameFromNumber } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const runtime = 'edge';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const month = parseInt(searchParams.get('month') || '1', 10);
    const day = parseInt(searchParams.get('day') || '1', 10);

    const flower = getFlowerByDate(month, day);
    if (!flower) {
      return new Response('Flower not found', { status: 404 });
    }

    const monthName = getMonthNameFromNumber(month);
    const personalityLine = flower.personalityTraits[0] || '';

    return new ImageResponse(
      (
        <div
          style={{
            width: 1200,
            height: 630,
            background: '#FAF7F2',
            display: 'flex',
            fontFamily: 'serif',
          }}
        >
          {/* Left panel: decorative */}
          <div
            style={{
              width: 420,
              height: '100%',
              background: '#E8EFE2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 180,
              color: '#2D5016',
              opacity: 0.3,
            }}
          >
            &#10047;
          </div>

          {/* Right panel: content */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '48px 56px',
            }}
          >
            {/* Date label */}
            <p
              style={{
                fontSize: 20,
                color: '#2D5016',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                marginBottom: 16,
                fontWeight: 500,
              }}
            >
              {monthName} {day}
            </p>

            {/* Flower name */}
            <h1
              style={{
                fontSize: 72,
                color: '#2C2C2C',
                marginBottom: 16,
                lineHeight: 1.1,
                fontWeight: 700,
              }}
            >
              {flower.name}
            </h1>

            {/* Personality line */}
            <p
              style={{
                fontSize: 26,
                color: '#6B6B6B',
                fontStyle: 'italic',
                lineHeight: 1.4,
                marginBottom: 32,
                maxWidth: '90%',
              }}
            >
              &ldquo;{personalityLine.slice(0, 120)}&rdquo;
            </p>

            {/* Brand watermark */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <p
                style={{
                  fontSize: 20,
                  color: '#2D5016',
                  fontWeight: 600,
                }}
              >
                {SITE_NAME}
              </p>
              <p
                style={{
                  fontSize: 16,
                  color: '#999999',
                  marginLeft: 8,
                }}
              >
                Discover Your Bloom
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 4,
              background: '#2D5016',
            }}
          />
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : 'Unknown error';
    return new Response(`Failed to generate image: ${message}`, { status: 500 });
  }
}
