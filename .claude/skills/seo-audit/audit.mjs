#!/usr/bin/env node
// Crawls a site's sitemap and fails (exit 1) on SEO problems.
// Usage: node .claude/skills/seo-audit/audit.mjs [baseUrl]   (default http://localhost:3100)
// The sitemap may list production URLs; paths are re-based onto baseUrl so a local build can be audited.
const base = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')
const problems = []
const warn = (p, msg) => problems.push(`${p}: ${msg}`)
const get = (h, re) => (h.match(re) || [])[1] ?? null
const dec = (s) => s && s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')

async function fetchText(url, opts) {
  const r = await fetch(url, { redirect: 'manual', ...opts })
  return { r, text: r.status < 300 || r.status >= 400 ? await r.text() : '' }
}

const robots = await fetchText(`${base}/robots.txt`)
if (robots.r.status !== 200) warn('/robots.txt', `status ${robots.r.status}`)
if (/^\s*Disallow:\s*\/_next\/?\s*$/im.test(robots.text)) warn('/robots.txt', 'blocks /_next/ (crawlers need CSS/JS/images)')
if (!/^Sitemap:/im.test(robots.text)) warn('/robots.txt', 'no Sitemap line')

const sm = await fetchText(`${base}/sitemap.xml`)
if (sm.r.status !== 200) { warn('/sitemap.xml', `status ${sm.r.status}`); finish() }
const entries = [...sm.text.matchAll(/<url>(.*?)<\/url>/gs)].map((m) => ({
  loc: get(m[1], /<loc>([^<]+)<\/loc>/),
  lastmod: get(m[1], /<lastmod>([^<]+)<\/lastmod>/),
}))
if (!entries.length) warn('/sitemap.xml', 'no URLs')
const lastmods = new Set(entries.map((e) => e.lastmod))
if (entries.length > 3 && lastmods.size === 1) warn('/sitemap.xml', `every URL shares one lastmod (${[...lastmods][0]})`)
const hosts = new Set(entries.map((e) => new URL(e.loc).host))
if (hosts.size > 1) warn('/sitemap.xml', `mixed hosts: ${[...hosts].join(', ')}`)
const siteHost = [...hosts][0]
const titles = new Map(), descs = new Map()

for (const e of entries) {
  const path = new URL(e.loc).pathname
  const { r, text: h } = await fetchText(base + path)
  if (r.status !== 200) { warn(path, `status ${r.status}`); continue }
  if (!e.lastmod) warn(path, 'no lastmod in sitemap')
  const title = dec(get(h, /<title>([^<]*)<\/title>/))
  const desc = dec(get(h, /<meta name="description" content="([^"]*)"/))
  const canon = get(h, /<link rel="canonical" href="([^"]*)"/)
  const ogImg = get(h, /<meta property="og:image" content="([^"]*)"/)
  const ogUrl = get(h, /<meta property="og:url" content="([^"]*)"/)
  const robotsMeta = get(h, /<meta name="robots" content="([^"]*)"/)
  const h1s = (h.match(/<h1[\s>]/g) || []).length
  if (!title) warn(path, 'missing title')
  if (!desc) warn(path, 'missing meta description')
  else if (desc.length < 70 || desc.length > 200) warn(path, `description length ${desc.length}`)
  if (title) titles.set(title, [...(titles.get(title) || []), path])
  if (desc) descs.set(desc, [...(descs.get(desc) || []), path])
  if (!canon) warn(path, 'missing canonical')
  else if (canon !== e.loc) warn(path, `canonical ${canon} != sitemap URL ${e.loc}`)
  if (ogUrl && ogUrl !== e.loc) warn(path, `og:url ${ogUrl} != ${e.loc}`)
  if (!ogImg) warn(path, 'missing og:image')
  if (robotsMeta && /noindex/i.test(robotsMeta)) warn(path, 'noindex but listed in sitemap')
  if (h1s !== 1) warn(path, `${h1s} H1 tags (need exactly 1)`)
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]) } catch (err) { warn(path, `invalid JSON-LD: ${err.message}`) }
  }
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) warn(path, 'img without alt attribute')
  for (const m of h.matchAll(/href="(https?:\/\/[^"]+)"/g)) {
    const u = m[1]
    if (/dimensitylabs\.dev|vercel\.app|localhost/.test(u) && !/^https:\/\/[a-z0-9-]+\.(dimensitylabs\.dev|vercel\.app)\/?$/.test(u)) warn(path, `old/dev host link ${u}`)
    if (new RegExp(`^https?://(www\\.)?${siteHost.replace(/^www\./, '').replace(/\./g, '\\.')}`).test(u) && new URL(u).host !== siteHost) warn(path, `internal link on other host ${u}`)
  }
  if (/blog\.dimensitylabs\.dev/.test(h)) warn(path, 'links to blog.dimensitylabs.dev')
}
for (const [t, p] of titles) if (p.length > 1) warn(p.join(', '), `duplicate title "${t}"`)
for (const [d, p] of descs) if (p.length > 1) warn(p.join(', '), 'duplicate meta description')

const nf = await fetchText(`${base}/__seo-audit-missing-page`)
if (nf.r.status !== 404) warn('404 handling', `unknown URL returned ${nf.r.status}`)
finish()

function finish() {
  if (problems.length) {
    console.error(`FAIL: ${problems.length} problem(s)\n` + problems.map((p) => ' - ' + p).join('\n'))
    process.exit(1)
  }
  console.log(`OK: ${entries.length} sitemap URLs passed`)
  process.exit(0)
}
