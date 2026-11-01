export interface CareerPosition {
  id: string;
  title: string;
  number: string;
  badge: string;
  department: string;
  location: string;
  type: string;
  aboutRole: string;
  responsibilities: string[];
  requirements: string;
  goodToHave: string[];
  whatYoullLearn: string[];
}

export interface CulturePrinciple {
  title: string;
  description: string;
  tagline?: string;
}

export const careerPositions: CareerPosition[] = [
  {
    id: "developer-intern",
    number: "01",
    title: "Developer Intern",
    badge: "Internship",
    department: "Engineering & Product",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Work alongside our development team to design, build, test, and improve modern web and software products.",
    responsibilities: [
      "Building responsive web interfaces",
      "Developing and integrating APIs",
      "Working with databases and backend services",
      "Debugging and improving existing features",
      "Collaborating on real client and internal products",
    ],
    requirements:
      "Students or freshers with basic knowledge of modern web development, programming fundamentals, Git/GitHub, APIs, and databases.",
    goodToHave: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "Python",
      "MongoDB",
    ],
    whatYoullLearn: [
      "Modern full-stack architecture & reactive UI patterns",
      "Production deployment pipelines, version control, and CI/CD",
      "Writing clean, maintainable, scalable code in agile sprints",
      "Direct pairing with senior engineers on client-facing applications",
    ],
  },
  {
    id: "social-media-content-creator-intern",
    number: "02",
    title: "Social Media & Content Creator Intern",
    badge: "Internship",
    department: "Marketing & Brand",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Help build the company's digital presence by creating engaging content and communicating our products, projects, culture, and achievements.",
    responsibilities: [
      "Social media content planning",
      "Posts, reels, carousels and short-form content",
      "Content calendars",
      "Basic copywriting",
      "Brand storytelling",
      "Trend and competitor research",
      "Campaign ideas and execution",
    ],
    requirements:
      "Someone creative, consistent, aware of social media trends, and comfortable communicating ideas through visual and written content.",
    goodToHave: [
      "Canva",
      "Figma",
      "Video Editing",
      "Copywriting",
      "Photography",
      "Social Media Analytics",
    ],
    whatYoullLearn: [
      "High-impact visual brand storytelling for modern tech studios",
      "Organic audience growth strategies and metric optimization",
      "Industry-standard creative workflows and media production tools",
      "Cross-functional marketing campaigns from concept to launch",
    ],
  },
  {
    id: "operations-coordination-intern",
    number: "03",
    title: "Operations & Coordination Intern",
    badge: "Internship",
    department: "Operations & Management",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Support internal operations, project coordination, business communication, reporting, and organizational workflows across the company.",
    responsibilities: [
      "Coordinating internal activities and project updates",
      "Preparing professional reports and business materials",
      "Maintaining structured company information and records",
      "Assisting with proposals and presentations",
      "Organizing meetings, follow-ups, and action items",
      "Supporting communication between teams",
      "Helping improve operational workflows",
    ],
    requirements:
      "Someone organized, responsible, detail-oriented, communicative, and comfortable working with structured information.",
    goodToHave: [
      "Google Workspace",
      "Microsoft Office",
      "Notion",
      "Project Management Tools",
      "Presentation Skills",
      "Professional Communication",
    ],
    whatYoullLearn: [
      "Operational excellence and process automation in a fast-paced agency",
      "Executive and client communication protocols and deck design",
      "Agile project delivery management and task prioritization",
      "Structured documentation and cross-functional team coordination",
    ],
  },
  {
    id: "ai-intern",
    number: "04",
    title: "AI Intern",
    badge: "Internship",
    department: "AI & Emerging Tech",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Work on practical AI solutions and explore how modern artificial intelligence can be integrated into real products.",
    responsibilities: [
      "AI-powered application features",
      "LLM integrations",
      "Prompt engineering",
      "AI APIs",
      "RAG-based systems",
      "Data processing and experimentation",
      "Evaluating and improving AI outputs",
      "Researching emerging AI tools and techniques",
    ],
    requirements:
      "Students or freshers interested in AI/ML with solid programming fundamentals and curiosity about building real-world AI products.",
    goodToHave: [
      "Python",
      "Machine Learning Fundamentals",
      "LLM APIs",
      "Embeddings",
      "Vector Databases",
      "RAG",
      "PyTorch / TensorFlow",
    ],
    whatYoullLearn: [
      "Architecting production-ready LLM and retrieval-augmented systems",
      "Systematic prompt evaluation, latency tuning, and agent design",
      "Vector database embeddings indexing and semantic search",
      "Integrating cutting-edge generative AI capabilities into live client products",
    ],
  },
  {
    id: "marketing-intern",
    number: "05",
    title: "Marketing Intern",
    badge: "Internship",
    department: "Growth & Marketing",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Support growth initiatives, market research, campaign strategy, and brand outreach to expand Dimensity Labs' digital footprint and drive engagement.",
    responsibilities: [
      "Assisting in the design and execution of multi-channel marketing campaigns",
      "Conducting competitive analysis, market research, and industry benchmarking",
      "Managing inbound lead generation, email newsletters, and outreach strategies",
      "Tracking key marketing KPIs, conversion metrics, and audience engagement",
      "Collaborating with the design, content, and product teams on promotional assets",
      "Exploring new growth channels, developer communities, and partnership opportunities",
    ],
    requirements:
      "Ambitious students or freshers passionate about marketing, digital growth, data analytics, and communication who want hands-on experience in a fast-growing tech studio.",
    goodToHave: [
      "Digital Marketing",
      "Market Research",
      "Content Strategy",
      "Email Marketing",
      "SEO & SEM Basics",
      "Google Analytics",
      "HubSpot / CRM Tools",
      "Communication",
    ],
    whatYoullLearn: [
      "Growth marketing frameworks, funnel optimization, and conversion tracking",
      "Data-driven campaign experimentation and audience segmentation",
      "B2B and B2C brand positioning for cutting-edge software and AI products",
      "Cross-functional collaboration with designers, developers, and leadership",
    ],
  },
];

export const culturePrinciples: CulturePrinciple[] = [
  {
    title: "Learn by Building",
    description: "Gain experience by working on real projects.",
  },
  {
    title: "Take Ownership",
    description: "Your ideas and contributions matter.",
  },
  {
    title: "Experiment & Innovate",
    description: "Explore technologies and new approaches.",
  },
  {
    title: "Grow Together",
    description: "Learn from teammates and help others improve.",
  },
];
