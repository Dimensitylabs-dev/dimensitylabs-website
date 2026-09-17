import type { Metadata } from 'next';
import { NotFoundClient } from '@/components/pages/not-found-client';

export const metadata: Metadata = {
  title: '404: Dimension Not Found | Dimensity Labs™',
  description: 'The requested vector coordinates could not be located in this dimensional sector. Return to the Dimensity Labs command nexus.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundClient />;
}
