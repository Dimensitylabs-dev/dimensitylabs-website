import type { Metadata } from "next";
import { IndustryDetailPage } from "@/components/pages/industry-detail-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.dimensitylabs.com";

export const metadata: Metadata = {
  title: "Hospitality Digital Products: Cafés, Venues & Local Brands",
  description:
    "Web products for cafés, banquet halls, and hospitality brands: ordering, booking inquiries, galleries, and local SEO that converts.",
  alternates: { canonical: "/industries/hospitality" },
  openGraph: {
    title: "Hospitality | Dimensity Labs",
    description:
      "Digital storefronts and booking engines for hospitality businesses that need to convert local search into guests.",
    url: "/industries/hospitality",
  },
};

export default function HospitalityPage() {
  return (
    <IndustryDetailPage
      content={{
        eyebrow: "Industries · Hospitality",
        title: "Hospitality sites that convert local demand",
        summary:
          "Cafés and venues lose guests to aggregators and phone tag. We build branded web products that own the visit: menus, galleries, booking inquiries, and local SEO.",
        challenges: [
          "Generic aggregator pages that bury your brand and margins",
          "Weak local SEO and unstructured business data",
          "Booking and inquiry flows that stall in WhatsApp chaos",
          "Design that doesn't match the in-person experience",
        ],
        approach:
          "Lead with the guest journey and the conversion event: order, reserve, or tour. Ship fast, measure inquiries, and keep the stack simple enough for the business to operate.",
        caseStudies: [
          {
            title: "Hugs and Mugs",
            href: "/projects/hugs-and-mugs",
            note: "Artisan café storefront with local SEO structure",
          },
          {
            title: "Dhimahi Banquet Hall",
            href: "/projects/dhimahi-banquet",
            note: "Venue showcase, packages, and inquiry funnel",
          },
        ],
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Hospitality Digital Products",
          url: `${SITE_URL}/industries/hospitality`,
          description:
            "Web products for cafés, venues, and hospitality brands: ordering, booking, and local SEO.",
          isPartOf: { "@type": "WebSite", url: SITE_URL, name: "Dimensity Labs" },
        },
      }}
    />
  );
}
