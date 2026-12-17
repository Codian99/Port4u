import type { SkillCategory } from '../types/portfolio'

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    slug: 'wordpress',
    name: 'WordPress Development',
    icon: 'simple-icons:wordpress',
    skills: [
      { id: 1, name: 'Custom themes and plugins', icon: 'lucide:puzzle' },
      { id: 2, name: 'WooCommerce', icon: 'lucide:shopping-bag' },
      { id: 3, name: 'Maintenance and troubleshooting', icon: 'lucide:wrench' },
      { id: 4, name: 'Caching and asset optimization', icon: 'lucide:gauge' },
    ],
  },
  {
    id: 2,
    slug: 'web-development',
    name: 'Web Application Development',
    icon: 'lucide:code',
    skills: [
      { id: 5, name: 'PHP and Laravel', icon: 'simple-icons:php' },
      { id: 6, name: 'JavaScript and TypeScript', icon: 'devicon:javascript' },
      { id: 7, name: 'Vue and Nuxt', icon: 'devicon:vuejs' },
      { id: 8, name: 'HTML, CSS and Tailwind CSS', icon: 'devicon:tailwindcss' },
    ],
  },
  {
    id: 3,
    slug: 'infrastructure',
    name: 'Infrastructure & Maintenance',
    icon: 'lucide:server',
    skills: [
      { id: 9, name: 'Linux, cPanel and WHM', icon: 'simple-icons:linux' },
      { id: 10, name: 'Nginx and Apache', icon: 'devicon:nginx' },
      { id: 11, name: 'Migrations, DNS and SSL', icon: 'lucide:arrow-left-right' },
      { id: 12, name: 'Backups and recovery', icon: 'lucide:hard-drive' },
    ],
  },
  {
    id: 4,
    slug: 'integrations',
    name: 'Databases & Integrations',
    icon: 'devicon:mysql',
    skills: [
      { id: 13, name: 'MySQL and MariaDB', icon: 'devicon:mysql' },
      { id: 14, name: 'REST APIs', icon: 'lucide:network' },
      { id: 15, name: 'Payment and shipping integrations', icon: 'lucide:credit-card' },
    ],
  },
  {
    id: 5,
    slug: 'workflow',
    name: 'Development Workflow',
    icon: 'devicon:git',
    skills: [
      { id: 16, name: 'Git and GitHub', icon: 'devicon:git' },
      { id: 17, name: 'Composer and WP-CLI', icon: 'lucide:square-terminal' },
      { id: 18, name: 'Docker, debugging and deployment', icon: 'lucide:package-open' },
    ],
  },
]
