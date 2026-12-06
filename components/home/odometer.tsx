/* Digits roll into place, like a mileage counter, once scrolled into view. */
export function Odometer({ value, suffix = '' }: { value: string; suffix?: string }) {
  return (
    <strong className="odo" data-reveal role="img" aria-label={value + suffix}>
      {value.split('').map((digit, i) => (
        <span key={i} className="odo-col" data-digit={digit} aria-hidden="true">
          <span style={{ ['--d' as string]: Number(digit), ['--i' as string]: i }}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </strong>
  )
}
