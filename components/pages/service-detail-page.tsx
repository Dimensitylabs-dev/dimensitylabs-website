import Link from "next/link";
import { FaqSection, type Faq } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import { PageCtaBand } from "@/components/pages/page-cta-band";

export interface ServiceDetailContent {
  eyebrow: string;
  title: string;
  summary: string;
  pain: string;
  outcome: string;
  deliverables: string[];
  timeline: string;
  caseStudies: Array<{ title: string; href: string; note: string }>;
  faqs?: Faq[];
  jsonLd?: Record<string, unknown>;
}

export function ServiceDetailPage({ content }: { content: ServiceDetailContent }) {
  return (
    <>
      <main id="main-content" className="min-h-screen bg-background pt-32 pb-0">
        {content.jsonLd && (
          <>
            <JsonLd data={content.jsonLd} />
            <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: String(content.jsonLd.name), path: new URL(String(content.jsonLd.url)).pathname }])} />
          </>
        )}

        <div className="max-w-4xl mx-auto px-6 lg:px-12 pb-24">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
            {content.eyebrow}
          </span>
          <h1 className="text-4xl md:text-6xl font-display mt-4 mb-6 tracking-tight">
            {content.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            {content.summary}
          </p>

          <div className="grid md:grid-cols-2 gap-10 mt-16 pt-16 border-t border-foreground/10">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">
                The pain
              </h2>
              <p className="text-foreground/90 leading-relaxed">{content.pain}</p>
            </div>
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-3">
                The outcome
              </h2>
              <p className="text-foreground/90 leading-relaxed">{content.outcome}</p>
            </div>
          </div>

          <div className="mt-16 pt-16 border-t border-foreground/10">
            <h2 className="text-2xl font-display mb-6">What you get</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {content.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-muted-foreground border border-foreground/10 rounded-lg px-4 py-3"
                >
                  <span className="text-foreground/40">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 p-6 border border-foreground/10 rounded-lg bg-foreground/[0.02]">
            <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-2">
              Typical timeline
            </h2>
            <p className="text-foreground leading-relaxed">{content.timeline}</p>
          </div>

          {content.faqs && <FaqSection faqs={content.faqs} />}

          <div className="mt-16">
            <h2 className="text-2xl font-display mb-6">Related work</h2>
            <div className="space-y-4">
              {content.caseStudies.map((study) => (
                <Link
                  key={study.href}
                  href={study.href}
                  className="group flex items-center justify-between gap-4 border border-foreground/10 rounded-lg px-5 py-4 hover:border-foreground/25 hover:bg-foreground/[0.02] transition-colors"
                >
                  <div>
                    <div className="font-medium group-hover:text-foreground/80 transition-colors">
                      {study.title}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{study.note}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <PageCtaBand
          headline="Scope this engagement"
          description="Share the problem, constraint, and deadline. We'll respond with an honest fit check."
          location="service-detail"
        />
      </main>
    </>
  );
}
