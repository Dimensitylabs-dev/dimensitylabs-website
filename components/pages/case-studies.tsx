'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '@/lib/projects-data';

export function CaseStudies() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Intro */}
        <div className={`mb-16 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <p className="text-sm text-muted-foreground font-mono mb-4">Our work</p>
          <h2 className="text-3xl font-medium mb-4">Selected projects</h2>
          <p className="text-muted-foreground max-w-lg">
            A selection of our public platforms, open-source utilities, and student-led community ecosystems.
            Explore live previews, inspect the repositories, or read detailed case studies.
          </p>
        </div>

        {/* Project cards list */}
        <div className="space-y-6 mb-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              onClick={(e) => {
                const target = e.target as HTMLElement;
                if (target.closest('.no-card-click')) {
                  return;
                }
                router.push(`/projects/${project.slug}`);
              }}
              className={`block border border-foreground/10 p-8 transition-all duration-700 hover:border-foreground/20 hover:bg-foreground/[0.01] rounded-xl cursor-pointer ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono text-muted-foreground block mb-2">{project.type}</span>
                  <h3 className="text-xl font-medium">{project.title}</h3>
                </div>
                <span className="text-sm text-muted-foreground font-mono shrink-0">{project.duration}</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl text-sm leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap items-center justify-between gap-6 border-t border-foreground/5 pt-6">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 border border-foreground/10 text-muted-foreground bg-foreground/[0.01] rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="flex items-center gap-4">
                  {/* Live Link */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-card-click inline-flex items-center gap-1.5 text-xs font-mono text-foreground font-semibold hover:text-muted-foreground transition-colors"
                  >
                    Live Demo
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {/* Case Study Link */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors font-medium ml-2 border-l border-foreground/10 pl-4"
                  >
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center py-12 border border-dashed border-foreground/10 transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <p className="text-muted-foreground mb-6 text-sm">
            Want to learn more about our work or discuss a new collaboration?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors group"
          >
            Start a project
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
