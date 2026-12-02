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
    "label": "Reference build. Built to demonstrate capability. Not a client engagement."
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
    "label": "Live client. Built and shipped for a client."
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
    "label": "Live client. Built and shipped for a client."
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
    "label": "Reference build. Built to demonstrate capability. Not a client engagement."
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
    "label": "Reference build. Built to demonstrate capability. Not a client engagement."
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
    "label": "Internal R&D. Internal research and development. Not a client engagement."
  }
]
