'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { Button } from '@/components/ui/button';

export function NotFoundClient() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col overflow-x-hidden">
      <Navigation />

      {/* Hero section matching the home page theme */}
      <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-black">
        {/* Background video from home page */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-70"
          >
            <source
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
              type="video/mp4"
            />
          </video>
          {/* Subtle overlays matching home page */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
        </div>

        {/* Subtle architectural grid lines */}
        <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none opacity-20">
          {[...Array(8)].map((_, i) => (
            <div
              key={`h-${i}`}
              className="absolute h-px bg-white/10"
              style={{
                top: `${12.5 * (i + 1)}%`,
                left: 0,
                right: 0,
              }}
            />
          ))}
          {[...Array(12)].map((_, i) => (
            <div
              key={`v-${i}`}
              className="absolute w-px bg-white/10"
              style={{
                left: `${8.33 * (i + 1)}%`,
                top: 0,
                bottom: 0,
              }}
            />
          ))}
        </div>

        {/* Main hero content */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
          <div className="lg:max-w-[60%]">
            {/* Eyebrow */}
            <div
              className={`mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="inline-flex items-center gap-3 text-sm font-mono text-white/60">
                <span className="w-8 h-px bg-white/30" />
                404 &mdash; Page not found
              </span>
            </div>

            {/* Headline matching the home hero typographic style */}
            <div className="mb-8">
              <h1
                className={`text-left text-[clamp(2.5rem,6vw,6.5rem)] font-display leading-[0.92] tracking-tight text-white transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <span className="block">This page</span>
                <span className="block text-white/50">doesn&apos;t exist.</span>
              </h1>
            </div>

            {/* Simple concise description */}
            <p
              className={`text-base sm:text-lg text-white/60 mb-10 max-w-md leading-relaxed transition-all duration-1000 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              The page you are looking for might have been moved, renamed, or never existed.
            </p>

            {/* Action buttons */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Link href="/">
                <Button
                  size="lg"
                  className="h-12 px-8 rounded-full bg-white hover:bg-white/90 text-black font-medium text-sm transition-all"
                >
                  Back to home
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 rounded-full border-white/20 hover:bg-white/10 text-white font-medium text-sm transition-all"
                >
                  Explore work
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom destination anchors matching home page stats style */}
        <div
          className={`absolute bottom-12 left-0 right-0 px-6 lg:px-12 z-10 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start gap-6 sm:gap-10 lg:gap-20">
            {[
              { title: 'Work', label: 'Case studies & live builds', href: '/projects' },
              { title: 'Services', label: 'Web, mobile & AI systems', href: '/services' },
              { title: 'About', label: 'Studio story & senior team', href: '/about' },
              { title: 'Contact', label: 'Start a project or call', href: '/contact' },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group flex flex-col gap-1">
                <span className="text-2xl lg:text-3xl font-display text-white group-hover:text-white/70 transition-colors">
                  {item.title}
                </span>
                <span className="text-xs text-white/50 leading-tight group-hover:text-white/70 transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
