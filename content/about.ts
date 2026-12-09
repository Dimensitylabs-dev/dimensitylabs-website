export const PHILOSOPHY = [
  { t: 'Founders and engineering leads work directly on projects.', n: 'The people who scope your product are the people who build it, so nothing gets lost in translation.' },
  { t: 'No unnecessary account-manager layers.', n: 'You talk to the engineers shipping your product, not a relay of go-betweens.' },
  { t: 'No outsourcing or junior-only delivery.', n: 'Experienced engineers own every project from the first call through to launch.' },
  { t: 'Honest timelines and transparent communication.', n: 'We share clear estimates, name the trade-offs early, and tell you straight away when something slips.' },
  { t: 'Production-focused AI and product engineering.', n: 'We build for real users and real operations: tested, monitored, and ready to run beyond the demo.' },
  { t: 'Quality over artificial speed.', n: 'We would rather ship it right than rush a fragile release that costs more to fix later.' },
]

export const FACTS = [
  { t: 'India-based engineering studio.', n: 'Our team is based in India, with Mumbai as home.' },
  { t: 'Remote-first delivery.', n: 'We work as a distributed team, so the best people can work on your product from wherever they are.' },
  { t: 'Direct founder and lead access.', n: 'Reach the people leading your project whenever you need an answer.' },
  { t: 'Asynchronous written updates.', n: 'Clear written progress notes keep everyone aligned without extra meetings.' },
  { t: 'Client timezone overlap by agreement.', n: 'We agree shared working hours that suit your timezone at the start of the engagement.' },
  { t: 'Product and AI engagements across international markets.', n: 'We build for clients beyond India, with delivery shaped around how they operate.' },
]

export const TEAM_POINTS = [
  'Small engineering-focused team.',
  'Direct involvement of founders and leads.',
  'Product engineering expertise.',
  'Modern technology stack.',
  'AI integration capabilities.',
  'Transparent and iterative development.',
]

export const PEOPLE = [
  {
    name: 'Suraj Phirke',
    role: 'Founder & CTO',
    bio: 'Experienced in product strategy, architecture decisions, and what actually matters to users.',
  },
  {
    name: 'James Lewis',
    role: 'Co-founder & CEO',
    bio: 'Drives business growth and client relationships. Ensures every engagement delivers real value and long-term partnership.',
  },
  {
    name: 'Deep Godhani',
    role: 'CFO',
    bio: 'Looks after the finances behind every project: budgets, pricing, contracts and invoicing, so clients know where they stand and the numbers stay honest.',
  },
]

export const CONVICTIONS = [
  {
    label: 'Our Thesis',
    title: 'Build production-ready web, mobile, and AI systems without agency theater.',
    body: 'We connect founders and enterprises directly with the senior engineers shipping their product, backed by transparent timelines, clear trade-offs, and full intellectual property ownership.',
  },
  {
    label: 'Our Craft',
    title: 'Replace sales handoffs and fragile demos with disciplined engineering.',
    body: 'We work asynchronously across time zones with senior-led execution, building AI workflows around verifiable citations, systematic evaluations, and strict operational guardrails.',
  },
  {
    label: 'Our Permanence',
    title: 'Deliver resilient software that teams can own, trust, and scale.',
    body: 'We help growing businesses and industrial operations eliminate manual bottlenecks, avoid vendor lock-in, and move seamlessly from initial architecture to reliable production.',
  },
]

