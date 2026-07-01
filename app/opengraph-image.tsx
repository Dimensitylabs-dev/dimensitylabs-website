import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Dimensity Labs — Digital Product & AI Integration Studio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a12',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
          overflow: 'hidden',
          gap: '80px',
        }}
      >
        {/* Background glow orbs */}
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '-80px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100, 60, 200, 0.25) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-120px',
            left: '-80px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(80, 40, 180, 0.20) 0%, transparent 70%)',
          }}
        />

        {/* Logo mark — geometric D. */}
        <div
          style={{
            display: 'flex',
            flexShrink: 0,
            width: '240px',
            height: '240px',
            position: 'relative',
          }}
        >
          {/* Top-left quadrant: rounded TL rectangle */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '112px',
              height: '112px',
              background: 'white',
              borderTopLeftRadius: '22px',
            }}
          />
          {/* Bottom-left quadrant: rectangle */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '112px',
              height: '112px',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Circle cutout inside */}
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '50%',
                background: '#0a0a12',
              }}
            />
          </div>
          {/* Right semicircle (D bow) — top half */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '120px',
              height: '120px',
              borderTopRightRadius: '120px',
              background: 'white',
            }}
          />
          {/* Right semicircle (D bow) — bottom half */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: '120px',
              height: '120px',
              borderBottomRightRadius: '120px',
              background: 'white',
            }}
          />
          {/* Cross gaps (vertical) */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '110px',
              width: '8px',
              height: '240px',
              background: '#0a0a12',
            }}
          />
          {/* Cross gaps (horizontal) */}
          <div
            style={{
              position: 'absolute',
              top: '110px',
              left: 0,
              width: '240px',
              height: '8px',
              background: '#0a0a12',
            }}
          />
          {/* Small period dot */}
          <div
            style={{
              position: 'absolute',
              bottom: '14px',
              right: '-20px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'white',
            }}
          />
        </div>

        {/* Right: Text content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            flex: 1,
          }}
        >
          {/* Brand name */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span
              style={{
                fontSize: '42px',
                fontWeight: 800,
                color: '#f5f5f5',
                letterSpacing: '-0.02em',
              }}
            >
              DIMENSITY
            </span>
            <span
              style={{
                fontSize: '16px',
                color: '#555',
                fontFamily: 'monospace',
                letterSpacing: '0.1em',
              }}
            >
              LABS™
            </span>
          </div>

          {/* Main headline */}
          <div
            style={{
              fontSize: '52px',
              fontWeight: 800,
              color: '#eeeeee',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}
          >
            Digital Product &<br />AI Integration Studio
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: '20px',
              color: '#666',
              lineHeight: 1.5,
              maxWidth: '560px',
            }}
          >
            Senior-only team building transformative web, mobile, and AI-powered solutions.
          </div>

          {/* URL */}
          <div
            style={{
              fontSize: '16px',
              color: '#444',
              fontFamily: 'monospace',
              letterSpacing: '0.05em',
              marginTop: '8px',
            }}
          >
            dimensitylabs.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
