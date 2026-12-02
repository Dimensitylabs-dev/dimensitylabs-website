export const SERVICES = [
  {
    title: 'Web & Mobile Development',
    body: 'Native iOS, Android, and responsive web apps, from local hospitality websites to complete product platforms with clean architecture.',
    covers: [
      'Native iOS apps',
      'Native Android apps',
      'Responsive web apps',
      'From hospitality websites to full product platforms',
      'Clean architecture',
    ],
  },
  {
    title: 'AI Integration & Automation',
    body: 'Production RAG systems, AI agents and intelligent automation with guardrails, citations, refusal behaviour and evaluations.',
    covers: [
      'Production RAG systems',
      'AI agents',
      'Intelligent automation',
      'Guardrails and citations',
      'Refusal behaviour',
      'Evaluations',
    ],
  },
  {
    title: 'Design & UX Strategy',
    body: 'User research, prototypes and design systems connected to conversion, clarity and engineering.',
    covers: [
      'User research',
      'Prototypes',
      'Design systems',
      'Conversion and clarity',
      'Designed with engineering, not handed to it',
    ],
  },
  {
    title: 'Digital Transformation',
    body: 'Legacy modernisation, cloud migration, API architecture and platform modernisation.',
    covers: ['Legacy modernisation', 'Cloud migration', 'API architecture', 'Platform modernisation'],
  },
]

export const PROCESS = [
  {
    title: 'Discovery & Strategy',
    points: [
      'Understand the business vision.',
      'Research users and market.',
      'Define technical requirements.',
      'Establish project scope and timelines.',
    ],
  },
  {
    title: 'Design & Development',
    points: [
      'Create wireframes and prototypes.',
      'Develop the visual system.',
      'Plan the architecture.',
      'Build through iterative development.',
    ],
  },
  {
    title: 'Launch & Support',
    points: [
      'Testing and quality assurance.',
      'Code reviews.',
      'Deployment.',
      'Post-launch maintenance and support.',
    ],
  },
]

export const STACK: [string, string][] = [
  ['Frontend', 'React'],
  ['Frontend', 'Next.js'],
  ['Frontend', 'TypeScript'],
  ['Backend', 'Node.js'],
  ['Database', 'PostgreSQL'],
  ['Infrastructure', 'AWS'],
  ['Deployment', 'Vercel'],
  ['AI', 'OpenAI'],
  ['Payments', 'Stripe'],
  ['Authentication', 'Auth.js'],
  ['API', 'GraphQL'],
  ['Styling', 'Tailwind CSS'],
]

export const INTEGRITY: { title: string; paths: string[]; circles?: [number, number, number][] }[] = [
  { title: 'Data protection', paths: ['M22 5l14 5v10c0 9-6 15-14 19C14 35 8 29 8 20V10z', 'M16 21l4 4 8-8'] },
  {
    title: 'GDPR and CCPA compliance considerations',
    paths: ['M7 22h30M22 7c-6 4-6 26 0 30M22 7c6 4 6 26 0 30'],
    circles: [[22, 22, 15]],
  },
  { title: 'NDA-first approach', paths: ['M12 5h14l7 7v27H12z', 'M26 5v7h7M17 20h10M17 26h10M17 32h6'] },
  { title: 'Intellectual property protection', paths: ['M22 22h16M32 22v6M37 22v5'], circles: [[15, 22, 7]] },
  { title: 'Transparent development', paths: ['M4 22c5-9 11-13 18-13s13 4 18 13c-5 9-11 13-18 13S9 31 4 22z'], circles: [[22, 22, 5]] },
  { title: 'Quality assurance', paths: ['M14 23l6 6 11-12'], circles: [[22, 22, 15]] },
  { title: 'Testing and code review', paths: ['M16 12L6 22l10 10M28 12l10 10-10 10M25 8l-6 28'] },
]