/* Everyone on the team, in the order they roll across the About page. Only leaders carry a bio. */
export const TEAM: readonly { name: string; role: string; lead?: boolean; photo?: string; href?: string; exact?: boolean }[] = [
  { name: 'Suraj Phirke', role: 'Founder & CTO', lead: true, photo: '/images/team/suraj-phirke.jpg' },
  { name: 'James Lewis', role: 'Co-founder & CEO', lead: true, exact: true, photo: '/images/team/james-lewis-2.jpg' },
  { name: 'Deep Godhani', role: 'CFO', lead: true, photo: '/images/team/deep-godhani.jpg' },
  { name: 'Pratham Mewada', role: 'Developer', photo: '/images/team/pratham-mewada.jpg' },
  { name: 'Chinmay Namase', role: 'Business Analyst', photo: '/images/team/chinmay-namase.jpg' },
  { name: 'Mahi Suthar', role: 'Content Associate', photo: '/images/team/mahi-suthar.jpg' },
  { name: 'Mihika Mhatre', role: 'HR Manager', photo: '/images/team/mihika-mhatre.jpg' },
  { name: 'Maitri Bhavsar', role: 'Content Associate', photo: '/images/team/maitri-bhavsar.jpg' },
  { name: 'Rajvi Joshi', role: 'Operations Manager', photo: '/images/team/rajvi-joshi.jpg' },
  { name: 'Soham Sawant', role: 'Automation Engineer', photo: '/images/team/soham-sawant.jpg' },
  { name: 'Anushka Mali', role: 'Business Development Associate', photo: '/images/team/anushka-mali.jpg' },
  { name: 'Siddhi Tiwari', role: 'Content Creation', photo: '/images/team/siddhi-tiwari.jpg' },
]

/* Leadership thoughts shown on the home page. Drafted from what the site already says about how we work: edit the wording freely. */
export const FOUNDER_NOTES: { name: string; role: string; photo: string; thought: string }[] = [
  {
    name: 'Suraj Phirke',
    role: 'Founder & CTO',
    photo: '/images/team/suraj-phirke.jpg',
    thought:
      'Clear decisions early, simple systems your team can own.',
  },
  {
    name: 'James Lewis',
    role: 'Co-founder & CEO',
    photo: '/images/team/james-lewis-2.jpg',
    thought:
      'Honest timelines and long relationships, built on real value.',
  },
  {
    name: 'Deep Godhani',
    role: 'CFO',
    photo: '/images/team/deep-godhani.jpg',
    thought: 'Business is about more than money. Money is how it tells the truth.',
  },
]

/* One line from each team member, rolling on the home page. Shortened from their own words. */
export const TEAM_VOICES: { name: string; role: string; photo: string; quote: string }[] = [
  {
    name: 'Chinmay Namase',
    role: 'Business Analyst',
    photo: '/images/team/chinmay-namase.jpg',
    quote: "Don't compete to be noticed. Build something that cannot be ignored.",
  },
  {
    name: 'Pratham Mewada',
    role: 'Developer',
    photo: '/images/team/pratham-mewada.jpg',
    quote: 'Empty states, loading skeletons, keyboard support: here the last ten percent is part of the job, not optional polish.',
  },
  {
    name: 'Soham Sawant',
    role: 'Automation Engineer',
    photo: '/images/team/soham-sawant.jpg',
    quote: 'Honest timelines give us room to test the edge cases, so issues get caught before a client ever sees them.',
  },
  {
    name: 'Maitri Bhavsar',
    role: 'Content Associate',
    photo: '/images/team/maitri-bhavsar.jpg',
    quote: 'Design and content sit with engineering from the first wireframe, so what we plan is what ships.',
  },
  {
    name: 'Anushka Mali',
    role: 'Business Development Associate',
    photo: '/images/team/anushka-mali.jpg',
    quote: 'We never over-promise to close a deal. When we commit to a timeline, engineering backs it up.',
  },
  {
    name: 'Mihika Mhatre',
    role: 'HR Manager',
    photo: '/images/team/mihika-mhatre.jpg',
    quote: 'Remote-first and async by default: fewer status meetings, more deep work and real ownership.',
  },
  {
    name: 'Rajvi Joshi',
    role: 'Operations Manager',
    photo: '/images/team/rajvi-joshi.jpg',
    quote: 'Our agreements are plain: clear IP ownership, clear deliverables, and terms a founder can sign without a translator.',
  },
  {
    name: 'Mahi Suthar',
    role: 'Content Associate',
    photo: '/images/team/mahi-suthar.jpg',
    quote: 'We cut the buzzwords until a busy founder can see in ten seconds what a system does and where its limits are.',
  },
  {
    name: 'Siddhi Tiwari',
    role: 'Content Creation',
    photo: '/images/team/siddhi-tiwari.jpg',
    quote: 'Our case studies tell what broke, how we fixed it, and what changed for the client. No dressed-up numbers.',
  },
]
