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
    id: "ui-ux-design-intern",
    number: "01",
    title: "UI/UX Design Intern",
    badge: "Internship",
    department: "Design & Product",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Design clear, usable interfaces for web and mobile products, from early user flows to polished screens our developers build from.",
    responsibilities: [
      "Mapping user flows and information architecture",
      "Wireframing and high-fidelity UI design",
      "Building interactive prototypes",
      "Maintaining and extending design systems",
      "Running quick usability checks and acting on feedback",
      "Preparing clean handoffs for developers",
    ],
    requirements:
      "Students or freshers with a portfolio (even small) showing UI or UX work, a good eye for layout and typography, and basic Figma skills.",
    goodToHave: [
      "Figma",
      "Prototyping",
      "Design Systems",
      "User Research",
      "Accessibility Basics",
      "Motion / Micro-interactions",
    ],
    whatYoullLearn: [
      "Taking a product from user problem to shipped interface",
      "Building and using design systems that translate cleanly into code",
      "Working side by side with engineering from the first wireframe",
      "Presenting design decisions to founders and clients",
    ],
  },
  {
    id: "web-designer-intern",
    number: "02",
    title: "Web Designer Intern",
    badge: "Internship",
    department: "Design & Web",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Design fast, good-looking, responsive websites and landing pages for our clients and for Dimensity Labs itself.",
    responsibilities: [
      "Designing website and landing page layouts",
      "Creating responsive designs for desktop, tablet and mobile",
      "Producing visual assets, icons and illustrations for the web",
      "Keeping pages consistent with brand guidelines",
      "Working with developers to get designs built accurately",
      "Improving existing pages for clarity and conversion",
    ],
    requirements:
      "Someone with a strong visual sense, an understanding of web layout and typography, and samples of website or landing page designs.",
    goodToHave: [
      "Figma",
      "Webflow / Framer",
      "HTML & CSS Basics",
      "Responsive Design",
      "Adobe Creative Suite",
      "Motion Design",
    ],
    whatYoullLearn: [
      "Designing high-quality websites for real client launches",
      "Responsive layout, typography and visual hierarchy for the web",
      "How design choices affect speed, SEO and conversion",
      "Collaborating with developers through to a live site",
    ],
  },
  {
    id: "social-media-content-creator-intern",
    number: "03",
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
    number: "04",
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
  {
    id: "seo-strategist-intern",
    number: "06",
    title: "SEO Strategist Intern",
    badge: "Internship",
    department: "Growth & Marketing",
    location: "Remote / Hybrid",
    type: "Internship Track",
    aboutRole:
      "Help our clients' websites and our own get found on Google and AI search, through research, on-page improvements and content strategy.",
    responsibilities: [
      "Keyword and competitor research",
      "On-page SEO: titles, meta descriptions, headings and internal links",
      "Technical SEO checks: speed, indexing, sitemaps and structured data",
      "Planning SEO-led content with the content team",
      "Tracking rankings and traffic and reporting on progress",
      "Keeping up with search and AI search changes",
    ],
    requirements:
      "Students or freshers interested in search and digital growth, comfortable with data and spreadsheets, and curious about how websites rank.",
    goodToHave: [
      "Google Search Console",
      "Google Analytics",
      "Ahrefs / Semrush",
      "Keyword Research",
      "Technical SEO Basics",
      "Content Writing",
    ],
    whatYoullLearn: [
      "End-to-end SEO strategy for real client websites",
      "Technical SEO and structured data on modern web stacks",
      "Optimising content for Google and AI search results",
      "Measuring results and reporting them clearly to clients",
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
