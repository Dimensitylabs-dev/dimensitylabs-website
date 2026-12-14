import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/pages/service-detail-page";
import { OG_IMAGES, SITE_URL } from '@/lib/site'


export const metadata: Metadata = {
  title: "AI Integration: Production RAG, Agents & Guardrails",
  description:
    "Ship AI into real workflows: deterministic RAG, procurement agents, and traceability systems with evaluation, refusal behavior, and source citations, not demo theater.",
  alternates: { canonical: "/services/ai-integration" },
  openGraph: {
    title: "AI Integration | Dimensity Labs",
    description:
      "Production AI with guardrails: RAG pipelines, multi-agent systems, and ops tools built for industrial and enterprise workflows.",
    url: "/services/ai-integration",
    images: OG_IMAGES,
  },
};

export default function AiIntegrationPage() {
  return (
    <ServiceDetailPage
      content={{
        eyebrow: "Services · AI",
        title: "AI integration with deterministic guardrails",
        summary:
          "We embed LLMs and retrieval into products that must be trustworthy: industrial diagnostics, procurement automation, and compliance-grade traceability, with evals and refusal when evidence is weak.",
        pain: "Most “AI features” are chat demos that hallucinate, lack citations, and fail under ops constraints. Buyers need systems that refuse bad answers and leave an audit trail.",
        outcome:
          "Production AI that cites sources, gates low-confidence answers, and fits your workflow (edge latency, ERP approvals, or ESG reporting) without pretending magic.",
        deliverables: [
          "Use-case scoping & risk framing",
          "RAG pipelines with similarity gates",
          "Multi-agent orchestration where it earns its keep",
          "Eval harnesses and traceability",
          "Human-in-the-loop dashboards",
          "Deployment, monitoring, and iteration plans",
        ],
        timeline:
          "Focused pilots and sprints: weeks. Full production systems with ops integration: typically 2–6 months after discovery.",
        caseStudies: [
          {
            title: "MEND-X",
            href: "/projects/mend-x",
            note: "Reference build · industrial RAG with deterministic safety gate",
          },
          {
            title: "ProcureAI",
            href: "/projects/procure-ai",
            note: "Internal R&D · multi-agent procurement OS",
          },
          {
            title: "Aperio",
            href: "/projects/aperio",
            note: "Reference build · recycled-materials traceability",
          },
        ],
        faqs: [
          {
            q: "What does AI integration mean at Dimensity Labs?",
            a: "We embed language models and retrieval into products that must be trustworthy, with source citations, evaluation, and refusal when the evidence is weak.",
          },
          {
            q: "What is a similarity gate?",
            a: "A similarity gate checks how closely the retrieved source text matches a question and refuses to answer below a set threshold. In MEND-X, our reference build, the threshold is a cosine similarity of 0.75.",
          },
          {
            q: "Do you have AI projects in production for clients?",
            a: "The AI examples on this site are MEND-X and Aperio (reference builds, made to show capability) and ProcureAI (internal R&D). None of them is presented as a client engagement.",
          },
          {
            q: "How long does an AI project take?",
            a: "Focused pilots and sprints take weeks. Full production systems with operations integration typically take 2–6 months after discovery.",
          },
          {
            q: "What do you deliver?",
            a: "Use-case scoping and risk framing, retrieval pipelines with similarity gates, multi-agent orchestration where it earns its keep, evaluation harnesses and traceability, human-in-the-loop dashboards, and deployment and monitoring plans.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "AI Integration",
          provider: {
            "@type": "Organization",
            name: "Dimensity Labs",
            url: SITE_URL,
          },
          description:
            "Production AI integration with RAG guardrails, agents, and evaluation for industrial and enterprise workflows.",
          areaServed: "Worldwide",
          url: `${SITE_URL}/services/ai-integration`,
        },
      }}
    />
  );
}
