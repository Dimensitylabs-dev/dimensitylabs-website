import { JsonLd } from '@/components/seo/json-ld'

export interface Faq {
  q: string
  a: string
}

/* Visible FAQ list plus FAQPage markup built from the same data, so the schema can never drift from the page. */
export function FaqSection({ faqs, heading = 'Common questions' }: { faqs: Faq[]; heading?: string }) {
  if (!faqs.length) return null
  return (
    <section className="mt-16 pt-16 border-t border-foreground/10" aria-labelledby="faq-title">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <h2 id="faq-title" className="text-2xl font-display mb-6">
        {heading}
      </h2>
      <dl className="space-y-6">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-medium mb-2">{f.q}</dt>
            <dd className="text-muted-foreground leading-relaxed">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
