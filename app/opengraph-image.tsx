import { ImageResponse } from 'next/og'

export const alt = 'Dimensity Labs | Digital Product & AI Integration Studio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* The same mark as components/site/logo-mark.tsx. */
const mark = (fill: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="55 68 290 264" fill="${fill}"><path d="M87 77H180V187H63V101Q63 77 87 77Z"/><path fill-rule="evenodd" d="M63 205H180V323H63ZM123 205a58 58 0 1 0 .1 0Z"/><path d="M196 79C248 84 286 130 287 187H196Z"/><path d="M196 205H287C286 267 248 316 196 322Z"/><circle cx="308" cy="294" r="28"/></svg>`,
  )}`

/* Light share card: cream background, a large faded mark on the right, domain on a pill. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #f7f6f2 0%, #ecebe4 100%)',
          color: '#111',
        }}
      >
        <img
          alt=""
          width={560}
          height={510}
          src={mark('#111111')}
          style={{ position: 'absolute', right: -90, bottom: -110, opacity: 0.07 }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img alt="" width={72} height={66} src={mark('#111111')} />
          <div style={{ display: 'flex', fontSize: 30, letterSpacing: 6, fontWeight: 600 }}>DIMENSITY LABS</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 28, letterSpacing: 5, color: '#6b6a64', marginBottom: 22 }}>
            DIGITAL PRODUCT & AI STUDIO
          </div>
          <div style={{ display: 'flex', fontSize: 84, lineHeight: 1.04, letterSpacing: -3, maxWidth: 900, fontWeight: 700 }}>
            Products that move business forward.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              padding: '14px 30px',
              fontSize: 30,
              fontWeight: 600,
              color: '#f7f6f2',
              background: '#111',
              borderRadius: 999,
            }}
          >
            dimensitylabs.com
          </div>
        </div>
      </div>
    ),
    size,
  )
}
