# Dl-Port-new-repo

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app)

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_F0ZfN3XGtZgohCcKVWcBTcu437nU)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Environment variables

Create a `.env.local` file for local development (and set the same values in production):

```bash
# Public site URL (no trailing slash). Used for canonicals, sitemap, and robots.
NEXT_PUBLIC_SITE_URL=https://dimensitylabs.dev

# SMTP — required for the contact form to deliver mail
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
CONTACT_TO_EMAIL=

# Careers applications (optional overrides; falls back to CONTACT_TO_EMAIL)
CAREERS_EMAIL=
SMTP_SECURE=false
```

Notes:
- `/api/contact` requires SMTP and `CONTACT_TO_EMAIL`; without them submissions return 500.
- `/api/careers/apply` still accepts applications when SMTP is missing (logged server-side only) and emails when SMTP is configured.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/Surajphirke3/Dl-Port-new-repo-" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>
