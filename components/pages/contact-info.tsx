'use client';

import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export function ContactInfo() {
  return (
    <div className="space-y-12">
      {/* Quick contact info */}
      <div className="space-y-6">
        <h3 className="text-2xl font-display">Get in touch</h3>

        <div className="space-y-5">
          {/* Email */}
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

          {/* Phone */}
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

          {/* Address */}
          {/* <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-mono text-muted-foreground/70">Address</div>
              <div className="text-foreground">
                <div>123 Innovation Street</div>
                <div>San Francisco, CA 94105</div>
              </div>
            </div>
          </div> */}

          {/* Hours */}
          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <div className="text-sm font-mono text-muted-foreground/70">Hours</div>
              <div className="text-foreground text-sm">
                <div>Mon–Fri: 9am–7pm </div>
                <div>Sat–Sun: 10am-4pm </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional info */}
      <div className="pt-12 border-t border-foreground/10 space-y-6">
        <h4 className="text-lg font-display">FAQ</h4>

        <div className="space-y-4">
          <div>
            <h5 className="font-medium text-foreground mb-2">
              What&apos;s your typical project timeline?
            </h5>
            <p className="text-sm text-muted-foreground">
              Most projects take 2-6 months depending on scope and complexity. We&apos;ll give you a clear timeline during our discovery phase.
            </p>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">
              Do you work with startups?
            </h5>
            <p className="text-sm text-muted-foreground">
              Absolutely! We love working with early-stage companies and have flexible engagement models to fit your budget.
            </p>
          </div>

          <div>
            <h5 className="font-medium text-foreground mb-2">
              Can you help with post-launch support?
            </h5>
            <p className="text-sm text-muted-foreground">
              Yes, we offer ongoing support, maintenance, and enhancement plans for all projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
