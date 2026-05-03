'use client';

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { PortfolioHero } from "@/components/pages/portfolio-hero";
import { CaseStudies } from "@/components/pages/case-studies";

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
