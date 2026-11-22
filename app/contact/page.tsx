import type { Metadata } from "next";
import { Suspense } from "react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ContactHero } from "@/components/pages/contact-hero";
import { ContactForm } from "@/components/pages/contact-form";
import { ContactInfo } from "@/components/pages/contact-info";

export const metadata: Metadata = {
  title: "Contact Us — Start a Project or Book a Call",
  description:
    "Get in touch with Dimensity Labs. Whether you have a project in mind or want to explore a partnership, our team is ready to help bring your vision to life.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Dimensity Labs — Start a Project",
    description:
      "Get in touch with Dimensity Labs. Our team is ready to help bring your digital vision to life.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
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
