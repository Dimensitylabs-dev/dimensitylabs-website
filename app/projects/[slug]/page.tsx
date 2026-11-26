import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Clock, Sparkles, User, ExternalLink } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { ENGAGEMENT_TIER_LABELS, projects } from '@/lib/projects-data';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dimensitylabs.dev';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} Case Study | Dimensity Labs`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  // Find next project for looping/continuation CTA
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const creativeWorkJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    dateCreated: project.year,
    creator: {
      '@type': 'Organization',
      name: 'Dimensity Labs',
      url: SITE_URL,
    },
    keywords: project.tags.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <Navigation />
      
      <main className="min-h-screen bg-background text-foreground pt-32 pb-24 relative overflow-hidden">
        {/* Dynamic decorative backdrop gradients */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-[150px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Back Button */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-12 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Back to portfolio
          </Link>

          {/* Project Title & Breadcrumb */}
          <div className="mb-16">
            <span className="text-xs font-mono text-muted-foreground block mb-4">
              Case Study — {ENGAGEMENT_TIER_LABELS[project.engagement]} · {project.type}
            </span>
            <h1 className="text-5xl md:text-7xl font-display mb-8 tracking-tight">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl">
              {project.description}
            </p>

            {/* Direct Project Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-lg text-xs font-mono font-bold hover:bg-foreground/90 transition-colors shadow-sm"
                >
                  <span>Live Platform</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.githubUrl && project.githubUrl !== project.liveUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-foreground/20 text-foreground px-5 py-2.5 rounded-lg text-xs font-mono hover:bg-foreground/5 transition-colors"
                >
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Project Metadata Block */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-foreground/10 mb-16">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Client</span>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <User className="w-4 h-4 text-muted-foreground shrink-0" />
                {project.client}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Role & Services</span>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Sparkles className="w-4 h-4 text-muted-foreground shrink-0" />
                {project.role}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Timeline</span>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                {project.duration}
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Year</span>
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                {project.year}
              </div>
            </div>
          </div>

          {/* Metrics Spotlight Grid */}
          <div className="mb-20">
            <h2 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-8">Performance & Business Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.metrics.map((metric, i) => (
                <div
                  key={i}
                  className="border border-foreground/10 bg-foreground/[0.01] p-8 rounded-lg flex flex-col justify-center relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full pointer-events-none" />
                  <div className="text-4xl md:text-5xl font-mono font-bold tracking-tight mb-2 text-foreground">
                    {metric.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-mono uppercase tracking-wide">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Narrative Section */}
          <div className="space-y-16 mb-24">
            {/* Project Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <h2 className="text-2xl font-medium font-display md:col-span-1">Project Overview</h2>
              <div className="md:col-span-2 text-muted-foreground text-base leading-relaxed space-y-4">
                <p>{project.fullDescription}</p>
              </div>
            </div>

            {/* Problem Statement */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-foreground/5">
              <h2 className="text-2xl font-medium font-display md:col-span-1 text-red-400/80">The Problem</h2>
              <div className="md:col-span-2 text-muted-foreground text-base leading-relaxed">
                <p>{project.problem}</p>
              </div>
            </div>

            {/* Solution Engineered */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-foreground/5">
              <h2 className="text-2xl font-medium font-display md:col-span-1 text-green-400/80">Our Solution</h2>
              <div className="md:col-span-2 text-muted-foreground text-base leading-relaxed">
                <p>{project.solution}</p>
              </div>
            </div>

            {/* Results / Impact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-foreground/5">
              <h2 className="text-2xl font-medium font-display md:col-span-1">Results & Business Impact</h2>
              <div className="md:col-span-2 text-muted-foreground text-base leading-relaxed">
                <p>{project.results}</p>
              </div>
            </div>

            {/* Technologies Utilized */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-foreground/5">
              <h2 className="text-2xl font-medium font-display md:col-span-1">Technology Stack</h2>
              <div className="md:col-span-2">
                <div className="flex flex-wrap gap-2.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 border border-foreground/10 bg-foreground/[0.02] text-xs font-mono text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry CTA — peak intent after proof */}
          <div className="border border-foreground/10 bg-foreground/[0.02] rounded-lg p-8 md:p-12 mb-16 text-center">
            <h2 className="text-2xl md:text-3xl font-display mb-3">
              Build something like this
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
              Tell us what you&apos;re shipping. We&apos;ll give you an honest fit check and a clear next step.
            </p>
            <Link
              href={`/contact?ref=${project.slug}`}
              data-cta-location="case-study"
              data-cta-label="build-like-this"
              className="inline-flex items-center gap-2 bg-foreground text-background px-7 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors group"
            >
              Start a project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Pagination Navigation */}
          <div className="border-t border-foreground/10 pt-16 flex flex-col md:flex-row items-center justify-between gap-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              All Projects
            </Link>

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col md:items-end text-left md:text-right max-w-sm"
              >
                <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest block mb-2">Next Case Study</span>
                <span className="text-xl font-medium group-hover:text-muted-foreground transition-colors inline-flex items-center gap-2">
                  {nextProject.title}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </main>

      <FooterSection />
    </>
  );
}
