export default defineNuxtPlugin(({ vueApp }) => {
  // Share one observer across sections. Keep server-rendered content visible without JS.
  const observer =
    import.meta.client && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.remove('pending-reveal')
                observer?.unobserve(entry.target)
              }
            }
          },
          { rootMargin: '0px 0px 40px' }
        )
      : null
  vueApp.directive('reveal', {
    mounted(el: HTMLElement) {
      if (observer) {
        el.classList.add('pending-reveal')
        observer.observe(el)
      }
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    },
  })
  vueApp.directive('magnet', {
    mounted(el: HTMLElement) {
      if (
        !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
          .matches
      )
        return
      el.onpointermove = (e) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          el.style.translate = ''
          return
        }
        const box = el.getBoundingClientRect()
        el.style.translate =
          (e.clientX - box.left - box.width / 2) * 0.09 +
          'px ' +
          (e.clientY - box.top - box.height / 2) * 0.18 +
          'px'
      }
      el.onpointerleave = () => {
        el.style.translate = ''
      }
    },
    unmounted(el: HTMLElement) {
      el.onpointermove = el.onpointerleave = null
    },
  })
})