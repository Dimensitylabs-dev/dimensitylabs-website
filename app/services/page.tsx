import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ServicesHero } from "@/components/pages/services-hero";
import { ServicesList } from "@/components/pages/services-list";
import { ServiceProcess } from "@/components/pages/service-process";
import { PageCtaBand } from "@/components/pages/page-cta-band";

export const metadata: Metadata = {
  title: "Services — Web, Mobile, AI & Design Solutions",
  description:
    "Full-spectrum digital product services: web & mobile development, AI integration & automation, UX design strategy, and digital transformation for enterprises and startups.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Web, Mobile, AI & Design Solutions | Dimensity Labs",
    description:
      "Full-spectrum digital product services: web development, mobile apps, AI integration, UX design, and digital transformation.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <ServicesHero />
      <ServicesList />
      <ServiceProcess />
      <PageCtaBand
        headline="Ready to scope a build?"
        description="Tell us the product, the constraint, and the timeline. We'll tell you if we're the right fit—and what a first sprint looks like."
        location="services"
      />
      <FooterSection />
    </>
  );
}
