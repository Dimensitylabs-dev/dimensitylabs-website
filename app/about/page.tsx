'use client';

import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { AboutHero } from "@/components/pages/about-hero";
import { StorySection } from "@/components/pages/story-section";
import { ValuesSection } from "@/components/pages/values-section";
import { TeamSection } from "@/components/pages/team-section";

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
