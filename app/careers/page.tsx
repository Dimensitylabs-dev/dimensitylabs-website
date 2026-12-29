import type { Metadata } from 'next';
import { CareersPageClient } from '@/components/careers/careers-page-client';
import { OG_IMAGES, breadcrumbJsonLd } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Careers: Build. Learn. Create. Grow With Us',
  description:
    'Careers at Dimensity Labs. There are no open roles right now; new internship openings will be posted here.',
  alternates: { canonical: '/careers' },
  openGraph: {
    title: 'Careers at Dimensity Labs: Internship Opportunities',
    description:
      'There are no open roles right now. New internship openings will be posted here.',
    url: '/careers',
    images: OG_IMAGES,
  },
};

export default function CareersPage() {
  return (
    <main id="main-content" className="relative min-h-screen bg-background">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Careers', path: '/careers' }])} />
      <CareersPageClient />
    </main>
  );
}
