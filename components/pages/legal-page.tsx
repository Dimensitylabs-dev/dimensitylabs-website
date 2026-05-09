'use client';

import { useEffect, useState } from 'react';

interface LegalSection {
  title: string;
  content: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalPage({ eyebrow, title, subtitle, lastUpdated, sections }: LegalPageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <span
            className={`inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="w-8 h-px bg-foreground/30" />
            {eyebrow}
          </span>

          <h1
            className={`text-5xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.9] mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {title}
          </h1>

          <p
            className={`text-lg text-muted-foreground leading-relaxed mb-4 transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {subtitle}
          </p>

          <p
            className={`text-sm font-mono text-muted-foreground/60 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Last updated: {lastUpdated}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-foreground/10 mb-16" />

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, i) => (
            <div
              key={section.title}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <h2 className="text-xl font-display mb-4">{section.title}</h2>
              <div className="space-y-4">
                {section.content.map((paragraph, j) => (
                  <p key={j} className="text-muted-foreground leading-relaxed text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact note */}
        <div className="mt-20 p-8 border border-foreground/10 rounded-sm">
          <p className="text-sm text-muted-foreground leading-relaxed">
            If you have any questions about this policy, please contact us at{' '}
            <a
              href="mailto:legal@dimensitylabs.dev"
              className="text-foreground underline underline-offset-4 hover:text-foreground/80 transition-colors"
            >
              legal@dimensitylabs.dev
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
