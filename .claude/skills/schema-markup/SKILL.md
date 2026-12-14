---
name: schema-markup
description: Write valid schema.org JSON-LD for Dimensity Labs pages (Organization, WebSite, Service, BreadcrumbList, Article, FAQPage). Use when adding or changing structured data.
---

# Schema markup

Check Google's current structured-data documentation before using a type; some rich results are restricted (e.g. FAQ rich results are limited to certain sites), but valid markup that matches visible content is still fine.

Rules
- Only mark up what is visible on the same page. FAQPage only if the questions and answers are rendered.
- One site-wide `@graph` in the root layout: `Organization` (`@id` `https://dimensitylabs.com/#organization`: name "Dimensity Labs", url, logo, slogan "Built with Integrity", sameAs, contact details already published on the site) and `WebSite` (`@id` `.../#website`, publisher references the Organization).
- `sameAs` only: `https://www.linkedin.com/company/dimensitylabs`, `https://x.com/dimensitylabs`, `https://github.com/dimensitylabs`. Add others only if the owner confirms they exist.
- `Service` on service pages: name, description, provider `{ "@id": organization }`, areaServed only if true. No `aggregateRating`, `review` or `offers` with invented prices.
- `BreadcrumbList` on every non-home page, matching the visible trail and canonical URLs.
- `Article` on blog posts: headline, datePublished, dateModified (real), author as a named `Person` from the About page, image, publisher.
- Reference builds are `CreativeWork`, described as reference builds or demos, never as client work.
- Use one helper that builds the objects from the same data as the page, so markup cannot drift from content. Escape `<` in the serialised JSON.

Validate: `JSON.parse` every block (the seo-audit script does), then run the Rich Results Test and Schema Markup Validator by hand.
