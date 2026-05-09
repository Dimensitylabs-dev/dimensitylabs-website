import React from "react"
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CookieConsent } from '@/components/cookie-consent'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dimensitylabs.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dimensity Labs™ — Digital Product & AI Integration Studio',
    template: '%s | Dimensity Labs™',
  },
  description:
    'Premium digital agency building transformative web, mobile, and AI-powered solutions for enterprise clients and ambitious startups. Senior-only team, founded 2025.',
  keywords: [
    'digital agency',
    'AI integration',
    'web development',
    'mobile app development',
    'UX design',
    'digital transformation',
    'machine learning solutions',
    'product studio',
  ],
  authors: [{ name: 'Dimensity Labs', url: SITE_URL }],
  creator: 'Dimensity Labs',
  publisher: 'Dimensity Labs',
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Dimensity Labs',
    title: 'Dimensity Labs™ — Digital Product & AI Integration Studio',
    description:
      'Premium digital agency building transformative web, mobile, and AI-powered solutions for enterprise clients and ambitious startups.',
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Dimensity Labs — Digital Product & AI Integration Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@dimensitylabs',
    creator: '@dimensitylabs',
    title: 'Dimensity Labs™ — Digital Product & AI Integration Studio',
    description:
      'Premium digital agency building transformative web, mobile, and AI-powered solutions.',
    images: [`${SITE_URL}/opengraph-image`],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': `${SITE_URL}/#organization`,
                  name: 'Dimensity Labs',
                  url: SITE_URL,
                  logo: {
                    '@type': 'ImageObject',
                    url: `${SITE_URL}/icon.svg`,
                  },
                  sameAs: [
                    'https://twitter.com/dimensitylabs',
                    'https://github.com/dimensitylabs',
                    'https://linkedin.com/company/dimensitylabs',
                  ],
                  foundingDate: '2025',
                  description:
                    'Premium digital agency building transformative web, mobile, and AI-powered solutions.',
                },
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_URL}/#website`,
                  url: SITE_URL,
                  name: 'Dimensity Labs',
                  publisher: { '@id': `${SITE_URL}/#organization` },
                },
              ],
            }),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-foreground focus:text-background focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
