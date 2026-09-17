import type { Metadata } from 'next';
import { NotFoundClient } from '@/components/pages/not-found-client';

export const metadata: Metadata = {
  title: '404: Page Not Found | Dimensity Labs',
  description: 'The page you are looking for could not be found. Explore our work or return to the home page.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <NotFoundClient />;
}
