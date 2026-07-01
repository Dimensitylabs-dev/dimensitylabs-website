import type { Metadata } from 'next';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { ProjectsList } from '@/components/pages/projects-list';
import { projects } from '@/lib/projects-data';

export const metadata: Metadata = {
  title: 'Our Projects — Selected Case Studies & Portfolio',
  description:
    'Explore transformative digital products built by Dimensity Labs. High-end case studies spanning web applications, mobile platforms, and serverless workflows.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Our Projects — Selected Case Studies & Portfolio | Dimensity Labs',
    description:
      'Explore transformative digital products built by Dimensity Labs. High-end case studies spanning web, mobile, and serverless workflows.',
    url: '/projects',
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <ProjectsList initialProjects={projects} />
      <FooterSection />
    </>
  );
}
