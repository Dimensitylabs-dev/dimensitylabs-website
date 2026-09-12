export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED';

export interface CurrencyConfig {
  code: CurrencyCode;
  name: string;
  symbol: string;
  flag: string;
  rateFromINR: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: 'INR',
    name: 'Indian Rupee',
    symbol: '₹',
    flag: '🇮🇳',
    rateFromINR: 1,
  },
  USD: {
    code: 'USD',
    name: 'US Dollar',
    symbol: '$',
    flag: '🇺🇸',
    // Dynamic rate calibrated to match market rates (~$59, ~$109, ~$149 for the 3 packages)
    rateFromINR: 0.01685,
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    flag: '🇪🇺',
    rateFromINR: 0.0155,
  },
  GBP: {
    code: 'GBP',
    name: 'British Pound',
    symbol: '£',
    flag: '🇬🇧',
    rateFromINR: 0.0133,
  },
  AED: {
    code: 'AED',
    name: 'UAE Dirham',
    symbol: 'AED ',
    flag: '🇦🇪',
    rateFromINR: 0.0618,
  },
};

export interface PricingPackage {
  id: string;
  number: string;
  name: string;
  tagline: string;
  basePriceINR: number;
  isPopular: boolean;
  pages: string;
  support: string;
  delivery: string;
  features: string[];
  cta: string;
}

export const PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    number: '01',
    name: 'Basic',
    tagline: 'Essential high-performance web presence for startups and businesses launching fast.',
    basePriceINR: 3499,
    isPopular: false,
    pages: '4–5 Custom Pages',
    support: '7 Days Support',
    delivery: '3–5 Days Delivery',
    features: [
      '4–5 Custom Pages',
      'Responsive Mobile-First Design',
      'Modern UI Design',
      'Contact / Enquiry Form',
      'WhatsApp Integration',
      'Social Media Integration',
      'Basic SEO',
      'Deployment & Setup',
      '7 Days Post-Launch Support',
    ],
    cta: 'Start with Basic',
  },
  {
    id: 'business',
    number: '02',
    name: 'Business',
    tagline: 'Complete digital foundation engineered for customer acquisition and organic search.',
    basePriceINR: 8999,
    isPopular: true,
    pages: '7–10 Custom Pages',
    support: '30 Days Support',
    delivery: '7–10 Days Delivery',
    features: [
      '7–10 Custom Pages',
      'Everything in Basic',
      'Advanced UI/UX Design',
      'Gallery & Testimonials Showcase',
      'Blog / News Section',
      'Multi-step Enquiry System',
      'Google Analytics 4 Tracking',
      'Advanced SEO Optimization',
      'Performance Optimization',
      '30 Days Dedicated Support',
    ],
    cta: 'Choose Business',
  },
  {
    id: 'professional',
    number: '03',
    name: 'Professional',
    tagline: 'Full-featured web platform with online payments, bookings, and custom administrative control.',
    basePriceINR: 12999,
    isPopular: false,
    pages: '10–15+ Custom Pages',
    support: '45 Days Support',
    delivery: '10–14 Days Delivery',
    features: [
      '10–15+ Custom Pages',
      'Everything in Business',
      'Payment Gateway Integration',
      'Booking / Appointment System',
      'Custom Admin Dashboard',
      'Advanced Programmatic SEO',
      'Custom Motion & Animations',
      'Third-Party API Integrations',
      'Performance & Security Tuning',
      '45 Days Priority Support',
    ],
    cta: 'Build with Professional',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We analyze your brand, business goals, target audience, and functional scope.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'We craft high-fidelity responsive UI/UX prototypes tailored to your brand identity.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'We build with clean Next.js and modern React, optimized for sub-second speeds.',
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Quality testing, domain mapping, SEO setup, and smooth production deployment.',
  },
];

/**
 * Dynamic calculation helper converting INR base price to target currency
 */
export function calculatePrice(basePriceINR: number, currencyCode: CurrencyCode): { formatted: string; raw: number; currency: CurrencyConfig } {
  const cfg = CURRENCIES[currencyCode] || CURRENCIES.INR;

  if (currencyCode === 'INR') {
    return {
      formatted: `₹${basePriceINR.toLocaleString('en-IN')}`,
      raw: basePriceINR,
      currency: cfg,
    };
  }

  const converted = Math.round(basePriceINR * cfg.rateFromINR);
  const formatted = `${cfg.symbol}${converted.toLocaleString()}`;

  return {
    formatted,
    raw: converted,
    currency: cfg,
  };
}
