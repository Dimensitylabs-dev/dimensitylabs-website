import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/pages/service-detail-page";
import { OG_IMAGES, SITE_URL } from '@/lib/site'


export const metadata: Metadata = {
  title: "Web Development: Production Web Apps & Platforms",
  description:
    "Custom web applications with Next.js and modern stacks. Pain-to-outcome delivery for product teams and founders who need production systems, not brochure sites.",
  alternates: { canonical: "/services/web-development" },
  openGraph: {
    title: "Web Development | Dimensity Labs",
    description:
      "Custom web applications with honest timelines. From marketing sites to full-stack product platforms.",
    url: "/services/web-development",
    images: OG_IMAGES,
  },
};

export default function WebDevelopmentPage() {
  return (
    <ServiceDetailPage
      content={{
        eyebrow: "Services · Web",
        title: "Web development that ships to production",
        summary:
          "We design and build web products you can run: marketing systems with real SEO, booking and ordering flows, and full-stack platforms with clean architecture.",
        pain: "Most agencies hand over a pretty shell that breaks under real traffic, SEO, or integrations. Or they disappear after launch and leave you with debt.",
        outcome:
          "A maintainable web product with clear ownership, measured performance, and a stack your team can extend, without agency layers between you and the builders.",
        deliverables: [
          "Product discovery & technical scope",
          "UI systems and responsive front ends",
          "Next.js / React full-stack platforms",
          "APIs, auth, and data models",
          "Performance, SEO, and analytics hooks",
          "Handoff docs and optional retainers",
        ],
        timeline:
          "Brochure / local business sites: days to a few weeks. Custom product platforms: typically 2–6 months after discovery, depending on scope.",
        caseStudies: [
          {
            title: "Hugs and Mugs",
            href: "/projects/hugs-and-mugs",
            note: "Live client · hospitality storefront & local SEO",
          },
          {
            title: "Dhimahi Banquet Hall",
            href: "/projects/dhimahi-banquet",
            note: "Live client · venue marketing & booking inquiries",
          },
          {
            title: "Chronos Workflow",
            href: "/projects/chronos-workflow",
            note: "Reference build · multi-module SaaS workspace",
          },
        ],
        faqs: [
          {
            q: "What does Dimensity Labs build on the web?",
            a: "Marketing sites with SEO structure, booking and ordering flows, and full-stack platforms on Next.js and React, including APIs, authentication and data models.",
          },
          {
            q: "How long does a web project take?",
            a: "Brochure and local business sites take days to a few weeks. Custom product platforms typically take 2–6 months after discovery, depending on scope.",
          },
          {
            q: "What do I receive at the end of a project?",
            a: "Product discovery and technical scope, UI systems and responsive front ends, the full-stack build, performance, SEO and analytics hooks, and handoff documentation. Optional retainers are available.",
          },
          {
            q: "Who will I work with?",
            a: "Founders and engineering leads work directly on projects, so you talk to the people building your product rather than a chain of account managers.",
          },
          {
            q: "Can I see examples?",
            a: "Hugs and Mugs and Dhimahi Banquet Hall are listed on our projects page as live client projects. Chronos Workflow is a reference build, made to show capability and not a client engagement.",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Web Development",
          provider: {
            "@type": "Organization",
            name: "Dimensity Labs",
            url: SITE_URL,
          },
          description:
            "Custom web applications and product platforms with honest timelines and founder-led delivery.",
          areaServed: "Worldwide",
          url: `${SITE_URL}/services/web-development`,
        },
      }}
    />
  );
}
