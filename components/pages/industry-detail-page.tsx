import Link from "next/link";
import { FaqSection, type Faq } from "@/components/seo/faq-section";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import { PageCtaBand } from "@/components/pages/page-cta-band";

export interface IndustryDetailContent {
  eyebrow: string;
  title: string;
  summary: string;
  challenges: string[];
  approach: string;
  caseStudies: Array<{ title: string; href: string; note: string }>;
  faqs?: Faq[];
  jsonLd?: Record<string, unknown>;
}

export function IndustryDetailPage({ content }: { content: IndustryDetailContent }) {
  return (
    <>
      <main id="main-content" className="min-h-screen bg-background pt-32 pb-0">
        {content.jsonLd && (
          <>
            <JsonLd data={content.jsonLd} />
            <JsonLd data={breadcrumbJsonLd([{ name: String(content.jsonLd.name), path: new URL(String(content.jsonLd.url)).pathname }])} />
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

          <div className="mt-16 pt-16 border-t border-foreground/10">
            <h2 className="text-2xl font-display mb-6">Challenges we solve</h2>
            <ul className="space-y-3">
              {content.challenges.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="text-foreground/40 mt-1">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 pt-16 border-t border-foreground/10">
            <h2 className="text-2xl font-display mb-4">Our approach</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">{content.approach}</p>
          </div>

          {content.faqs && <FaqSection faqs={content.faqs} />}

          <div className="mt-16">
            <h2 className="text-2xl font-display mb-6">Proof in this vertical</h2>
            <div className="space-y-4">
              {content.caseStudies.map((study) => (
                <Link
                  key={study.href}
                  href={study.href}
                  className="group flex items-center justify-between gap-4 border border-foreground/10 rounded-lg px-5 py-4 hover:border-foreground/25 hover:bg-foreground/[0.02] transition-colors"
                >
                  <div>
                    <div className="font-medium">{study.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{study.note}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <PageCtaBand
          headline="Talk through your vertical"
          description="Bring the workflow, compliance constraint, or guest experience problem. We'll tell you what is buildable."
          location="industry-detail"
        />
      </main>
    </>
  );
}
