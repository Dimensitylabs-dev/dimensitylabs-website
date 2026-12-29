'use client';

import { careerPositions } from '@/lib/careers-data';

import { useEffect, useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CareersHero() {
  const hiring = careerPositions.length > 0;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleScrollToPositions = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('open-positions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[75vh] flex flex-col justify-center items-center overflow-hidden bg-background pt-36 pb-20 border-b border-foreground/10">
      {/* Background ambient lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-foreground/5 rounded-full blur-[140px] pointer-events-none" 
      />
      
      {/* Subtle background grid pattern */}
      <div 
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 w-full text-center">
        <div className="space-y-8 flex flex-col items-center">
          
          {/* Badge */}
          <div
            className={`max-sm:!opacity-100 max-sm:!translate-y-0 max-sm:!transition-none transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-foreground/[0.06] border border-foreground/15 text-xs sm:text-sm font-mono text-foreground/90 backdrop-blur-md shadow-xs hover:border-foreground/30 transition-colors">
              {hiring ? (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              ) : (
                <span className="inline-flex rounded-full h-2 w-2 bg-foreground/40"></span>
              )}
              <span>{hiring ? "We're Hiring Interns" : 'No open roles right now'}</span>
              <Sparkles className="w-3.5 h-3.5 text-foreground/60 ml-0.5" />
            </div>
          </div>

          {/* Heading */}
          <h1
            className={`max-sm:!opacity-100 max-sm:!translate-y-0 max-sm:!transition-none text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-display tracking-tight leading-[0.95] text-foreground transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Build. Learn. Create.
            <br />
            <span className="italic text-foreground/80 font-normal">Grow With Us.</span>
          </h1>

          {/* Supporting Text */}
          <p
            className={`max-sm:!opacity-100 max-sm:!translate-y-0 max-sm:!transition-none text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-150 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Join a team where ideas turn into real products. Work on meaningful projects,
            learn alongside ambitious people, and gain hands-on experience solving real-world
            problems.
          </p>

          {/* Primary CTA */}
          <div
            className={`max-sm:!opacity-100 max-sm:!translate-y-0 max-sm:!transition-none pt-4 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <a
              href="#open-positions"
              onClick={handleScrollToPositions}
              className="inline-flex items-center"
            >
              <Button
                size="lg"
                className="group rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium px-8 h-12 text-sm sm:text-base shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{hiring ? 'Explore Open Roles' : 'See Openings'}</span>
                <ArrowDown className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-y-1" />
              </Button>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
