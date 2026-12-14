import type { Metadata } from "next";
import { IndustryDetailPage } from "@/components/pages/industry-detail-page";
import { OG_IMAGES, SITE_URL } from '@/lib/site'


export const metadata: Metadata = {
  title: "Industrial AI: RAG for Manufacturing & Procurement",
  description:
    "Industrial AI systems for plant diagnostics, procurement agents, and materials traceability. Deterministic guardrails for manufacturing and ops teams.",
  alternates: { canonical: "/industries/industrial-ai" },
  openGraph: {
    title: "Industrial AI | Dimensity Labs",
    description:
      "RAG for manufacturing, procurement agents, and ESG traceability, built for real ops constraints.",
    url: "/industries/industrial-ai",
    images: OG_IMAGES,
  },
};

export default function IndustrialAiPage() {
  return (
    <IndustryDetailPage
      content={{
        eyebrow: "Industries · Industrial",
        title: "Industrial AI that refuses to invent answers",
        summary:
          "Manufacturing and procurement teams need retrieval with citations, latency budgets, and compliance, not another chatbot. We build systems around those constraints.",
        challenges: [
          "Technicians lose hours in OEM manuals during downtime events",
          "Procurement cycles drown in email, spreadsheets, and policy checks",
          "ESG and recycled-materials reporting lacks verifiable chain-of-custody",
          "Generic LLM demos hallucinate under plant or ERP edge cases",
        ],
        approach:
          "Start from the workflow and the failure mode. Add retrieval, gates, and human approval where risk is high. Ship measurable latency and auditability before expanding model ambition.",
        caseStudies: [
          {
            title: "MEND-X",
            href: "/projects/mend-x",
            note: "Edge-to-cloud industrial diagnostics & deterministic RAG",
          },
          {
            title: "ProcureAI",
            href: "/projects/procure-ai",
            note: "Multi-agent procurement with budget and approval guardrails",
          },
          {
            title: "Aperio",
            href: "/projects/aperio",
            note: "Recycled materials lifecycle & carbon traceability",
          },
        ],
        faqs: [
          {
            q: "What is industrial AI at Dimensity Labs?",
            a: "Retrieval systems for manufacturing and procurement teams that cite their sources, respect latency budgets and compliance needs, and decline to answer when evidence is weak.",
          },
          {
            q: "Which problems does it address?",
            a: "Technicians losing hours in OEM manuals during downtime, procurement cycles lost in email and spreadsheets, ESG reporting without verifiable chain-of-custody, and generic AI demos that hallucinate under plant or ERP edge cases.",
          },
          {
            q: "How do you approach an industrial AI project?",
            a: "We start from the workflow and the failure mode, add retrieval, gates and human approval where risk is high, and ship measurable latency and auditability before expanding model ambition.",
          },
          {
            q: "Which examples can I look at?",
            a: "MEND-X and Aperio are reference builds, made to show capability. ProcureAI is internal R&D. None of them is a client engagement.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Industrial AI",
          url: `${SITE_URL}/industries/industrial-ai`,
          description:
            "Industrial AI systems for manufacturing diagnostics, procurement, and materials traceability.",
          isPartOf: { "@type": "WebSite", url: SITE_URL, name: "Dimensity Labs" },
        },
      }}
    />
  );
}
