'use client';

import { culturePrinciples } from '@/lib/careers-data';
import { Hammer, Compass, Lightbulb, Users } from 'lucide-react';

const icons = [Hammer, Compass, Lightbulb, Users];

export function CultureValues() {
  return (
    <section className="py-20 sm:py-24 bg-foreground/[0.02] border-y border-foreground/10 relative">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Eyebrow and heading */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Our Culture &amp; Mindset
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display tracking-tight text-foreground">
            How We Work Together
          </h2>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {culturePrinciples.map((item, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-foreground/[0.02] border border-foreground/10 hover:border-foreground/20 transition-all duration-300 space-y-4 group hover:bg-foreground/[0.04]"
              >
                <div className="w-10 h-10 rounded-xl bg-foreground/[0.05] border border-foreground/10 flex items-center justify-center text-foreground group-hover:scale-105 transition-transform">
                  <IconComponent className="w-5 h-5 text-foreground/80" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-display text-foreground group-hover:text-foreground/90 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
