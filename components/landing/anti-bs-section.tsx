import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AntiBsSection() {
  return (
    <section className="py-24 lg:py-32 border-y border-foreground/10 bg-foreground/[0.02]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-12 h-px bg-foreground/30" />
              Why us
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight leading-[1.05]">
              Tired of agency theater?
            </h2>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              We started Dimensity Labs because sales promises kept outrunning engineering.
              No inflated timelines. No fake testimonials. No fabricated metrics. If we&apos;re
              not the right fit, we&apos;ll tell you—and refer you when we can.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <ul className="space-y-4 text-sm md:text-base text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-foreground/40 font-mono">01</span>
                <span>Founders and leads on the work—not behind an account manager wall.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-foreground/40 font-mono">02</span>
                <span>Industrial AI and product systems with guardrails, not demo theater.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-foreground/40 font-mono">03</span>
                <span>We&apos;ll say if a template tool is enough. Quality over speed theater.</span>
              </li>
            </ul>
            <Link
              href="/about"
              data-cta-location="anti-bs"
              data-cta-label="read-story"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-foreground/70 transition-colors group"
            >
              Read our story
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
