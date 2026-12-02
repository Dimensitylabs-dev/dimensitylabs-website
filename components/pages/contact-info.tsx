'use client';

import { Mail, Phone, Clock } from 'lucide-react';

export function ContactInfo() {
  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <h3 className="text-2xl font-display">Get in touch</h3>

        <div className="space-y-5">
          <a
            href="mailto:business@dimensitylabs.dev"
            className="flex items-start gap-4 group"
          >
            <Mail className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-mono text-muted-foreground/70">Email</div>
              <div className="text-foreground group-hover:text-foreground/80 transition-colors">
                business@dimensitylabs.dev
              </div>
            </div>
          </a>

          <a
            href="tel:+919137117451"
            className="flex items-start gap-4 group"
          >
            <Phone className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-mono text-muted-foreground/70">Phone</div>
              <div className="text-foreground group-hover:text-foreground/80 transition-colors">
                +91 9137117451
              </div>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-mono text-muted-foreground/70">Hours (IST)</div>
              <div className="text-foreground text-sm">
                <div>Mon–Fri: 9am–7pm IST</div>
                <div>Sat–Sun: 10am–4pm IST</div>
                <div className="text-muted-foreground mt-1">India-based, remote-first</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-foreground/10 space-y-6">
        <h4 className="text-lg font-display">FAQ</h4>

        <div className="space-y-4">
          <div>
            <h5 className="font-medium text-foreground mb-2">
              What&apos;s your typical project timeline?
            </h5>
            <p className="text-sm text-muted-foreground">
              Custom product and AI work usually lands in a 2–6 month range after discovery.
              Smaller marketing or brochure sites can ship in days to a few weeks. We give a
              clear timeline before you commit.
            </p>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">
              Who is a good fit?
            </h5>
            <p className="text-sm text-muted-foreground">
              Founders and teams who want honest timelines, founder access, and production-ready
              web, mobile, or AI systems, not agency theater or endless discovery decks.
            </p>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">
              Who is this not for?
            </h5>
            <p className="text-sm text-muted-foreground">
              Pure staff augmentation volume, local marketing-only brochure work when you need a
              product studio, or buyers who want inflated promises and fake metrics. If we&apos;re
              not the right fit, we&apos;ll say so, and refer you when we can.
            </p>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">
              Can you help with post-launch support?
            </h5>
            <p className="text-sm text-muted-foreground">
              Yes. We offer ongoing support, maintenance, and enhancement plans when the product
              warrants it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
