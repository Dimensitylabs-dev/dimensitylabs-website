'use client';

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ContactHero } from "@/components/pages/contact-hero";
import { ContactForm } from "@/components/pages/contact-form";
import { ContactInfo } from "@/components/pages/contact-info";

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <ContactHero />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto px-6 lg:px-12 py-24 bg-background">
        <ContactForm />
        <ContactInfo />
      </div>
      <FooterSection />
    </>
  );
}
