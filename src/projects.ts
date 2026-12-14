// Every claim here comes from the project's own repository. Edit freely.
// Screenshots: drop `public/<slug>.png` and it replaces the placeholder.

export type Project = {
  slug: string
  name: string
  tag: string
  colour: 'garnet' | 'azul' | 'red' | 'blue' | 'gold'
  summary: string
  parts: [name: string, detail: string][]
  stack: string[]
  live?: string
  code?: string
}

export const projects: Project[] = [
  {
    slug: 'ml-academy',
    name: 'ML Academy',
    tag: 'v1.9.0',
    colour: 'garnet',
    summary:
      'A self-paced course from GCSE maths to neural networks built from scratch. It runs offline: 71 lessons, 519 practice problems and 13 interactive labs.',
    parts: [
      ['Lessons', '71 lessons in six modules, with worked examples and diagrams.'],
      ['Practice', '519 problems with hints, worked solutions and spaced repetition.'],
      ['Labs', 'Change a setting and watch the plots update live.'],
      ['Releases', 'GitHub Actions publishes builds for Windows, macOS and Linux.'],
    ],
    stack: ['Rust'],
    code: 'https://github.com/auraluvsu/ml-academy',
  },
  {
    slug: 'scents4pence',
    name: 'Scents4Pence',
    tag: 'live',
    colour: 'azul',
    summary:
      'An online fragrance shop with card payments through SumUp and shipping through Royal Mail.',
    parts: [
      ['Payment webhook', 'The server completes a paid order even if the buyer closes the tab.'],
      ['Order completion', 'Safe to call repeatedly and concurrently.'],
      ['Hosting', 'The API runs on Google Cloud Run, with Postgres on Supabase.'],
      ['Operator CLI', 'A command-line tool written in Go.'],
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Go', 'SQL', 'PostgreSQL', 'Supabase', 'Google Cloud', 'Prisma', 'Docker'],
    live: 'https://www.scents4pence.com',
  },
  {
    slug: 'ft-services',
    name: 'FT Services',
    tag: 'live',
    colour: 'red',
    summary: 'The website for a forklift sales, hire and servicing business in Hayes.',
    parts: [
      ['Quote form API', 'Input is validated, length-limited and escaped before it is emailed.'],
      ['Spam protection', 'A honeypot field and a per-visitor hourly rate limit.'],
      ['Browser tests', 'Playwright end-to-end tests with axe accessibility checks.'],
    ],
    stack: ['TypeScript', 'React', 'Vercel', 'Playwright'],
    live: 'https://www.ftserviceshayes.com',
  },
  {
    slug: 'polaris',
    name: 'Polaris',
    tag: 'open source',
    colour: 'blue',
    summary: 'An outreach CRM that tracks local prospects from first research to a completed sale.',
    parts: [
      ['Pipeline', 'Six stages, from research through cold call and meetings to sold.'],
      ['Data access', 'Supabase Postgres protected by row-level security.'],
      ['Sign-in', 'Google accounts through Supabase.'],
    ],
    stack: ['TypeScript', 'React', 'SQL', 'PostgreSQL', 'Supabase', 'Vercel'],
    code: 'https://github.com/auraluvsu/polaris',
  },
  {
    slug: 'hart',
    name: 'H’Art of Family',
    tag: 'live',
    colour: 'gold',
    summary: 'A marketing and enquiry site for a parent coaching service.',
    parts: [
      ['Serverless email', 'Functions handle enquiries, newsletter sign-up and unsubscribe.'],
      ['Fail closed', 'Forms refuse to run in production without CAPTCHA and rate limits.'],
      ['Continuous integration', 'Type checks and tests run on every pull request.'],
    ],
    stack: ['TypeScript', 'React', 'Vercel', 'Go'],
    live: 'https://www.hartoffamily.com',
  },
]

// Used by every project, so listed once instead of in each `stack`.
export const shared = ['GitHub Actions', 'Git', 'Neovim']

export const uses = (p: Project, skill: string) => p.stack.includes(skill) || shared.includes(skill)

// Skill names match the names in each project's `stack` or in `shared`.
export const skillGroups: [group: string, skills: string[]][] = [
  ['Languages', ['Rust', 'TypeScript', 'Go', 'Python', 'SQL']],
  ['Backend and cloud', ['Node.js', 'PostgreSQL', 'Prisma', 'Supabase', 'Google Cloud', 'Docker', 'Vercel']],
  ['Frontend', ['React']],
  ['Tooling and testing', ['GitHub Actions', 'Playwright', 'Linux', 'Git', 'Neovim']],
]
