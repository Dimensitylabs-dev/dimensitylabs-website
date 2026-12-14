import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ContactForm } from '@/components/contact/contact-form'
import { CopyButton } from '@/components/contact/copy-button'
import { Words } from '@/components/home/split-text'
import { OG_IMAGES, breadcrumbJsonLd } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'

export const metadata: Metadata = {
  title: 'Contact Us: Start a Project or Request a Call',
  description:
    'Start a project with Dimensity Labs. Share budget, timeline, and goals for an honest fit check on web, mobile, or AI work.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Dimensity Labs: Start a Project',
    description: 'Share budget, timeline, and goals. We respond with an honest fit check, no sales theater.',
    url: '/contact',
    images: OG_IMAGES,
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What's your typical project timeline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Custom product and AI work usually lands in a 2–6 month range after discovery. Smaller marketing or brochure sites can ship in days to a few weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Who is a good fit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Founders and teams who want honest timelines, founder access, and production-ready web, mobile, or AI systems.",
      },
    },
    {
      "@type": "Question",
      name: "Who is this not for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pure staff augmentation volume, buyers who want inflated promises and fake metrics, or engagements that need a different kind of firm. We'll say so and refer when we can.",
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <main id="main-content" className="dl pg-contact">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contact', path: '/contact' }])} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="wrap contact">
        <section aria-labelledby="page-title">
          <p className="kicker mono">Contact</p>
          <h1 id="page-title" data-split>
            <Words text="Ready to ship" />{' '}
            <span className="light">
              <Words text="something real?" start={3} />
            </span>
          </h1>
          <p className="contact-lead" data-reveal>
            Tell us the product, the constraint, and the deadline. We&apos;ll give you an honest fit check, and a clear
            next step if we&apos;re the right studio.
          </p>

          <ul className="details" data-reveal>
            <li className="detail">
              <span className="label mono">Email</span>
              <a href="mailto:contact@dimensitylabs.com">contact@dimensitylabs.com</a>
              <CopyButton text="contact@dimensitylabs.com" label="Copy email address" />
            </li>
            <li className="detail">
              <span className="label mono">Phone</span>
              <a href="tel:+919137117451">+91 9137117451</a>
              <CopyButton text="+91 9137117451" label="Copy phone number" />
            </li>
            <li className="detail">
              <span className="label mono">Hours</span>
              <span className="hours">Mon–Fri 9am–7pm IST · Sat–Sun 10am–4pm IST</span>
            </li>
            <li className="detail">
              <span className="label mono">Studio</span>
              <span className="hours">India-based, remote-first. Mumbai.</span>
            </li>
          </ul>
        </section>

        <section className="form-card" aria-label="Project enquiry form" data-reveal>
          <Suspense fallback={<div style={{ minHeight: 420 }} aria-hidden />}>
            <ContactForm />
          </Suspense>
        </section>
      </div>
    </main>
  )
}
