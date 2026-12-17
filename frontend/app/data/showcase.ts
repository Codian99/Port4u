import type { Project } from '~/types/portfolio'
export const artwork: Record<string, { alt: string }> = {
  'custom-wordpress-plugin': { alt: 'Black modular connector on vermilion' },
  'woocommerce-store-development': { alt: 'A reflective silver shopping bag' },
  'wordpress-malware-scanner': { alt: 'A transparent padlock with an orange core' },
  'website-migration-project': { alt: 'Two drives connected by a single data cable' },
  'wordpress-performance-optimization': { alt: 'An analog speedometer with a red needle' },
  'hosting-server-management': { alt: 'Stacked black servers on vermilion' },
}
export function cover(p: Project) {
  return artwork[p.slug] ? '/images/projects/' + p.id + '.webp' : p.thumbnail
}
export function publicLink(url: string | null) {
  return url && /^https?:/.test(url) && !/yourusername|example\.com/.test(url)
}
