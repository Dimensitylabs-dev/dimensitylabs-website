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
              Eight years of building, learning, and growing.
            </h2>
          </div>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Dimensity Labs was born from a simple observation: most digital agencies focus on one thing—either amazing design or solid engineering. We wanted to do both, equally well.
            </p>

            <p>
              In 2016, our founders came together with a vision to build a studio where designers and engineers collaborated seamlessly, where product strategy informed every decision, and where quality was never compromised for speed. We started small—just three of us—but our ambition was enormous.
            </p>

            <p>
              Over the past eight years, we&apos;ve grown to 35+ talented individuals. We&apos;ve delivered 150+ projects for startups and enterprises across 25+ countries. We&apos;ve built web applications, native apps, AI-powered platforms, and everything in between. More importantly, we&apos;ve built a culture that celebrates excellence, embraces challenges, and puts our clients&apos; success above everything else.
            </p>

            <p>
              Every project teaches us something new. Every team member brings a unique perspective. Every challenge pushes us to innovate. This is what drives us forward.
            </p>
          </div>

          {/* Timeline milestones */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-foreground/10">
            {[
              { year: "2016", label: "Founded" },
              { year: "2018", label: "15 team members" },
              { year: "2020", label: "100 projects" },
              { year: "2024", label: "150+ projects" }
            ].map((milestone) => (
              <div key={milestone.year} className="text-center">
                <div className="text-3xl font-display text-foreground">
                  {milestone.year}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  {milestone.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
