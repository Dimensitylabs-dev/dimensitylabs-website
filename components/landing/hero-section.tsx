import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/cta-link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-start overflow-hidden bg-black">
      {/* Background video — deferred visually via overlay; still loads for atmosphere */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-80"
        >
          <source
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bg-hero-0BnFGdr81Ifnj3WbBZoNt1KE4D5DMT.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
      </div>

      {/* Subtle grid lines */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none opacity-20" aria-hidden="true">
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

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        <div className="lg:max-w-[60%]">
          <div className="mb-8">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-white/60">
              <span className="w-8 h-px bg-white/30" />
              Digital Product &amp; AI Integration Studio
            </span>
          </div>

          <div className="mb-6">
            <h1 className="text-left text-[clamp(2rem,5vw,5.5rem)] font-display leading-[0.95] tracking-tight text-white">
              <span className="block">Production web, mobile,</span>
              <span className="block">and AI—without</span>
              <span className="block text-white/70">agency theater.</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-10">
            Founders and engineers ship real products with honest timelines and no middle layers.
            From industrial AI systems to polished digital products.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4">
            <CtaLink
              href="/contact"
              ctaLocation="hero"
              ctaLabel="start-project"
              className="inline-flex items-center gap-2 bg-white text-black px-7 h-12 rounded-full text-sm font-medium hover:bg-white/90 transition-colors group"
            >
              Start a project
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </CtaLink>
            <CtaLink
              href="/projects"
              ctaLocation="hero"
              ctaLabel="view-work"
              className="inline-flex items-center gap-2 border border-white/25 text-white px-7 h-12 rounded-full text-sm font-medium hover:bg-white/10 transition-colors"
            >
              View work
            </CtaLink>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 right-0 px-4 sm:px-6 lg:px-12 z-10">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-start gap-6 sm:gap-10 lg:gap-20">
          {[
            { value: "10+", label: "founding clients" },
            { value: "0", label: "agency layers" },
            { value: "2025", label: "founded" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-3xl lg:text-4xl font-display text-white">{stat.value}</span>
              <span className="text-xs text-white/50 leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
