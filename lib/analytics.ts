import { track } from '@vercel/analytics';

type FunnelProps = Record<string, string | number | boolean>;

/** Fire a named funnel event when available (no-ops safely in non-browser contexts). */
export function trackFunnelEvent(
  name: 'cta_click' | 'contact_start' | 'contact_submit',
  props?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === 'undefined') return;
  try {
    const cleaned: FunnelProps | undefined = props
      ? Object.fromEntries(
          Object.entries(props).filter(([, value]) => value !== undefined)
        ) as FunnelProps
      : undefined;
    track(name, cleaned);
  } catch {
    // Analytics must never break UX
  }
}
