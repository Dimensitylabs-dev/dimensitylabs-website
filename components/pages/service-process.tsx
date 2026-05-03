'use client';

import { useEffect, useState } from 'react';

export function ServiceProcess() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-foreground/5 border-t border-foreground/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="space-y-20">
          {/* Heading */}
          <div className="max-w-2xl">
            <h2 className={`text-5xl md:text-6xl font-display leading-tight mb-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              How we work together
            </h2>
            <p className={`text-lg text-muted-foreground transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}>
              Every project is unique. We follow a proven process that ensures quality, transparency, and results.
            </p>
          </div>

          {/* Process steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Discovery & Strategy",
                points: [
                  "Deep-dive workshops",
                  "User research",
                  "Market analysis",
                  "Technical scoping",
                  "Timeline & budget"
                ]
              },
              {
                step: "02",
                title: "Design & Planning",
                points: [
                  "Wireframes & prototypes",
                  "Visual design system",
                  "Architecture planning",
                  "Infrastructure design",
                  "Sprint planning"
                ]
              },
              {
                step: "03",
                title: "Development & Launch",
                points: [
                  "Agile sprints",
                  "Code reviews",
                  "Testing & QA",
                  "Deployment",
                  "Post-launch support"
                ]
              }
            ].map((phase, index) => (
              <div
                key={phase.step}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="space-y-6">
                  <div>
                    <span className="text-5xl font-display text-muted-foreground">
                      {phase.step}
                    </span>
                    <h3 className="text-2xl font-display mt-4">
                      {phase.title}
                    </h3>
                  </div>
                  
                  <ul className="space-y-3">
                    {phase.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="text-foreground/30 font-bold mt-1">•</span>
                        <span className="text-muted-foreground leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
