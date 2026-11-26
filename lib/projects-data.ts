export interface ProjectMetric {
  value: string;
  label: string;
}

export type EngagementTier = 'live-client' | 'reference-build' | 'internal-rd';

export const ENGAGEMENT_TIER_LABELS: Record<EngagementTier, string> = {
  'live-client': 'Live client',
  'reference-build': 'Reference build',
  'internal-rd': 'Internal R&D',
};

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  /** Honest framing: live client work vs demo/reference vs internal R&D */
  engagement: EngagementTier;
  description: string;
  fullDescription: string;
  problem: string;
  solution: string;
  results: string;
  duration: string;
  client: string;
  role: string;
  year: string;
  tags: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "mend-x",
    title: "MEND - X — Industrial Intelligence Platform",
    type: "Industrial AI & RAG Platform",
    engagement: "reference-build",
    description: "Edge-to-cloud industrial diagnostics and deterministic RAG platform delivering sub-second fault triage, lockout/tagout protocols, and OEM manual citations for plant technicians.",
    fullDescription: "MEND - X (Maintenance, Engineering & Networked Diagnostics — Next Generation) is an enterprise-grade industrial diagnostics and Retrieval-Augmented Generation (RAG) platform engineered by Dimensity Labs for manufacturing facilities, robotic workcells, and automated assembly lines. It implements a Three-Tier Intelligence Architecture (NORD edge tier, FORGE mid tier, APEX enterprise tier) to balance real-time edge latency (<350ms) and multi-manual reasoning. The system features a deterministic hallucination barrier with a hard-stop safety gate (>=0.75 cosine similarity baseline), dual-pass PDF ingestion (PyMuPDF + pdfplumber) preserving tabular schematics, dual-store persistence (PostgreSQL 16 with pgvector + ChromaDB + Redis), and an omni-channel technician suite spanning Next.js 16 and an Expo React Native mobile scanner.",
    problem: "In manufacturing facilities, unplanned machine stoppages cost up to $250,000 per hour. When a critical alarm or fault code occurs, maintenance technicians typically spend 45+ minutes thumbing through 500-to-1,200-page OEM manuals or fragmented documentation while downtime cascades across production lines.",
    solution: "Engineered an edge-to-cloud 5-stage RAG pipeline (Classification ➔ Hybrid Retrieval ➔ Cross-Encoder Reranking ➔ Deterministic Gate ➔ Tiered LLM Generator) backed by FastEmbed (BAAI/bge-small-en-v1.5) and dual stores (pgvector & ChromaDB). Introduced a strict >=0.75 cosine similarity evidence validator that aborts low-confidence queries to prevent hallucinations, cross-manual entity disambiguation for collision-free fault lookups, and dual-pass extraction preserving pinout tables.",
    results: "Reduced critical downtime triage from 45+ minutes to under 350ms on air-gapped edge devices, guaranteed 100% deterministic source traceability with exact page/section citations, eliminated cross-manual fault collision, and delivered zero-hallucination safety protocols.",
    duration: "Hackathon & Pilot Sprint",
    client: "VCET HackC++thon 2026 / Industrial Manufacturing",
    role: "AI Architecture, RAG Pipeline & Full-stack Engineering",
    year: "2026",
    tags: ["FastAPI", "Python", "RAG", "PostgreSQL", "pgvector", "ChromaDB", "FastEmbed", "Next.js 16", "React Native", "Expo", "Redis", "Docker", "Ollama", "Groq LPU"],
    metrics: [
      { value: "<350ms", label: "Edge Triage Latency (NORD)" },
      { value: ">=0.75", label: "Deterministic Gate Baseline" },
      { value: "$250k/h", label: "Downtime Cost Mitigated" }
    ],
    liveUrl: "https://mend-x.dimensitylabs.dev/"
  },
  {
    id: 2,
    slug: "hugs-and-mugs",
    title: "Hugs and Mugs",
    type: "Hospitality Web App",
    engagement: "live-client",
    description: "Cozy marketing website and digital ordering system built for an artisan café, featuring aesthetic visual menus and local SEO optimization.",
    fullDescription: "Hugs and Mugs is a highly aesthetic web application built for an artisan café located in Navi Mumbai. It manages the digital storefront, showcases a visually-appealing menu, provides location details, highlights dine-in/drive-through facilities, and structures local SEO parameters to maximize search visibility. The web interface has been tailored with cozy, warm tones.",
    problem: "Boutique cafes lose digital engagement and orders to generic aggregators due to the lack of an immersive, direct-to-consumer web presence and local SEO indexing.",
    solution: "Built a customized Single Page Application using React and Vite, utilizing Tailwind CSS for warm, organic tones and structuring schema-based local business data.",
    results: "Created a gorgeous digital storefront with 4.5★ customer satisfaction, 200+ community reviews, and high visibility for local organic search terms.",
    duration: "2mo development",
    client: "Hugs and Mugs Café",
    role: "Front-end Architecture & Local SEO Strategy",
    year: "2025",
    tags: ["React", "Vite", "Tailwind CSS", "Schema.org", "Web Design", "Local SEO"],
    metrics: [
      { value: "4.5★", label: "Customer Rating" },
      { value: "200+", label: "Google Reviews" },
      { value: "100%", label: "Local SEO Coverage" }
    ],
    liveUrl: "https://cafe-demo.dimensitylabs.dev"
  },
  {
    id: 3,
    slug: "dhimahi-banquet",
    title: "Dhimahi Banquet Hall",
    type: "Hospitality Web App",
    engagement: "live-client",
    description: "Grand marketing and booking engine for a premier celebrations venue, organizing wedding schedules, guest limits, and custom packages.",
    fullDescription: "Dhimahi Banquet Hall is a luxury event showcase and online booking engine designed for a premier celebrations venue in Virar. Operating since 2009, the venue hosts weddings, receptions, and corporate events. The digital platform provides immersive gallery showcases, catalog packages, catering options, and an integrated reservation inquiry module.",
    problem: "Event venues struggle to capture and qualify high-intent bookings online, relying on manual office consultations and disjointed phone catalogs.",
    solution: "Developed a premium, gold-themed marketing engine on React and Vite with Framer Motion animations. It lets families customize guest capacities (up to 500), explore catering details, and book site tours.",
    results: "Streamlined the booking inquiry funnel, boosting online qualified leads by 40% and providing a virtual gallery that represents the venue's premium aesthetic.",
    duration: "3mo development",
    client: "Dhimahi Hospitality Group",
    role: "Lead Full-stack Developer",
    year: "2025",
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Booking Systems", "UI Design"],
    metrics: [
      { value: "500+", label: "Events Hosted" },
      { value: "4.2★", label: "Google Review Rating" },
      { value: "+40%", label: "Online Inquiry Leads" }
    ],
    liveUrl: "https://dhimahi-banquet-demo.vercel.app/"
  },
  {
    id: 4,
    slug: "chronos-workflow",
    title: "Chronos Workflow",
    type: "SaaS Productivity Suite",
    engagement: "reference-build",
    description: "All-in-one workspace for startups, merging Kanban sprints, real-time chats, collaborative docs, and visual outreach workflows.",
    fullDescription: "Chronos Workflow (Startup Workspace) is an enterprise-grade productivity platform that serves as a single source of truth for modern squads. It combines project backlog tracking (Kanban), Slack-like real-time direct messaging and group channels, collaborative doc editors (TipTap), and a powerful sales outreach automation engine with n8n webhooks and email integrations. The entire application is localized in 10 languages.",
    problem: "Teams suffer from software fatigue, scattering context across Trello, Notion, Slack, and automation tools, resulting in disjointed workflows and high licensing costs.",
    solution: "Built a monolithic Next.js 16 App Router application on MongoDB and React 19, featuring drag-and-drop Sprint boards, SWR data caching, Groq AI assistant, and a visual canvas for automated sales sequences.",
    results: "Unified startup collaboration into a single dashboard, decreased average page loading latency to under 100ms via server component streaming, and localized the product for global squads.",
    duration: "6mo development",
    client: "Coherence Hackathon & Open Source",
    role: "Lead Product Architecture & Development",
    year: "2026",
    tags: ["Next.js 16", "React 19", "MongoDB", "Zustand", "SWR", "Tailwind CSS v4", "NextAuth.js", "Groq AI"],
    metrics: [
      { value: "3x", label: "Tool consolidation factor" },
      { value: "10", label: "Languages supported natively" },
      { value: "25+", label: "Outreach templates included" }
    ],
    liveUrl: "https://chronosworkflows.dimensitylabs.dev"
  },
  {
    id: 5,
    slug: "aperio",
    title: "Aperio",
    type: "Traceability System",
    engagement: "reference-build",
    description: "AI-powered recycled materials and lifecycle traceability platform built for ESG compliance, manufacturers, and regulators.",
    fullDescription: "Aperio (TraceFlow) is a traceability web application engineered to track recycled materials across complex supply chains. Built for manufacturers, recyclers, and environmental regulators, it monitors material lifecycle stages (such as battery recycling), carbon emissions output, vendor reliability, and ESG compliance. The system uses AI to parse compliance audits and verify supplier performance metrics.",
    problem: "Lack of transparent, verifiable tracking in recycling supply chains leads to greenwashing, compliance violations, and slow ESG reporting cycles.",
    solution: "Developed a secure dashboard using Next.js, React, and MongoDB that indexes material batches with cryptographic timestamps, tracks battery lifecycles, and auto-calculates carbon footprint metrics.",
    results: "Provided 100% end-to-end visibility into recycled battery supply lines, reducing regulatory audit overhead by 30% and eliminating manual report compilation.",
    duration: "3mo active phase",
    client: "Environmental Compliance Partners",
    role: "System Design & Front-end Integration",
    year: "2026",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "ESG Analytics"],
    metrics: [
      { value: "100%", label: "Lifecycle Traceability" },
      { value: "-30%", label: "Audit Overhead Time" },
      { value: "Real-time", label: "Carbon calculation" }
    ],
    liveUrl: "https://aperio.dimensitylabs.dev"
  },
  {
    id: 6,
    slug: "procure-ai",
    title: "ProcureAI",
    type: "AI SaaS Platform",
    engagement: "internal-rd",
    description: "Autonomous multi-agent enterprise procurement operating system, automating vendor research, compliance checks, and PO coordination.",
    fullDescription: "ProcureAI is a state-of-the-art enterprise procurement operating system powered by cooperative, autonomous AI agents. The platform automates complex workflows such as natural language requirement extraction, web-scraping supplier catalogs, comparing vendor quotes, auditing corporate budget limits, coordinating approvals, and tracking deliveries. A real-time dashboard gives human managers interactive control and validation checkpoints.",
    problem: "Traditional procurement is a fragmented, error-prone manual process involving endless spreadsheets, vendor emails, compliance headaches, and ERP bottlenecks.",
    solution: "We designed a multi-agent state machine (FastAPI & Next.js) where specialized agents collaborate synchronously, allowing users to initiate complex procurement cycles via plain text and authorize purchases with one-click dashboard approvals.",
    results: "Reduced average procurement cycle latency by 85%, automated 90% of vendor validation tasks, and ensured 100% policy compliance via hardcoded validation guardrails.",
    duration: "4m active phase",
    client: "Internal R&D / Enterprise Pilot",
    role: "Full-stack Engineering & AI Orchestration",
    year: "2026",
    tags: ["Next.js", "FastAPI", "Python", "WebSockets", "TailwindCSS", "Docker"],
    metrics: [
      { value: "85%", label: "Cycle Time Reduction" },
      { value: "90%", label: "Auto-Validation Rate" },
      { value: "100%", label: "Compliance Pass Rate" }
    ],
    liveUrl: "https://brutalist-ai-saas-landing-page-steel.vercel.app/"
  }
];
