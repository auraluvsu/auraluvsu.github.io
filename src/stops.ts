import { projects, type Project } from './projects'

export type Stop = {
  id: string
  date: string // at most 8 characters: it is shown on flap squares
  kind: 'College' | 'Study' | 'Work' | 'Project' | 'Current'
  title: string
  text: string
  more?: string[] // extra context: one string per paragraph
  colour: Project['colour']
  slug?: string // links the stop to its row on the board
}

// Project dates are the first commit in each repository.
const project = (slug: string, date: string, text: string, more?: string[]): Stop => {
  const p = projects.find((x) => x.slug === slug)!
  return { id: slug, slug, date, kind: 'Project', title: p.name, text, more, colour: p.colour }
}

// Oldest first: the track runs downwards.
export const stops: Stop[] = [
  {
    id: 'hruc',
    date: '2023-25',
    kind: 'College',
    title: 'HRUC, Twickenham',
    text: 'BTEC Level 2 Extended Certificate in Information and Creative Technology (Merit, Merit).',
    more: [
      'Learned basic website design with HTML, CSS and JavaScript, plus lower-level concepts such as counting and spelling in bits and bytes, and basic Cisco networking.',
    ],
    colour: 'blue',
  },
  {
    id: 'study',
    date: '2023-NOW',
    kind: 'Study',
    title: 'Independent computer science study',
    text: 'Data structures and algorithms, linear algebra, calculus, concurrency, computer architecture, and systems programming in Rust and Go.',
    colour: 'gold',
  },
  {
    id: 'upscope',
    date: 'SEP 2025',
    kind: 'Work',
    title: 'Junior Software Engineer, Upscope',
    text: 'Maintained and shipped backend services and REST APIs for a real-time co-browsing platform integrated with Salesforce, in Node.js, TypeScript and PostgreSQL. September to December 2025, London.',
    colour: 'red',
  },
  project(
    'scents4pence',
    'OCT 2025',
    'An online fragrance shop with real users, a responsive layout, card payments through SumUp and shipping through Royal Mail.',
    [
      'The full store was built with React, Node.js, TypeScript, Prisma, PostgreSQL, Supabase, Google Cloud, Docker and Go.',
      'Developed from October 2025 to March 2026, with ongoing maintenance.',
    ],
  ),
  {
    id: 'freelance',
    date: 'JAN 2026',
    kind: 'Work',
    title: 'Freelance software engineer',
    text: 'Started working for myself, building and maintaining full-stack web applications, backend systems, databases, API integrations and custom CRMs for commercial clients.',
    colour: 'garnet',
  },
  project(
    'hart',
    'MAR 2026',
    'A responsive landing page with booking and enquiry pages for a family counsellor starting his own practice.',
    ['Built with React, TypeScript, Go and Vercel.'],
  ),
  project(
    'polaris',
    'OCT 2026',
    'A custom outreach CRM that tracks local prospects from first research to completed sale, and manages ongoing client needs and services.',
  ),
  project(
    'ft-services',
    'NOV 2026',
    'A responsive, multi-page website showing the services and products of FT Services, a forklift and trucking company that has been successful for over 30 years.',
    ['Built with React, TypeScript and Vercel.'],
  ),
  project(
    'ml-academy',
    'NOV 2026',
    'I created ML Academy to take myself from my current level of maths all the way to understanding machine learning.',
    [
      'The aim is to build statistical models and do data analysis on future projects, and to have a shot at the machine learning engineering space.',
    ],
  ),
  {
    id: 'now',
    date: 'NOW',
    kind: 'Current',
    title: 'What I’m building now',
    text: 'Building more B2B SaaS products and tools than ever before, including Flow (coming soon).',
    colour: 'blue',
  },
]
