---
name: domain-migration-check
description: Tests that old dimensitylabs.dev URLs (apex and www) return exactly one permanent redirect (301/308) to the matching dimensitylabs.com URL, and that the www/apex host policy holds. Use after redirect or DNS changes and during the migration window.
---

# Domain migration check

Run: `node .claude/skills/domain-migration-check/check.mjs` (add paths as extra arguments; pass `[oldOrigin] [newOrigin]` first to override hosts).

Pass means, for every old path on `dimensitylabs.dev` and `www.dimensitylabs.dev`:
- status 301 or 308, no 302/307;
- `Location` is the same path on `https://dimensitylabs.com`;
- the target answers directly (no second redirect hop);
- retired paths (e.g. `/pricing`, hidden for now) go to the closest page, not the homepage.

Also check by hand or with `curl -I`: `http://` and `www.dimensitylabs.com` redirect once to `https://dimensitylabs.com`; canonicals, sitemap, `og:url` and internal links use the apex host; the old domain is verified in Search Console and a Change of Address is filed only by the owner. Keep the .dev redirects live for at least a year. Subdomain demos (`*.dimensitylabs.dev`) are separate hosts: list them and ask the owner what should happen to each.

If TLS fails locally, report "unknown", do not disable certificate checks without the owner's okay.
