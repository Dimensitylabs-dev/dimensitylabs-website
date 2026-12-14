import type { Metadata } from "next";
import { IndustryDetailPage } from "@/components/pages/industry-detail-page";
import { OG_IMAGES, SITE_URL } from '@/lib/site'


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
    images: OG_IMAGES,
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
        faqs: [
          {
            q: "What does Dimensity Labs build for hospitality businesses?",
            a: "Branded web products for cafés and venues: menus, galleries, booking inquiries, and local SEO structure.",
          },
          {
            q: "Why have your own website instead of relying on aggregators?",
            a: "Aggregator pages can bury your brand and margins. Your own site lets you own the visit, from ordering or reserving to a venue tour.",
          },
          {
            q: "How do you approach a hospitality project?",
            a: "We lead with the guest journey and the conversion event, ship fast, measure inquiries, and keep the stack simple enough for the business to operate.",
          },
          {
            q: "Can I see examples?",
            a: "Hugs and Mugs (an artisan café storefront) and Dhimahi Banquet Hall (a venue showcase with packages and an inquiry funnel) are listed on our projects page as live client projects.",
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
