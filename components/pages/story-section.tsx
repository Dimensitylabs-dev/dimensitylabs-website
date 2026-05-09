'use client';

import { useEffect, useState } from 'react';

export function StorySection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className={`space-y-12 transition-all duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}>
          <div>
            <span className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
              Our story
            </span>
            <h2 className="text-5xl md:text-6xl font-display mt-4 leading-tight">
              Founded in 2025 by engineers who won&apos;t compromise.
            </h2>
          </div>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              We started Dimensity Labs because we were tired of agencies promising everything and delivering mediocrity. We&apos;d worked with dozens of studios—large and small—and saw the same pattern: sales promises that engineering can&apos;t keep, budgets that multiply, timelines that slip, and teams where juniors do the work while seniors take credit.
            </p>

            <p>
              So we built something different. A studio with only senior engineers. No juniors. No outsourcing. No pretense. We have ten founding clients who chose us specifically because they value this honesty. They know our names, they know our work directly, and they know what they&apos;re getting.
            </p>

            <p>
              Our approach is simple: say what we can do. Do exactly that. No inflated timelines. No fake testimonials. No fabricated metrics. If we don&apos;t think we&apos;re the right fit, we&apos;ll tell you. If we think you need a bigger firm, we&apos;ll recommend one.
            </p>

            <p>
              We work with founders and builders who value product quality over speed to market. Clients who would rather wait for excellence than live with technical debt. Partners who understand that great products require great engineering, and great engineering takes time and investment.
            </p>

            <p>
              We&apos;re small by design. We&apos;re selective by principle. And we&apos;re built to last.
            </p>
          </div>

          {/* Core metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-foreground/10">
            {[
              { value: "2025", label: "Founded" },
              { value: "100%", label: "Senior engineers" },
              { value: "0", label: "Juniors or outsourcing" },
              { value: "Global", label: "Remote-first team" },
              { value: "NDA", label: "Default for all clients" },
              { value: "Always", label: "Honest" }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-display text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
