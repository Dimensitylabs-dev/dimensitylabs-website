import type { BlogPost } from './blog'

/* Explainer posts on current topics, researched from primary sources on 2026-12-14.
   Rules: no statistics unless a primary source is linked; no claims of first-hand results; only mention
   Dimensity Labs work where the repo supports it; reference builds are labelled. Re-check linked docs before
   republishing, because crawler docs, guidance and standards change. Not legal advice (DPDP post). */

const SURAJ = { name: 'Suraj Phirke', role: 'Founder & CTO' }
const DATE = '2026-12-14'

export const TREND_POSTS: BlogPost[] = [
  {
    slug: 'how-to-appear-in-google-ai-overviews-and-ai-mode',
    title: 'How do you appear in Google AI Overviews and AI Mode?',
    description:
      'What Google’s own documentation says site owners should do for its generative AI search features, and what no one can promise.',
    answer:
      'Google says the same foundations that apply to ordinary Search apply to its AI features: crawlable pages, helpful original content, good page experience and structured data that matches what is visible. It publishes no special markup or trick, and no one can guarantee that a page will be shown or cited.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'Is there special markup for AI search?',
        body: [
          'No. Google’s documentation on AI features and your website says there is no special schema.org markup for them. Structured data is not required, but where you use it, it should match the text visitors can see on the page.',
        ],
      },
      {
        heading: 'What does Google tell site owners to focus on?',
        body: [
          'Its guidance points to the basics: make sure pages can be crawled and indexed, keep a clear site structure with good internal links, make pages work well on mobile and load quickly, and publish content that is original and genuinely useful rather than a summary of what already exists.',
          'Google’s 2025 post on succeeding in AI search makes the same case: unique, people-first content and a good page experience.',
        ],
      },
      {
        heading: 'How do you control what is shown?',
        body: [
          'Access is still controlled through robots.txt for Googlebot, and display is controlled with noindex, nosnippet, data-nosnippet and max-snippet. Google has also described new Search Console reporting and a control for generative AI features, rolling out to a limited set of site owners first. Check the current documentation for what is available to you.',
        ],
      },
      {
        heading: 'What can nobody promise?',
        body: [
          'Appearance in an AI answer. Treat any agency or tool that guarantees citations with suspicion. What you can do is make pages easy to crawl, accurate and worth quoting, then measure impressions and clicks in Search Console.',
        ],
      },
    ],
    sources: [
      { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
      { label: 'Google Search Central: Top ways to ensure your content performs well in Google’s AI experiences', url: 'https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search' },
    ],
    related: [
      { label: 'Web development', href: '/services/web-development' },
      { label: 'Write answer-first pages', href: '/blog/answer-first-content-for-ai-and-search' },
    ],
  },
  {
    slug: 'answer-first-content-for-ai-and-search',
    title: 'What is answer-first content, and why do AI search tools favour it?',
    description:
      'A practical way to structure pages so people and AI systems can find the answer quickly: lead with it, add detail, name the author and cite sources.',
    answer:
      'Answer-first content gives the direct answer to the page’s main question in the opening paragraph, then adds detail, evidence and sources. It helps readers, and it makes the page easy for search and AI systems to quote accurately, although no format guarantees a citation.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What does the structure look like?',
        body: [
          'Open with a two or three sentence answer. Follow with headings that mirror the questions a person would ask, and put the detail, examples and trade-offs under them. Keep each page about one topic.',
        ],
      },
      {
        heading: 'What makes the answer trustworthy?',
        body: [
          'Original material from real work, a named author, honest dates, and links to primary sources for any outside fact. Say plainly what is a demo or reference build and what is client work. Avoid statistics you cannot source.',
        ],
      },
      {
        heading: 'Should the markup say the same thing?',
        body: [
          'Yes. If you add FAQPage or Article markup, build it from the same data as the visible text, so the two cannot drift apart. Google’s guidance says structured data should match what visitors can see. The FAQ sections on our service pages are generated this way.',
        ],
      },
      {
        heading: 'What should you not do?',
        body: [
          'Do not hide text, stuff keywords, or produce near-identical pages for many locations. These are spam practices and they do not help readers.',
        ],
      },
    ],
    sources: [
      { label: 'Google Search Central: Creating helpful, reliable, people-first content', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    ],
    related: [
      { label: 'About Dimensity Labs', href: '/about' },
      { label: 'Services', href: '/services' },
    ],
  },
  {
    slug: 'should-you-block-or-allow-ai-crawlers',
    title: 'Should you block or allow AI crawlers like GPTBot and ClaudeBot?',
    description:
      'OpenAI and Anthropic run separate crawlers for training, search and user requests. Here is what each does and how robots.txt controls them.',
    answer:
      'It depends on the crawler. Both OpenAI and Anthropic separate bots for model training from bots for search, and robots.txt can allow one and block the other. If you want to appear in their search results, their documentation says to allow the search bots.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'Which bots are there?',
        body: [
          'OpenAI documents OAI-SearchBot for search, GPTBot for training, and ChatGPT-User for requests made by a user inside ChatGPT. Anthropic documents ClaudeBot for training, Claude-User for user requests and Claude-SearchBot for search indexing.',
          'OpenAI says OAI-SearchBot and GPTBot are controlled independently, and that robots.txt rules may not apply to ChatGPT-User because those fetches are user-initiated. Anthropic says blocking Claude-SearchBot may reduce your visibility in its search results.',
        ],
      },
      {
        heading: 'How do you decide?',
        body: [
          'Ask two separate questions: do you want your content used to train models, and do you want it discoverable in AI search? You can answer them differently, with separate robots.txt rules per user agent.',
          'Also make sure a firewall or host setting is not blocking the search bots by accident. A robots.txt that allows them does not help if the server returns 403 to them.',
        ],
      },
      {
        heading: 'What does this site do?',
        body: [
          'Our robots.txt allows crawlers generally and only disallows /api/. It does not block /_next/, because crawlers need those files to render pages.',
        ],
      },
      {
        heading: 'Why check the documentation again?',
        body: [
          'Bot names and behaviour change, and vendors revise their crawler documentation. Read the vendor pages before you edit robots.txt.',
        ],
      },
    ],
    sources: [
      { label: 'OpenAI: Overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
      { label: 'Anthropic: Does Anthropic crawl data from the web?', url: 'https://support.claude.com/en/articles/8896518' },
    ],
    related: [{ label: 'Web development', href: '/services/web-development' }],
  },
  {
    slug: 'model-context-protocol-explained-for-product-teams',
    title: 'What is the Model Context Protocol (MCP), and does your product need it?',
    description:
      'A plain explanation of MCP, the open protocol for connecting AI applications to tools and data, with the questions to ask before adopting it.',
    answer:
      'The Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data sources, so each integration does not have to be built from scratch for every AI app. Whether you need it depends on whether AI assistants should act on your product’s data or tools.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What problem does it solve?',
        body: [
          'Without a standard, every AI application needs its own custom connection to every tool. MCP defines one way for an AI application (the client) to talk to a server that exposes tools, data and prompts. Anthropic introduced it in late 2024, and it has since been moved under the Linux Foundation’s Agentic AI Foundation.',
        ],
      },
      {
        heading: 'Does your product need an MCP server?',
        body: [
          'If your customers want AI assistants to look up or change things in your product, a server can be a clean way to offer that. If not, you do not need one. Start from a specific user task rather than from the protocol.',
        ],
      },
      {
        heading: 'What are the risks?',
        body: [
          'An MCP server gives a model the ability to act. That raises the same questions as any agent: what can it change, who approves it, and what happens if it reads malicious text. Apply least-privilege access and approval steps for anything irreversible.',
          'Download counts and adoption claims in vendor blog posts measure developer activity, not production use, so treat them with care.',
        ],
      },
    ],
    sources: [
      { label: 'Model Context Protocol: official site and specification', url: 'https://modelcontextprotocol.io/' },
      { label: 'Anthropic: Introducing the Model Context Protocol', url: 'https://www.anthropic.com/news/model-context-protocol' },
    ],
    related: [
      { label: 'AI integration', href: '/services/ai-integration' },
      { label: 'Guardrails for AI agents', href: '/blog/guardrails-for-ai-agents-prompt-injection-and-approvals' },
    ],
  },
  {
    slug: 'how-to-evaluate-a-rag-system',
    title: 'How do you evaluate a RAG system beyond “it looks right”?',
    description:
      'Score retrieval and generation separately, build a test set from real questions, and monitor in production. A practical outline with sources.',
    answer:
      'Evaluate retrieval and generation separately. Check whether the right passages were found, then whether the answer is faithful to them and actually answers the question. Use a test set built from real questions, run it on every change, and keep monitoring after launch.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'Why score retrieval and generation separately?',
        body: [
          'A wrong answer can come from missing evidence or from a model that ignored good evidence. Retrieval measures such as precision@k, recall@k and hit rate tell you about the first. Faithfulness and answer relevance tell you about the second.',
        ],
      },
      {
        heading: 'Is a high faithfulness score enough?',
        body: [
          'No. Faithfulness checks that the answer is supported by the retrieved text. It does not tell you whether the retrieved text was the right text, or whether the user got what they needed. Treat it as necessary but not sufficient.',
        ],
      },
      {
        heading: 'What does a workable setup look like?',
        body: [
          'Build a test set from real questions, including awkward ones. Run it offline when you change the pipeline, gate releases on it, and keep sampling live traffic so you notice drift. Be careful with model-based judges: check their scores against human review on your own data.',
        ],
      },
      {
        heading: 'Where do guardrails fit?',
        body: [
          'Evaluation tells you how often the system is wrong. A guardrail such as a similarity gate decides what happens when it is not confident. Our MEND-X reference build combines a gate with cited answers, as described in our article on similarity gates. It is a reference build, not a client engagement.',
        ],
      },
    ],
    sources: [
      { label: 'Es et al., RAGAS: Automated Evaluation of Retrieval Augmented Generation', url: 'https://arxiv.org/abs/2309.15217' },
      { label: 'Ragas documentation', url: 'https://docs.ragas.io/' },
    ],
    related: [
      { label: 'How a similarity gate stops RAG guessing', href: '/blog/similarity-gate-stops-rag-from-guessing' },
      { label: 'AI integration', href: '/services/ai-integration' },
    ],
  },
  {
    slug: 'guardrails-for-ai-agents-prompt-injection-and-approvals',
    title: 'What guardrails do AI agents need? Prompt injection, excessive agency and approvals',
    description:
      'The risks OWASP lists for LLM applications and agents, and the controls that reduce them: least privilege, approvals, untrusted input and limits.',
    answer:
      'Treat an AI agent like any system that can act: give it the least access it needs, require human approval for high-impact or irreversible actions, treat all external text as untrusted, and cap what it can do. Human approval helps but is not enough on its own.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What are the main risks?',
        body: [
          'OWASP’s 2025 list for LLM applications puts prompt injection first: text in a document, web page or message can contain instructions that the model follows. It also lists excessive agency, where an agent has more permissions or autonomy than its task needs.',
        ],
      },
      {
        heading: 'Which controls help?',
        body: [
          'OWASP’s AI agent security guidance recommends least-privilege and time-limited credentials, step limits, human approval for high-risk actions, treating external data as untrusted, validating agent output before it is acted on, and failing closed when a tool or approval requirement is unknown.',
        ],
      },
      {
        heading: 'Is a human in the loop enough?',
        body: [
          'Not by itself. Reviewers get tired and approval prompts get clicked through. Combine approvals with narrow permissions, logging and limits, so one control failing does not cause harm.',
        ],
      },
      {
        heading: 'Where have we applied this?',
        body: [
          'ProcureAI is our internal R&D project: a multi-agent procurement system built around budget and approval guardrails. It is research, not a client deployment, and we make no claims about results.',
        ],
      },
    ],
    sources: [
      { label: 'OWASP GenAI Security Project: LLM Top 10', url: 'https://genai.owasp.org/llm-top-10/' },
      { label: 'OWASP Cheat Sheet Series: AI Agent Security', url: 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html' },
    ],
    related: [
      { label: 'ProcureAI (internal R&D)', href: '/projects/procure-ai' },
      { label: 'AI integration', href: '/services/ai-integration' },
    ],
  },
  {
    slug: 'improve-inp-on-a-nextjs-site',
    title: 'How do you improve INP on a Next.js site?',
    description:
      'What Interaction to Next Paint measures, the thresholds Google uses, and how to find and fix slow interactions in a Next.js App Router app.',
    answer:
      'Interaction to Next Paint (INP) measures how quickly a page responds after a user interacts. Good is 200 milliseconds or less, poor is over 500, judged at the 75th percentile of real-user data. Find slow interactions in field data first, then break up the long tasks that cause them.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What are the thresholds?',
        body: [
          'web.dev defines a good INP as 200 milliseconds or less and a poor one as above 500 milliseconds, with the range between needing improvement. The score that counts is the 75th percentile of field data.',
        ],
      },
      {
        heading: 'How do you find the problem?',
        body: [
          'Start with field data, such as the Core Web Vitals report in Search Console or real-user monitoring, to see which pages and interactions are slow. Then reproduce them in the lab. Lighthouse lab runs do not report INP, so use them to find long tasks rather than to confirm a pass.',
        ],
      },
      {
        heading: 'What usually fixes it?',
        body: [
          'Long tasks over 50 milliseconds that block the main thread during an interaction delay the response. Split heavy work, ship less JavaScript, and in React use transitions or deferred values so urgent updates are not blocked by non-urgent ones. Vercel’s guides walk through these steps for the Next.js App Router.',
        ],
      },
      {
        heading: 'What does that mean for a studio site?',
        body: [
          'Measure after deploy, not just before. Lab scores from any tool, Lighthouse included, are not field data; the figures that matter are the real-user data collected once the site is live.',
        ],
      },
    ],
    sources: [
      { label: 'web.dev: Optimize Interaction to Next Paint', url: 'https://web.dev/articles/optimize-inp' },
      { label: 'Vercel: How to improve Core Web Vitals', url: 'https://vercel.com/kb/guide/how-to-improve-core-web-vitals' },
    ],
    related: [{ label: 'Web development', href: '/services/web-development' }],
  },
  {
    slug: 'whats-new-in-nextjs-16-for-product-teams',
    title: 'What is new in Next.js 16, and what does it change for product teams?',
    description:
      'Turbopack by default, opt-in Cache Components, and proxy.ts replacing middleware: the Next.js 16 changes that matter when planning a build or upgrade.',
    answer:
      'Next.js 16, released in October 2025, makes Turbopack the default bundler, introduces opt-in Cache Components, adds React Compiler support, and replaces middleware.ts with proxy.ts. Most teams can upgrade in steps, but caching and the middleware rename need a deliberate plan.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What changed in the tooling?',
        body: [
          'The official upgrade guide says Turbopack is stable and used by default for both next dev and next build, with Webpack still available if you need it. Next.js 16 also adds file system caching for faster builds and support for the React Compiler.',
        ],
      },
      {
        heading: 'What are Cache Components?',
        body: [
          'An opt-in caching model built on Partial Pre-Rendering and the use cache directive, enabled with cacheComponents in the Next.js config. Instead of the framework deciding what to cache, you state what should be cached and when it revalidates.',
        ],
      },
      {
        heading: 'What happens to middleware?',
        body: [
          'proxy.ts replaces middleware.ts and makes the network boundary explicit. The official post describes migration as renaming the file and exported function, with the logic unchanged. It runs on the Node.js runtime.',
        ],
      },
      {
        heading: 'Should you upgrade?',
        body: [
          'Read the upgrade guide, test on a branch, and check your dependencies. This website runs on Next.js 16. Treat that as a data point, not as proof that your project will upgrade without work.',
        ],
      },
    ],
    sources: [
      { label: 'Next.js 16 release post', url: 'https://nextjs.org/blog/next-16' },
      { label: 'Next.js: Upgrading to version 16', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
    ],
    related: [{ label: 'Web development', href: '/services/web-development' }],
  },
  {
    slug: 'dpdp-rules-2025-what-a-business-website-should-plan-for',
    title: 'India’s DPDP Rules 2025: what should a business website plan for?',
    description:
      'A plain-language outline of India’s Digital Personal Data Protection Rules, notified in November 2025, and the website tasks worth starting now. Not legal advice.',
    answer:
      'India notified the Digital Personal Data Protection Rules, 2025 in November 2025 and is phasing them in over roughly 18 months. Businesses that collect personal data through a website should map what they collect, prepare a clear notice and consent flow, and take legal advice on their own obligations.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'What happened and when?',
        body: [
          'The Ministry of Electronics and Information Technology notified the rules on 14 November 2025. Some provisions apply straight away. Detailed notice and consent obligations apply after a transition period, with the final phase expected around May 2027. Sources give slightly different final dates, so check the official gazette.',
        ],
      },
      {
        heading: 'What does the notice have to say?',
        body: [
          'The rules require notice that is clear, in simple language and separate from other information. It should describe the personal data being processed, the purpose, and how to contact the organisation. Check the rules themselves for the full list.',
        ],
      },
      {
        heading: 'What can a website team do now?',
        body: [
          'List every form, cookie and integration that collects personal data. Record why each exists and where the data goes. Draft plain-language notices, decide how consent will be recorded and withdrawn, and set retention periods. These steps are useful whatever the final legal detail.',
        ],
      },
      {
        heading: 'What is this article not?',
        body: [
          'It is not legal advice and does not say that any website is compliant. Our own privacy and security pages describe our practices; they are not a certification. Ask a qualified adviser about your obligations.',
        ],
      },
    ],
    sources: [
      { label: 'PIB (Government of India): backgrounder on the DPDP Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' },
    ],
    related: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    slug: 'moving-a-website-to-a-new-domain-without-losing-search-visibility',
    title: 'How do you move a website to a new domain without losing search visibility?',
    description:
      'A checklist for a domain move: permanent redirects URL by URL, matching canonicals and sitemaps, Search Console, and keeping the old domain redirecting.',
    answer:
      'Redirect every old URL permanently to its closest new URL in a single hop, update canonicals, sitemaps and internal links to the new domain, verify both domains in Search Console, and keep the redirects in place for at least a year. No move is risk-free, so measure afterwards.',
    author: SURAJ,
    published: DATE,
    updated: DATE,
    sections: [
      {
        heading: 'Why not redirect everything to the homepage?',
        body: [
          'Google’s site move guidance is to map each old URL to its equivalent new URL. Sending everything to the homepage throws away the relevance of each page and frustrates visitors. Where a page no longer exists, send it to the closest relevant page.',
        ],
      },
      {
        heading: 'What should change on the new site?',
        body: [
          'Canonical tags, sitemap URLs, Open Graph URLs, structured data and internal links should all use the new host, and only one version (with or without www) should be canonical, with the other redirecting to it. Mixed signals slow Google’s understanding of the move.',
        ],
      },
      {
        heading: 'What do you do in Search Console?',
        body: [
          'Verify both the old and new properties, submit the new sitemap, and use the Change of Address tool where it applies. Watch indexing and queries on both for several weeks.',
        ],
      },
      {
        heading: 'How do you test it?',
        body: [
          'Request old URLs and confirm each returns one permanent redirect (301 or 308) straight to the matching new URL, with no chains. Automate the check so it can be re-run.',
        ],
      },
    ],
    sources: [
      { label: 'Google Search Central: Site moves with URL changes', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      { label: 'Google Search Central: Redirects and Google Search', url: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects' },
    ],
    related: [
      { label: 'Web development', href: '/services/web-development' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]
