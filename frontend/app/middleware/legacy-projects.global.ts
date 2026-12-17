import { legacyProjectSections } from '~/data/legacy-projects'

export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.startsWith('/projects/') || typeof to.params.slug !== 'string') return
  const slug = to.params.slug
  if (Object.hasOwn(legacyProjectSections, slug)) {
    return navigateTo('/#' + legacyProjectSections[slug], { redirectCode: 302 })
  }
})
