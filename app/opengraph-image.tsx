import { ImageResponse } from 'next/og'

export const alt = 'Dimensity Labs | Digital Product & AI Integration Studio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/* The same mark as components/site/logo-mark.tsx. */
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="55 68 290 264" fill="#f7f6f2"><path d="M87 77H180V187H63V101Q63 77 87 77Z"/><path fill-rule="evenodd" d="M63 205H180V323H63ZM123 205a58 58 0 1 0 .1 0Z"/><path d="M196 79C248 84 286 130 287 187H196Z"/><path d="M196 205H287C286 267 248 316 196 322Z"/><circle cx="308" cy="294" r="28"/></svg>`

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#0f0f0f', color: '#f7f6f2' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <img alt="" width={110} height={100} src={`data:image/svg+xml,${encodeURIComponent(MARK)}`} />
          <div style={{ display: 'flex', fontSize: 40, letterSpacing: 2 }}>DIMENSITY LABS™</div>
        </div>
        <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
          We build digital products that move business forward.
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#a9a8a2' }}>dimensitylabs.dev</div>
      </div>
    ),
    size,
  )
}
