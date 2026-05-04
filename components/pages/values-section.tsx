'use client';

import { useEffect, useState } from 'react';

const values = [
  {
    title: "No BS",
    description: "We tell you the truth. If something will take 6 months, we say 6 months. If we're not the right fit, we say that too. No inflated promises, no fake metrics."
  },
  {
    title: "Senior-only",
    description: "Every person on your project is experienced. No juniors, no outsourcing, no training wheels. You get our best people doing the work, not shadowing it."
  },
  {
    title: "Quality first",
    description: "We'd rather skip a project than take one we can't do right. Technical debt isn't a feature—it's a problem we solve from day one."
  },
  {
    title: "Direct access",
    description: "You talk to the people building your product. Founders and senior engineers. No account managers, no middlemen translating vision into gibberish."
  },
  {
    title: "Long-term thinking",
    description: "We build products that last. Architecture that scales. Code that your team can understand and maintain years from now."
  },
  {
    title: "Selective partners",
    description: "We say no more than we say yes. We work with founders and teams who value quality over speed, investment over shortcuts."
  }
];

export function ValuesSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-24 bg-foreground/5 border-y border-foreground/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="space-y-16">
          {/* Heading */}
          <div className={`max-w-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <h2 className="text-5xl md:text-6xl font-display leading-tight">
              What we actually believe
            </h2>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <div className="space-y-3">
                  <h3 className="text-2xl font-display text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
