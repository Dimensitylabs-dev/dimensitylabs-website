import type { Metadata } from 'next';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { CareersPageClient } from '@/components/careers/careers-page-client';

export const metadata: Metadata = {
  title: 'Careers — Build. Learn. Create. Grow With Us',
  description:
    'Explore internship opportunities at Dimensity Labs. Work on real products, learn alongside ambitious engineers and designers, and build your career in modern software and AI.',
  alternates: { canonical: '/careers' },
  openGraph: {
    title: 'Careers at Dimensity Labs — Internship Opportunities',
    description:
      'Join our team. Explore open internship roles in web development, marketing, social media, operations, and AI.',
    url: '/careers',
  },
};

export default function CareersPage() {
  return (
    <main id="main-content" className="relative min-h-screen bg-background">
      <Navigation />
      <CareersPageClient />
      <FooterSection />
    </main>
  );
}
