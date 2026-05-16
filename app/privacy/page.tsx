import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { LegalPage } from "@/components/pages/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Dimensity Labs collects, uses, and protects your personal information. Our commitment to your data privacy.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "We collect information you provide directly to us, such as when you fill out our contact form, request a project consultation, subscribe to our newsletter, or communicate with us via email.",
      "This may include your name, email address, company name, phone number, project details, and any other information you choose to provide.",
      "We also automatically collect certain technical information when you visit our website, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits.",
      "Categories of personal information collected (per CCPA §1798.140): Identifiers (name, email, IP address), Internet or electronic network activity (browsing history, interactions with our site), Professional or employment-related information (company name, project details).",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "We use the information we collect to respond to your inquiries and project requests, provide and improve our services, send you updates about our services (with your consent), analyze website usage to improve user experience, and comply with legal obligations.",
      "We do not sell, trade, or rent your personal information to third parties. We have not sold personal information in the preceding 12 months. We may share information with trusted service providers who assist us in operating our website and conducting our business, provided they agree to keep this information confidential.",
    ],
  },
  {
    title: "3. Cookies and Tracking",
    content: [
      "Our website uses Vercel Analytics to collect anonymous usage data that helps us understand how visitors interact with our site. This data is aggregated and does not personally identify individual users.",
      "We may use essential cookies to ensure our website functions properly. We do not use third-party advertising cookies or trackers.",
      "You may manage your cookie preferences via the consent banner displayed on your first visit. You can also clear cookies at any time through your browser settings.",
    ],
  },
  {
    title: "4. Data Security",
    content: [
      "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption of data in transit via SSL/TLS and secure storage practices.",
      "While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.",
    ],
  },
  {
    title: "5. Data Retention",
    content: [
      "We retain your personal information only for as long as necessary to fulfill the purposes for which it was collected, including to satisfy legal, accounting, or reporting requirements.",
      "Contact form submissions and project inquiries are retained for up to 24 months unless you request earlier deletion.",
    ],
  },
  {
    title: "6. Your Rights",
    content: [
      "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information, object to or restrict processing, data portability, and withdraw consent where processing is based on consent.",
      "To exercise any of these rights, please contact us at business@dimensitylabs.dev. We will respond to your request within 30 days (or 45 days for CCPA requests, with the option to extend by an additional 45 days with notice).",
    ],
  },
  {
    title: "7. California Privacy Rights (CCPA/CPRA)",
    content: [
      "If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA).",
      "Right to Know: You have the right to request that we disclose what personal information we have collected about you in the preceding 12 months, the categories of sources, the business purpose for collecting it, and the categories of third parties with whom we share it.",
      "Right to Delete: You have the right to request deletion of personal information we have collected from you, subject to certain exceptions.",
      "Right to Opt-Out of Sale: We do not sell your personal information. If this changes, we will provide a 'Do Not Sell My Personal Information' link.",
      "Right to Non-Discrimination: We will not discriminate against you for exercising any of your CCPA rights. We will not deny you services, charge different prices, or provide a different quality of service.",
      "To submit a verifiable consumer request, please contact us at business@dimensitylabs.dev. You may also designate an authorized agent to make a request on your behalf.",
    ],
  },
  {
    title: "8. International Data Transfers (GDPR)",
    content: [
      "If you are located in the European Economic Area (EEA) or United Kingdom, your personal data may be transferred to and processed in countries outside the EEA. We ensure appropriate safeguards are in place for such transfers.",
      "Under GDPR, your legal basis for processing is either consent, contractual necessity, or our legitimate business interests. You have the right to lodge a complaint with your local supervisory authority.",
    ],
  },
  {
    title: "9. Third-Party Links",
    content: [
      "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the \"Last updated\" date. Your continued use of our website after changes constitutes acceptance of the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <LegalPage
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Your privacy matters to us. This policy explains how Dimensity Labs collects, uses, and safeguards your information."
        lastUpdated="May 2026"
        sections={sections}
      />
      <FooterSection />
    </>
  );
}
