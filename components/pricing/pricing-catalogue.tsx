"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Info } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { CurrencySelector } from "./currency-selector";
import { PackageCard } from "./package-card";
import { PACKAGES, CurrencyCode, PROCESS_STEPS, CURRENCIES } from "./currency-constants";

export function PricingCatalogue() {
  const [currency, setCurrency] = React.useState<CurrencyCode>("INR");
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const activeCurrency = CURRENCIES[currency] || CURRENCIES.INR;
  const isConverted = currency !== "INR";

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      {/* 1. Global Navigation Bar */}
      <Navigation />

      {/* 2. Hero Section */}
      <section className="pt-36 sm:pt-44 pb-12 sm:pb-16 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          {/* Subtle mono badge */}
          <div
            className={`inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-8 h-px bg-foreground/30" />
            Pricing
            <span className="w-8 h-px bg-foreground/30" />
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-[88px] font-display tracking-tight leading-[0.95] text-foreground transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Professional Websites.
            <br />
            <span className="text-muted-foreground">Simple Pricing.</span>
          </h1>

          {/* Subheading */}
          <p
            className={`text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-6 mb-10 transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            Choose the right foundation for your digital presence.
          </p>

          {/* Currency Selector (Prominently placed right below hero copy) */}
          <div
            className={`flex flex-col items-center justify-center gap-3 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <CurrencySelector value={currency} onChange={setCurrency} />

            {isConverted && (
              <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground mt-1">
                <Info className="w-3.5 h-3.5 text-muted-foreground" />
                <span>
                  Converted to <strong className="text-foreground">{activeCurrency.name} ({activeCurrency.code})</strong> via current exchange rates.
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Three Pricing Cards (Spacious 3-Column Layout) */}
      <section id="packages" className="py-12 pb-24 sm:pb-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8 items-stretch">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} currency={currency} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compact Section: "Need something custom?" */}
      <section className="py-16 sm:py-20 border-t border-foreground/10 bg-foreground/[0.015]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 sm:p-12 rounded-3xl border border-foreground/15 bg-background">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">
                <MessageSquare className="w-3.5 h-3.5" />
                Tailored Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-display text-foreground">
                Need something custom?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Every project is different. Tell us what you need and we&apos;ll create a tailored solution.
              </p>
            </div>

            <Link
              href="/contact?type=custom"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-medium text-sm hover:bg-foreground/90 transition-all shadow-md shrink-0 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Simple 4-Step Process Section */}
      <section id="process" className="py-24 sm:py-32 border-t border-foreground/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4">
              <span className="w-8 h-px bg-foreground/30" />
              Process
            </span>
            <h2 className="text-4xl sm:text-5xl font-display text-foreground leading-tight">
              01 Discover → 02 Design → 03 Develop → 04 Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="space-y-4 pt-6 border-t border-foreground/15 group hover:border-foreground/40 transition-colors"
              >
                <div className="font-mono text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors">
                  {step.number}
                </div>
                <h3 className="text-2xl font-display text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Global Panoramic Footer */}
      <FooterSection />
    </div>
  );
}
