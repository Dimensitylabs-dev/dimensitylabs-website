"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, Clock, ShieldCheck, Layers } from "lucide-react";
import { PricingPackage, CurrencyCode, calculatePrice } from "./currency-constants";

interface PackageCardProps {
  pkg: PricingPackage;
  currency: CurrencyCode;
}

export function PackageCard({ pkg, currency }: PackageCardProps) {
  const isBusiness = pkg.isPopular;
  const isBasic = pkg.id === 'basic';
  const isProfessional = pkg.id === 'professional';

  const { formatted, currency: activeCurrency } = calculatePrice(pkg.basePriceINR, currency);

  return (
    <div
      className={`fx-card relative flex flex-col justify-between h-full rounded-2xl transition-all duration-500 ${
        isBusiness
          ? "bg-foreground/[0.03] border border-foreground/40 shadow-2xl z-10 lg:-translate-y-2 ring-1 ring-foreground/20"
          : isProfessional
          ? "bg-foreground/[0.015] border border-foreground/15 hover:border-foreground/35 shadow-lg hover:shadow-2xl"
          : "bg-background border border-foreground/10 hover:border-foreground/30 shadow-md hover:shadow-xl"
      }`}
    >
      {/* Floating MOST POPULAR Badge above Business Card */}
      {isBusiness && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-foreground text-background text-[11px] font-mono font-semibold uppercase tracking-widest shadow-md">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            MOST POPULAR
          </span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="p-8 sm:p-10 pb-6 flex-1 flex flex-col">
        {/* Top Label: Number & Category */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {pkg.number} / {pkg.name}
          </span>
          {isProfessional && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground border border-foreground/15 px-2.5 py-0.5 rounded-full">
              Bespoke
            </span>
          )}
          {isBasic && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground border border-foreground/15 px-2.5 py-0.5 rounded-full">
              Starter
            </span>
          )}
        </div>

        {/* Package Name */}
        <h3 className="text-3xl sm:text-4xl font-display text-foreground mb-3 tracking-tight">
          {pkg.name}
        </h3>

        {/* 1-2 line description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 min-h-[44px]">
          {pkg.tagline}
        </p>

        {/* Price Section */}
        <div className="pt-6 pb-7 border-y border-foreground/10 mb-8">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl sm:text-6xl font-mono font-light tracking-tight text-foreground">
              {formatted}
            </span>
            <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground">
              {currency !== 'INR' ? activeCurrency.code : 'one-time'}
            </span>
          </div>

          {/* Delivery & Support Meta */}
          <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mt-3">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-foreground/50" />
              {pkg.delivery}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-foreground/50" />
              {pkg.support}
            </span>
          </div>
        </div>

        {/* Deliverable Specifications */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-foreground/10 text-xs font-mono text-foreground mb-4">
            <Layers className="w-3.5 h-3.5 text-muted-foreground" />
            <span>{pkg.pages}</span>
          </div>

          <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
            Key Deliverables:
          </div>

          {/* Concise, high-value feature list */}
          <ul className="space-y-3">
            {pkg.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-foreground/85 leading-snug">
                <div
                  className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                    isBusiness
                      ? "bg-foreground text-background"
                      : "bg-foreground/10 text-foreground"
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card CTA Footer */}
      <div className="p-8 sm:p-10 pt-4 border-t border-foreground/10 mt-auto bg-foreground/[0.01] rounded-b-2xl">
        <Link
          href={`/contact?package=${pkg.id}&currency=${currency}`}
          className={`w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
            isBusiness
              ? "bg-foreground text-background hover:bg-foreground/90 shadow-md hover:scale-[1.01]"
              : "border border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
          }`}
        >
          <span>{pkg.cta}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <p className="text-[11px] text-center text-muted-foreground mt-3 font-mono">
          {pkg.support} included • Zero hidden fees
        </p>
      </div>
    </div>
  );
}
