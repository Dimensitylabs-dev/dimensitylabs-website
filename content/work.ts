export type Tier = 'live' | 'reference' | 'rd'

export interface WorkItem {
  id: string
  tier: Tier
  featured?: boolean
  tierLabel: string
  art: [number, number, number, number]
  meta: string
  title: string
  sub: string
  desc: string
  chips: string[]
  services: string
  label: string
  image?: string
  url?: string
}

export const WORK: WorkItem[] = [
  {
    "id": "mend-x",
    "tier": "reference",
    "featured": true,
    "tierLabel": "Reference build",
    "art": [
      28,
      36,
      74,
      70
    ],
    "meta": "Industrial AI & RAG · 2026",
    "title": "MEND-X",
    "sub": "Industrial Intelligence Platform",
    "desc": "Edge-to-cloud industrial diagnostics and a deterministic RAG platform with fault triage, lockout/tagout protocols and OEM manual citations.",
    "chips": [
      "FastAPI",
      "Python",
      "RAG",
      "PostgreSQL"
    ],
    "services": "AI Integration & Automation, Web & Mobile Development",
    "label": "Reference build. Built to demonstrate capability. Not a client engagement.",
    "url": "https://mend-x.dimensitylabs.dev/",
    "image": "/images/projects/mend-x.jpg"
  },
  {
    "id": "hugs-and-mugs",
    "tier": "live",
    "featured": false,
    "tierLabel": "Live client",
    "art": [
      70,
      30,
      30,
      72
    ],
    "meta": "Hospitality web app · 2025",
    "title": "Hugs & Mugs Café",
    "sub": "Artisan café website and ordering",
    "desc": "A marketing website and digital ordering system for an artisan café, with visual menus and local search optimisation.",
    "chips": [
      "React",
      "Vite",
      "Tailwind CSS"
    ],
    "services": "Web & Mobile Development, Design & UX Strategy",
    "label": "Live client. Built and shipped for a client.",
    "url": "https://cafe-demo.dimensitylabs.dev/",
    "image": "/images/projects/hugs-and-mugs.jpg"
  },
  {
    "id": "dhimahi",
    "tier": "live",
    "featured": false,
    "tierLabel": "Live client",
    "art": [
      32,
      66,
      70,
      32
    ],
    "meta": "Hospitality web app · 2025",
    "title": "Dhimahi Banquet Hall",
    "sub": "Venue booking and enquiries",
    "desc": "A booking and event enquiry platform for a banquet venue in Virar West, Mumbai.",
    "chips": [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion"
    ],
    "services": "Web & Mobile Development, Design & UX Strategy",
    "label": "Live client. Built and shipped for a client.",
    "image": "/images/projects/dhimahi.jpg",
    "url": "https://dhimahi-banquet-demo.vercel.app/"
  },
  {
    "id": "up-n-roll",
    "tier": "live",
    "featured": false,
    "tierLabel": "Live client",
    "art": [
      30,
      32,
      72,
      66
    ],
    "meta": "Sports platform · 2026",
    "title": "Up 'n Roll",
    "sub": "Grappling tournament platform",
    "desc": "A tournament platform for a no-gi grappling series: athlete registration with division and weight-class selection, live brackets, rankings and event listings, with payment confirmation handled by event admins.",
    "chips": [
      "Event registration",
      "Live brackets",
      "Rankings",
      "Payments"
    ],
    "services": "Web & Mobile Development, Design & UX Strategy",
    "label": "Live client. Built and shipped for a client. Live at upnroll.in.",
    "url": "https://upnroll.in/",
    "image": "/images/projects/up-n-roll.jpg"
  },
  {
    "id": "chronos",
    "tier": "reference",
    "featured": false,
    "tierLabel": "Reference build",
    "art": [
      60,
      40,
      25,
      62
    ],
    "meta": "SaaS productivity suite · 2026",
    "title": "Chronos Workflow",
    "sub": "Team productivity suite",
    "desc": "Kanban sprints, real-time chat and collaborative docs for startups, in one workspace.",
    "chips": [
      "Next.js",
      "React",
      "MongoDB",
      "Zustand"
    ],
    "services": "Web & Mobile Development",
    "label": "Reference build. Built to demonstrate capability. Not a client engagement.",
    "url": "https://chronosworkflows.dimensitylabs.dev/",
    "image": "/images/projects/chronos.jpg"
  },
  {
    "id": "aperio",
    "tier": "reference",
    "featured": false,
    "tierLabel": "Reference build",
    "art": [
      36,
      30,
      68,
      74
    ],
    "meta": "Traceability system · ESG · 2026",
    "title": "Aperio",
    "sub": "Materials traceability",
    "desc": "Recycled-materials and lifecycle traceability for ESG compliance.",
    "chips": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],
    "services": "AI Integration & Automation, Web & Mobile Development",
    "label": "Reference build. Built to demonstrate capability. Not a client engagement.",
    "url": "https://aperio.dimensitylabs.dev/",
    "image": "/images/projects/aperio.jpg"
  },
  {
    "id": "procureai",
    "tier": "rd",
    "featured": false,
    "tierLabel": "Internal R&D",
    "art": [
      66,
      62,
      30,
      30
    ],
    "meta": "AI SaaS · 2026",
    "title": "ProcureAI",
    "sub": "Multi-agent procurement",
    "desc": "A multi-agent procurement system for vendor research, compliance checks and purchase-order coordination.",
    "chips": [
      "Next.js",
      "FastAPI",
      "Python",
      "WebSockets"
    ],
    "services": "AI Integration & Automation",
    "label": "Internal R&D. Internal research and development. Not a client engagement.",
    "url": "https://brutalist-ai-saas-landing-page-steel.vercel.app/",
    "image": "/images/projects/procure.jpg"
  }
]
