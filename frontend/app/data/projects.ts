import type { Project } from '../types/portfolio'

export const projects: (Project & {
  category: string
  statusLabel: string
  role: string
  lessons: string
})[] = [
  {
    id: 7,
    title: 'Port4u',
    slug: 'port4u',
    category: 'Web application',
    statusLabel: 'Personal project · Published',
    role: 'I built and maintain the Nuxt frontend, the Laravel API and this portfolio’s deployment.',
    summary: 'A personal portfolio with a server-rendered Nuxt frontend and a Laravel contact API.',
    description:
      'Nuxt renders the profile and case study from versioned content. The contact form sends JSON to a same-origin server route that forwards requests to Laravel. Laravel validates the submission, rate-limits requests and stores accepted messages in the database.',
    lessons:
      'Keeping portfolio content in the frontend lets the site render independently of the contact backend. The form offers an email draft when it cannot confirm delivery.',
    thumbnail: '/images/port4u-preview.webp',
    github_url: 'https://github.com/Codian99/Port4u',
    live_url: 'https://port4u.vercel.app/',
    featured: true,
    technologies: ['Nuxt', 'Vue', 'TypeScript', 'Tailwind CSS', 'Laravel'],
    gallery: [],
    challenges: [
      'Keep the portfolio readable when the backend is unavailable.',
      'Preserve keyboard navigation and reduced-motion support alongside scroll-driven visuals.',
    ],
    features: [
      'Server-rendered pages and project metadata',
      'Native scroll effects with a reduced-motion layout',
      'Contact validation, rate limiting and delivery feedback',
    ],
    published_at: null,
  },
]
