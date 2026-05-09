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
          background: 'linear-gradient(135deg, #0a0a12 0%, #111122 50%, #0a0a12 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <span
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: '#f0f0f0',
              letterSpacing: '-0.02em',
            }}
          >
            DIMENSITY
          </span>
          <span
            style={{
              fontSize: '20px',
              color: '#888',
              fontFamily: 'monospace',
              marginTop: '8px',
            }}
          >
            LABS
          </span>
        </div>

        <div
          style={{
            fontSize: '64px',
            fontWeight: 700,
            color: '#e8e8e8',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '24px',
          }}
        >
          Digital Product &
          <br />
          AI Integration Studio
        </div>

        <div
          style={{
            fontSize: '24px',
            color: '#888',
            lineHeight: 1.5,
            maxWidth: '700px',
          }}
        >
          Senior-only team building transformative web, mobile, and AI-powered solutions.
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            right: '80px',
            fontSize: '18px',
            color: '#555',
            fontFamily: 'monospace',
          }}
        >
          dimensitylabs.dev
        </div>
      </div>
    ),
    { ...size }
  );
}
