#!/usr/bin/env node
// Checks that old .dev URLs return ONE permanent redirect (301/308) straight to the matching .com URL.
// Usage: node .claude/skills/domain-migration-check/check.mjs [oldOrigin] [newOrigin] [path ...]
// Defaults: https://dimensitylabs.dev -> https://dimensitylabs.com, paths from the list below.
const oldO = (process.argv[2] || 'https://dimensitylabs.dev').replace(/\/$/, '')
const newO = (process.argv[3] || 'https://dimensitylabs.com').replace(/\/$/, '')
const paths = process.argv.slice(4).length
  ? process.argv.slice(4)
  : ['/', '/about', '/services', '/services/web-development', '/services/ai-integration', '/industries/industrial-ai', '/industries/hospitality', '/projects', '/projects/mend-x', '/projects/hugs-and-mugs', '/careers', '/contact', '/privacy', '/terms', '/security', '/accessibility', '/pricing', '/work', '/robots.txt', '/sitemap.xml']
const hosts = [oldO, oldO.replace('://', '://www.')]
const bad = []
for (const h of hosts) for (const p of paths) {
  const url = h + p
  let r
  try { r = await fetch(url, { redirect: 'manual' }) } catch (e) { bad.push(`${url}: request failed (${e.cause?.code || e.message})`); continue }
  const loc = r.headers.get('location')
  if (![301, 308].includes(r.status)) { bad.push(`${url}: status ${r.status} (want 301/308)`); continue }
  const target = new URL(loc, url).href
  const want = newO + (p === '/' ? '/' : p)
  if (target !== want && target !== newO + p) bad.push(`${url}: redirects to ${target} (want ${want})`)
  const hop = await fetch(target, { redirect: 'manual' }).catch(() => null)
  if (hop && hop.status >= 300 && hop.status < 400) bad.push(`${url}: second hop ${hop.status} -> ${hop.headers.get('location')} (want a single redirect)`)
}
if (bad.length) { console.error('FAIL\n' + bad.map((b) => ' - ' + b).join('\n')); process.exit(1) }
console.log(`OK: ${hosts.length * paths.length} URLs redirect once, permanently, to ${newO}`)
