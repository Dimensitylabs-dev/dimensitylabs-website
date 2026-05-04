import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { AboutHero } from "@/components/pages/about-hero";
import { StorySection } from "@/components/pages/story-section";
import { ValuesSection } from "@/components/pages/values-section";
import { TeamSection } from "@/components/pages/team-section";

export const metadata: Metadata = {
  title: "About Us — Our Story, Team & Values",
  description:
    "Meet the senior-only team behind Dimensity Labs. Founded in 2025, we combine world-class design and engineering to build digital products for the AI era.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Dimensity Labs — Our Story, Team & Values",
    description:
      "Meet the senior-only team behind Dimensity Labs. Founded in 2025, we combine design and engineering to build digital products for the AI era.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <AboutHero />
      <StorySection />
      <ValuesSection />
      <TeamSection />
      <FooterSection />
    </>
  );
}
