import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { AntiBsSection } from "@/components/landing/anti-bs-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";

import { IntegrationsSection } from "@/components/landing/integrations-section";
import { SecuritySection } from "@/components/landing/security-section";
import { DevelopersSection } from "@/components/landing/developers-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <AntiBsSection />
      <HowItWorksSection />
      <InfrastructureSection />
      <IntegrationsSection />
      <SecuritySection />
      <DevelopersSection />
      {/* Testimonials stay off until named permission exists */}
      <CtaSection />
      <FooterSection />
    </main>
  );
}
