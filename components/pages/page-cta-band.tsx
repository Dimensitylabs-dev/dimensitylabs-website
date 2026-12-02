import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageCtaBandProps {
  headline?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  location?: string;
}

export function PageCtaBand({
  headline = "Have a project in mind?",
  description = "Talk directly with the people who will build it. Honest fit check, clear next steps, no sales theater.",
  primaryHref = "/contact",
  primaryLabel = "Start a project",
  location = "page-cta",
}: PageCtaBandProps) {
  return (
    <section className="py-24 bg-foreground/5 border-y border-foreground/10">
      <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-3xl md:text-4xl font-display mb-4">{headline}</h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          {description}
        </p>
        <Link
          href={primaryHref}
          data-cta-location={location}
          data-cta-label="start-project"
          className="inline-flex items-center gap-2 bg-foreground text-background px-7 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors group"
        >
          {primaryLabel}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
