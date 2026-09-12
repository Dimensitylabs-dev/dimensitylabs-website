import type { Metadata } from "next";
import { PricingCatalogue } from "@/components/pricing/pricing-catalogue";

export const metadata: Metadata = {
  title: "Website Development Packages & Pricing — DimensityLabs",
  description:
    "Explore transparent, high-value website development packages by DimensityLabs. From ₹3,500 ($59) to enterprise platforms. Fast turnaround, modern UI/UX, and zero hidden charges.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Website Development Packages & Pricing — DimensityLabs",
    description:
      "Professional website packages for startups and growing brands. 5 transparent packages with multi-currency support.",
    url: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <main id="main-content" className="relative min-h-screen bg-background">
      <PricingCatalogue />
    </main>
  );
}
