import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { AboutHero } from "@/components/pages/about-hero";
import { StorySection } from "@/components/pages/story-section";
import { ValuesSection } from "@/components/pages/values-section";
import TeamShowcase from "@/components/team-showcase";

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
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 className="text-5xl md:text-6xl font-display leading-tight">Meet the team</h2>
            <p className="text-xl text-muted-foreground mt-6 max-w-2xl">
              No juniors. No middle-layers. Everyone who works on your project is someone whose work you&apos;d recognize.
            </p>
          </div>
          <TeamShowcase />
        </div>
      </section>
      <FooterSection />
    </>
  );
}
