import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { LegalPage } from "@/components/pages/legal-page";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Dimensity Labs is committed to ensuring digital accessibility for people with disabilities. Learn about our accessibility efforts and standards.",
  alternates: { canonical: "/accessibility" },
};

const sections = [
  {
    title: "1. Our Commitment",
    content: [
      "Dimensity Labs is committed to ensuring that our website is accessible to people with disabilities. We strive to meet or exceed the requirements of the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.",
      "We believe that all users, regardless of ability, should have equal access to our website and services. Accessibility is an ongoing effort, and we continuously work to improve the user experience for everyone.",
    ],
  },
  {
    title: "2. Accessibility Standards",
    content: [
      "We aim to conform to WCAG 2.1 Level AA standards, which address the most common barriers for users with disabilities. This includes considerations for users who are blind or have low vision, deaf or hard of hearing, have motor disabilities, have cognitive or learning disabilities.",
      "Our website is built using semantic HTML, ARIA landmarks, and modern web standards to support assistive technologies such as screen readers, magnifiers, and alternative input devices.",
    ],
  },
  {
    title: "3. Measures We Take",
    content: [
      "We include accessibility as part of our development process and design reviews. Our efforts include providing text alternatives for non-text content, ensuring sufficient color contrast throughout the site, making all functionality available via keyboard navigation, providing clear and consistent navigation, and using responsive design that works across devices and screen sizes.",
      "We regularly test our website using automated accessibility tools and manual testing with assistive technologies.",
    ],
  },
  {
    title: "4. Known Limitations",
    content: [
      "While we strive for full accessibility, some areas of our website may not yet be fully optimized. We are actively working to identify and resolve any barriers.",
      "Some third-party content or integrations embedded on our site may not fully meet accessibility standards. We work with our partners to improve compliance wherever possible.",
    ],
  },
  {
    title: "5. Feedback & Contact",
    content: [
      "We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers or have suggestions for improvement, please contact us at business@dimensitylabs.dev.",
      "We take all feedback seriously and will respond within 5 business days. We will work with you to find a suitable solution and ensure access to the information or services you need.",
    ],
  },
  {
    title: "6. Enforcement & Compliance",
    content: [
      "This statement was last reviewed and updated in May 2026. We review and update our accessibility practices regularly to maintain and improve compliance.",
      "If you are not satisfied with our response to your accessibility concern, you may file a complaint with the U.S. Department of Justice, Civil Rights Division, or your local accessibility enforcement body.",
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <Navigation />
      <LegalPage
        eyebrow="Legal"
        title="Accessibility Statement"
        subtitle="We are committed to making our website accessible to all users, regardless of ability or technology."
        lastUpdated="May 2026"
        sections={sections}
      />
      <FooterSection />
    </>
  );
}
