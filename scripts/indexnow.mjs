#!/usr/bin/env node
// IndexNow (Bing, Yandex and others): tells search engines which URLs changed.
// Default is a DRY RUN that only prints what would be sent. Submitting is outward-facing,
// so it needs the explicit --submit flag, and should be run only after a production deploy.
//   node scripts/indexnow.mjs                    dry run, all URLs from the live sitemap
//   node scripts/indexnow.mjs --submit           send all sitemap URLs
//   node scripts/indexnow.mjs --submit /about    send only these paths
// The key file public/1c40b515c4d4ac8c7d068f1201c6b4e4.txt must be live at https://dimensitylabs.com/1c40b515c4d4ac8c7d068f1201c6b4e4.txt before submitting.
const HOST = 'dimensitylabs.com'
const KEY = '1c40b515c4d4ac8c7d068f1201c6b4e4'
const args = process.argv.slice(2)
const submit = args.includes('--submit')
let paths = args.filter((a) => a.startsWith('/'))
let urls
if (paths.length) urls = paths.map((p) => `https://${HOST}${p}`)
else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}
const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }
console.log(`${urls.length} URL(s)`, submit ? '' : '(dry run; add --submit to send)')
if (!submit) { console.log(JSON.stringify(body, null, 2)); process.exit(0) }
const r = await fetch('https://api.indexnow.org/IndexNow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) })
console.log('IndexNow response:', r.status, await r.text())
