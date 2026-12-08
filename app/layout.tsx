import React from "react"
import type { Metadata, Viewport } from 'next'
import { Manrope, Instrument_Serif } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { CookieConsent } from '@/components/cookie-consent'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { BootScript } from '@/components/site/boot-script'
import { Loader } from '@/components/site/loader'
import { Motion } from '@/components/site/motion'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import 'lenis/dist/lenis.css'
import { CommandMenu } from '@/components/site/command-menu'
import { Dock } from '@/components/site/dock'
import './globals.css'
import './typography.css'

/* Body: Manrope. Headings: Satoshi (Fontshare, free for commercial use).
   They keep the old variable names so every existing rule picks them up. */
const manrope = Manrope({
  subsets: ["latin"],
  variable: '--font-inter',
});

const satoshi = localFont({
  src: [
    { path: './fonts/satoshi-400.woff2', weight: '400' },
    { path: './fonts/satoshi-500.woff2', weight: '500' },
    { path: './fonts/satoshi-700.woff2', weight: '700' },
    { path: './fonts/satoshi-900.woff2', weight: '900' },
  ],
  variable: '--font-inter-tight',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif',
  preload: false,
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.dimensitylabs.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Dimensity Labs™ | Digital Product & AI Integration Studio',
    template: '%s | Dimensity Labs™',
  },
  description:
    'Digital Product & AI Integration Studio. Founders and engineers ship production web, mobile, and AI products with honest timelines and no agency layers. Founded 2025.',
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
    title: 'Dimensity Labs™ | Digital Product & AI Integration Studio',
    description:
      'Digital product studio building transformative web, mobile, and AI-powered solutions for enterprise clients and ambitious startups.',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@dimensitylabs',
    creator: '@dimensitylabs',
    title: 'Dimensity Labs™ | Digital Product & AI Integration Studio',
    description:
      'Digital agency building transformative web, mobile, and AI-powered solutions.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${satoshi.variable} ${instrumentSerif.variable} font-sans antialiased`}>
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
                    url: `${SITE_URL}/icon-512x512.png`,
                    width: 512,
                    height: 512,
                  },
                  image: `${SITE_URL}/opengraph-image`,
                  sameAs: [
                    'https://twitter.com/dimensitylabs',
                    'https://github.com/dimensitylabs',
                    'https://linkedin.com/company/dimensitylabs',
                    'https://www.instagram.com/dimensitylabs/',
                  ],
                  foundingDate: '2025',
                  description:
                    'Digital Product & AI Integration Studio. Founders and engineers ship production web, mobile, and AI products with honest timelines.',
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
        <BootScript />
        <Loader />
        <Motion />
          <SmoothScroll />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          themes={['light', 'dark']}
          storageKey="dimensity-appearance"
          disableTransitionOnChange
        >
          <SiteHeader />
          {children}
          <SiteFooter />
          <Dock />
          <CommandMenu />
        </ThemeProvider>
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  )
}
