'use client';

import { useEffect, useState } from 'react';

export function ContactHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-[50vh] flex flex-col justify-center items-center relative overflow-hidden bg-background pt-32 pb-16">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-foreground/5" />
      
      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="space-y-8 text-center">
          <span className={`inline-flex items-center justify-center gap-3 text-sm font-mono text-muted-foreground transition-all duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            <span className="w-8 h-px bg-foreground/30" />
            Get in touch
            <span className="w-8 h-px bg-foreground/30" />
          </span>

          <h1 className={`text-6xl md:text-7xl lg:text-[96px] font-display tracking-tight leading-[0.9] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Let&apos;s start
            <br />
            <span className="text-muted-foreground">a conversation.</span>
          </h1>

          <p className={`text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}>
            Whether you have a project in mind or just want to chat, we&apos;d love to hear from you. Fill out the form or reach us directly.
          </p>
        </div>
      </div>
    </section>
  );
}
