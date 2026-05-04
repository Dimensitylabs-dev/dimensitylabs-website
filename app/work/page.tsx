import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PortfolioHero } from "@/components/pages/portfolio-hero";
import { CaseStudies } from "@/components/pages/case-studies";

export const metadata: Metadata = {
  title: "Our Work — Case Studies & Portfolio",
  description:
    "Explore transformative digital products built by Dimensity Labs. Case studies spanning web apps, mobile platforms, AI integrations, and enterprise solutions.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Our Work — Case Studies & Portfolio | Dimensity Labs",
    description:
      "Explore transformative digital products built by Dimensity Labs. Case studies spanning web, mobile, AI, and enterprise.",
    url: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <PortfolioHero />
      <CaseStudies />
      <FooterSection />
    </>
  );
}
