/* The Dimensity "D." redrawn as separate pieces so they can move. The circle cut
   out of the bottom-left block stays empty. Colour follows the surrounding text. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="55 68 290 264" aria-hidden="true">
      <path className="m m1" d="M87 77H180V187H63V101Q63 77 87 77Z" />
      <path className="m m2" fillRule="evenodd" d="M63 205H180V323H63ZM123 205a58 58 0 1 0 .1 0Z" />
      <path className="m m3" d="M196 79C248 84 286 130 287 187H196Z" />
      <path className="m m4" d="M196 205H287C286 267 248 316 196 322Z" />
      <circle className="m m-dot" cx="308" cy="294" r="28" />
    </svg>
  )
}
