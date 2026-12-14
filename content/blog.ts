/* Blog articles. Facts come from the repo (lib/projects-data.ts, content/work.ts); general explanations link to primary sources.
   MEND-X, Chronos Workflow and Aperio are reference builds, not client work, and say so wherever they appear.
   Update `updated` whenever an article changes: the sitemap and Article markup read it. */

import { TREND_POSTS } from './blog-trends'

export interface BlogSection {
  heading: string
  body: string[]
}

export interface BlogSource {
  label: string
  url: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  /** Direct answer, shown first and used as the lead. */
  answer: string
  author: { name: string; role: string }
  published: string
  updated: string
  sections: BlogSection[]
  sources: BlogSource[]
  related: { label: string; href: string }[]
}

const SURAJ = { name: 'Suraj Phirke', role: 'Founder & CTO' }

const CORE_POSTS: BlogPost[] = [
  {
    slug: 'similarity-gate-stops-rag-from-guessing',
    title: 'How a similarity gate stops a RAG system from guessing',
    description:
      'What a similarity gate is, why retrieval-augmented generation needs one for maintenance manuals, and how we used a 0.75 cosine threshold in our MEND-X reference build.',
    answer:
      'A similarity gate checks how closely the text a retrieval system found matches the question, and refuses to answer when the match falls below a set threshold. The system says it does not know instead of guessing.',
    author: SURAJ,
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'Why does retrieval-augmented generation still guess?',
        body: [
          'Retrieval-augmented generation (RAG) gives a language model passages from your documents to answer from. If the retrieval step finds nothing relevant, the model still receives some passages and will often write a fluent answer anyway. The fluency hides the fact that the evidence was weak.',
          'For a maintenance technician reading a fault procedure, a confident answer with no real source is worse than no answer. The fix is to check the evidence before the model is allowed to write anything.',
        ],
      },
      {
        heading: 'What is a similarity gate?',
        body: [
          'Retrieval systems turn the question and each document passage into vectors (embeddings) and compare them, commonly with cosine similarity. A higher score means the passage is closer in meaning to the question.',
          'A gate is a hard rule on that score. If the best passages fall below the threshold, the system aborts and tells the user it has no sufficiently supported answer. If they pass, generation continues and the answer carries its citations.',
        ],
      },
      {
        heading: 'How does MEND-X use one?',
        body: [
          'MEND-X is a Dimensity Labs reference build: it was made to demonstrate capability and is not a client engagement. It is an industrial diagnostics platform that answers fault questions from OEM manuals.',
          'Its pipeline has five stages: classification, hybrid retrieval, cross-encoder reranking, a deterministic gate, and tiered answer generation. The gate is a strict cosine similarity baseline of 0.75. Queries that do not reach it are aborted rather than answered, and answers that do pass cite the page and section they came from.',
        ],
      },
      {
        heading: 'What does a gate cost?',
        body: [
          'A gate trades coverage for trust. A stricter threshold means more refusals, including some questions the documents could have answered. A looser one lets weaker matches through. The right value depends on the documents and the risk of a wrong answer, so it has to be tuned against real questions rather than copied from another system.',
          'Pair the gate with human approval wherever a wrong answer is costly, and keep the refusal visible to the user so they know to look elsewhere.',
        ],
      },
    ],
    sources: [
      { label: 'Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)', url: 'https://arxiv.org/abs/2005.11401' },
      { label: 'scikit-learn documentation: cosine similarity', url: 'https://scikit-learn.org/stable/modules/metrics.html#cosine-similarity' },
    ],
    related: [
      { label: 'MEND-X reference build', href: '/projects/mend-x' },
      { label: 'AI integration', href: '/services/ai-integration' },
      { label: 'Industrial AI', href: '/industries/industrial-ai' },
    ],
  },
  {
    slug: 'why-technical-pdfs-need-two-extraction-passes',
    title: 'Why technical PDFs need two extraction passes',
    description:
      'Why a single PDF text extractor loses tables in equipment manuals, and how our MEND-X reference build combines PyMuPDF and pdfplumber.',
    answer:
      'One PDF extractor often handles running text well and tables poorly, or the other way round. Running two passes and keeping the best of each preserves tables such as pinouts, which a maintenance answer may depend on.',
    author: SURAJ,
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'What goes wrong with a single pass?',
        body: [
          'A PDF stores positioned characters, not paragraphs or tables. An extractor has to guess the reading order and where table cells begin and end. Optimised for flowing text, it can flatten a table into a stream of numbers. Optimised for tables, it can mishandle multi-column text.',
          'In equipment manuals the tables matter: pinouts, specifications and fault-code lists often carry the exact detail a technician needs. If ingestion loses them, retrieval cannot find them later.',
        ],
      },
      {
        heading: 'What does MEND-X do instead?',
        body: [
          'MEND-X, our reference build for industrial diagnostics (not a client engagement), ingests manuals with two passes: PyMuPDF and pdfplumber. The aim, as documented in the build, is to preserve tabular schematics and pinout tables that a single pass would lose.',
          'Answers cite the page and section they come from, so a technician can check the original.',
        ],
      },
      {
        heading: 'What are the trade-offs?',
        body: [
          'Two passes mean more processing time at ingestion and a need to reconcile overlapping output. Scanned manuals need optical character recognition on top, which neither pass provides on its own. Always spot-check extraction on the tables you care about before trusting the index.',
        ],
      },
    ],
    sources: [
      { label: 'PyMuPDF documentation', url: 'https://pymupdf.readthedocs.io/' },
      { label: 'pdfplumber on GitHub', url: 'https://github.com/jsvine/pdfplumber' },
    ],
    related: [
      { label: 'MEND-X reference build', href: '/projects/mend-x' },
      { label: 'AI integration', href: '/services/ai-integration' },
    ],
  },
  {
    slug: 'edge-or-cloud-for-plant-diagnostics',
    title: 'Edge or cloud for plant diagnostics? The three-tier split in MEND-X',
    description:
      'Why MEND-X, our industrial diagnostics reference build, splits work across an edge tier, a mid tier and an enterprise tier.',
    answer:
      'Run the quick, latency-sensitive lookups close to the machine, where they work even when the network does not, and keep the heavier reasoning across many manuals in a larger tier. MEND-X is built this way in three tiers.',
    author: SURAJ,
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'Why not put everything in the cloud?',
        body: [
          'A plant floor may have patchy connectivity or rules against sending data out. A diagnostic tool that stops working when the link drops fails exactly when a machine is down. Local processing keeps the first response available.',
        ],
      },
      {
        heading: 'What are the three tiers?',
        body: [
          'MEND-X, a Dimensity Labs reference build and not a client engagement, uses a three-tier intelligence architecture: NORD (edge), FORGE (mid) and APEX (enterprise).',
          'The edge tier is meant for low-latency answers on devices that can be air-gapped. The enterprise tier handles reasoning that spans multiple manuals. The mid tier sits between them. Answer generation is tiered too, and the build lists Ollama and Groq among its inference options.',
        ],
      },
      {
        heading: 'What does the split cost?',
        body: [
          'More moving parts to deploy and keep in sync. In the build, the similarity gate is a pipeline stage that sits before tiered answer generation, so a weak match is refused instead of guessed. We have not published latency measurements from a plant, so treat any figure for this build as a design target.',
        ],
      },
    ],
    sources: [
      { label: 'Ollama', url: 'https://ollama.com/' },
      { label: 'Groq documentation', url: 'https://console.groq.com/docs' },
    ],
    related: [
      { label: 'MEND-X reference build', href: '/projects/mend-x' },
      { label: 'Industrial AI', href: '/industries/industrial-ai' },
    ],
  },
  {
    slug: 'what-a-hospitality-website-needs-beyond-a-menu',
    title: 'What a hospitality website needs beyond a good-looking menu',
    description:
      'Structured local business data, a clear inquiry path and fast mobile pages: what we built for a Navi Mumbai café and a Virar West banquet venue.',
    answer:
      'A café or venue site has to do three jobs besides looking good: tell search engines clearly who and where you are, give a guest an easy way to book or ask, and load quickly on a phone.',
    author: SURAJ,
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'Why does a café need its own site?',
        body: [
          'Boutique cafés lose visitors and orders to generic aggregator pages that bury the brand. A direct, branded site lets the business own the visit.',
        ],
      },
      {
        heading: 'What is structured local business data?',
        body: [
          'It is markup that tells search engines the business name, address, opening hours and type in a machine-readable form, using the schema.org vocabulary. It supports local search but does not guarantee any ranking. Only mark up details that are visible on the page and accurate.',
          'For the Hugs and Mugs café website in Navi Mumbai, which is listed on our projects page as live client work, we built a React and Vite site with Tailwind CSS, visual menus, location details, dine-in and drive-through information, and schema-based local business data.',
        ],
      },
      {
        heading: 'What should a booking or inquiry path do?',
        body: [
          'Make the next step obvious and short. For the Dhimahi Banquet Hall site in Virar West, Mumbai (also listed as live client work), we built a React, Vite and Tailwind CSS site with Framer Motion. It presents packages, lets a family set a guest capacity of up to 500, shows catering details, and takes site-tour bookings and event inquiries.',
          'Inquiry flows that live only in phone calls or chat threads stall. A reservation inquiry or a site-tour booking gives the venue something concrete to follow up on.',
        ],
      },
      {
        heading: 'What about mobile speed?',
        body: [
          'Check in your own analytics how visitors arrive. If many use phones, keep images sized sensibly, avoid heavy scripts on the first screen, and test with Lighthouse and your own field data in Search Console rather than trusting one lab score.',
        ],
      },
    ],
    sources: [
      { label: 'Google: Local business structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
      { label: 'schema.org: LocalBusiness', url: 'https://schema.org/LocalBusiness' },
    ],
    related: [
      { label: 'Hospitality', href: '/industries/hospitality' },
      { label: 'Hugs and Mugs', href: '/projects/hugs-and-mugs' },
      { label: 'Dhimahi Banquet Hall', href: '/projects/dhimahi-banquet' },
    ],
  },
  {
    slug: 'building-a-tournament-platform',
    title: 'What a grappling tournament platform needs: registration, divisions and brackets',
    description:
      'What a tournament platform has to handle, using Up \u2019n Roll, a no-gi grappling series platform, as the example: registration, weight classes, live brackets, rankings and admin-confirmed payments.',
    answer:
      'A tournament platform has to model divisions and weight classes, take registrations against them, run brackets and rankings, and handle payments. In general, getting the division model right matters most, because the other parts depend on it.',
    author: SURAJ,
    published: '2026-12-14',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'What is Up \u2019n Roll?',
        body: [
          'Up \u2019n Roll is a tournament platform for a no-gi grappling series, built and shipped for a client and live at upnroll.in. It handles athlete registration with division and weight-class selection, live brackets, rankings and event listings, with payment confirmation handled by event admins.',
        ],
      },
      {
        heading: 'Why do divisions matter so much?',
        body: [
          'As general guidance rather than a description of our project history: an athlete\u2019s division and weight class decide who they can be matched against. Registration forms, brackets and rankings all read from that model, so mistakes in it spread to every later step.',
        ],
      },
      {
        heading: 'Who confirms payments?',
        body: [
          'On Up \u2019n Roll, event admins confirm payments. For any tournament platform, the question to settle early is whether organisers confirm entries by hand or the system reconciles payments automatically.',
        ],
      },
      {
        heading: 'What are we not claiming?',
        body: [
          'We have not published results for this platform, and we make no claims about attendance or outcomes.',
        ],
      },
    ],
    sources: [
      { label: 'Up \u2019n Roll (live client site)', url: 'https://upnroll.in/' },
    ],
    related: [
      { label: 'Projects', href: '/projects' },
      { label: 'Web development', href: '/services/web-development' },
    ],
  },
]

export const POSTS: BlogPost[] = [...CORE_POSTS, ...TREND_POSTS]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
