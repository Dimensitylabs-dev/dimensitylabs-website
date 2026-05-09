'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Investment Platform",
    type: "Web Application",
    description: "Full-stack platform helping institutional clients manage complex investment workflows. Built with senior engineers only.",
    duration: "2yr ongoing partnership",
    tags: ["React", "Next.js", "PostgreSQL", "AWS"],
  },
  {
    id: 2,
    title: "Mobile Analytics App",
    type: "Mobile Application",
    description: "Native iOS and Android app for real-time data analysis. Client chose us for technical depth and long-term reliability.",
    duration: "18mo active development",
    tags: ["React Native", "TypeScript", "Firebase"],
  },
  {
    id: 3,
    title: "B2B SaaS Dashboard",
    type: "Web Application",
    description: "Enterprise dashboard handling complex workflows for a Series B company. Focused on performance and scalability from day one.",
    duration: "1.5yr live production",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
];

export function CaseStudies() {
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
            Most of our client work is under NDA. Here&apos;s a summary of recent engagements. 
            For detailed case studies, book a call with our team.
          </p>
        </div>

        {/* Project cards */}
        <div className="space-y-6 mb-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`border border-foreground/10 p-8 transition-all duration-700 hover:border-foreground/20 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono text-muted-foreground block mb-2">{project.type} — Confidential</span>
                  <h3 className="text-xl font-medium">{project.title}</h3>
                </div>
                <span className="text-sm text-muted-foreground font-mono shrink-0">{project.duration}</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-2xl">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono px-2.5 py-1 border border-foreground/10 text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center py-12 border border-dashed border-foreground/10 transition-all duration-700 delay-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <p className="text-muted-foreground mb-6">
            Want to learn more about our work? Let&apos;s talk.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors group"
          >
            Book a call
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
