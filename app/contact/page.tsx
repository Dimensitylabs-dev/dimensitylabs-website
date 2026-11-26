import type { Metadata } from "next";
import { Suspense } from "react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ContactHero } from "@/components/pages/contact-hero";
import { ContactForm } from "@/components/pages/contact-form";
import { ContactInfo } from "@/components/pages/contact-info";

export const metadata: Metadata = {
  title: "Contact Us — Start a Project or Request a Call",
  description:
    "Start a project with Dimensity Labs. Share budget, timeline, and goals for an honest fit check on web, mobile, or AI work.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Dimensity Labs — Start a Project",
    description:
      "Share budget, timeline, and goals. We respond with an honest fit check—no sales theater.",
    url: "/contact",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What's your typical project timeline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Custom product and AI work usually lands in a 2–6 month range after discovery. Smaller marketing or brochure sites can ship in days to a few weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Who is a good fit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Founders and teams who want honest timelines, founder access, and production-ready web, mobile, or AI systems.",
      },
    },
    {
      "@type": "Question",
      name: "Who is this not for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pure staff augmentation volume, buyers who want inflated promises and fake metrics, or engagements that need a different kind of firm—we'll say so and refer when we can.",
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navigation />
      <ContactHero />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto px-6 lg:px-12 py-24 bg-background">
        <Suspense fallback={<div className="lg:col-span-2 min-h-[420px]" aria-hidden />}>
          <ContactForm />
        </Suspense>
        <ContactInfo />
      </div>
      <FooterSection />
    </>
  );
}
