'use client';

import Link from 'next/link';
import { trackFunnelEvent } from '@/lib/analytics';

type CtaLinkProps = React.ComponentProps<typeof Link> & {
  ctaLocation: string;
  ctaLabel: string;
};

export function CtaLink({ ctaLocation, ctaLabel, onClick, ...props }: CtaLinkProps) {
  return (
    <Link
      {...props}
      data-cta-location={ctaLocation}
      data-cta-label={ctaLabel}
      onClick={(event) => {
        trackFunnelEvent('cta_click', {
          location: ctaLocation,
          label: ctaLabel,
        });
        onClick?.(event);
      }}
    />
  );
}
