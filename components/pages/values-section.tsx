'use client';

import { useEffect, useState } from 'react';

const values = [
  {
    title: "Excellence",
    description: "We never settle for good enough. Every pixel, every line of code, every interaction is crafted with precision and care."
  },
  {
    title: "Partnership",
    description: "Your success is our success. We work as an extension of your team, deeply invested in your long-term vision and outcomes."
  },
  {
    title: "Innovation",
    description: "We stay curious and push boundaries. We embrace new technologies and methodologies to give our clients competitive advantages."
  },
  {
    title: "Transparency",
    description: "We communicate clearly and honestly. You always know where things stand, what decisions we're making, and why."
  },
  {
    title: "Respect",
    description: "We respect our clients, our team, and the craft. We listen more than we talk, and we value every perspective."
  },
  {
    title: "Impact",
    description: "We build products that matter. Every project is a chance to make a real difference in our clients' businesses and users' lives."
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
              Our values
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
