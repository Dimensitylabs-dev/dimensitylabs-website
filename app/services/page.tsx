'use client';

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ServicesHero } from "@/components/pages/services-hero";
import { ServicesList } from "@/components/pages/services-list";
import { ServiceProcess } from "@/components/pages/service-process";

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <ServicesHero />
      <ServicesList />
      <ServiceProcess />
      <FooterSection />
    </>
  );
}
