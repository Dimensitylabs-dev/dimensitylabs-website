/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },
  async redirects() {
    return [
      // One official host: the apex. www redirects to it permanently (one hop, path kept).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.dimensitylabs.com' }],
        destination: 'https://dimensitylabs.com/:path*',
        permanent: true,
      },
      // Old .dev domain (apex and www). Pages that moved or are hidden go straight to their
      // closest .com page, so there is never a second hop.
      {
        source: '/pricing',
        has: [{ type: 'host', value: '(www\\.)?dimensitylabs\\.dev' }],
        destination: 'https://dimensitylabs.com/contact',
        permanent: true,
      },
      {
        source: '/work',
        has: [{ type: 'host', value: '(www\\.)?dimensitylabs\\.dev' }],
        destination: 'https://dimensitylabs.com/projects',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?dimensitylabs\\.dev' }],
        destination: 'https://dimensitylabs.com/:path*',
        permanent: true,
      },
      {
        source: '/work',
        destination: '/projects',
        permanent: true,
      },
      // Pricing is hidden for now. Remove this entry to bring the page back.
      {
        source: '/pricing',
        destination: '/contact',
        permanent: false,
      },
    ]
  },
  async headers() {
    return [
      // Keep vercel.app hostnames and preview deployments out of search results.
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      ...(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
        ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
        : []),
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
}

export default nextConfig
