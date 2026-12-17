import type { Ref } from 'vue'
import { createSharedComposable } from '@vueuse/core'

export function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value))
}

type SceneRenderer = (element: HTMLElement, bounds: DOMRect, viewportHeight: number) => void

// The homepage shares one scroll listener and reads all visible bounds before painting.
const useSceneClock = createSharedComposable(() => {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const active = new Map<HTMLElement, SceneRenderer>()
  let frame = 0

  function paint() {
    frame = 0
    if (reduced.value) return
    const height = window.innerHeight
    const scenes = Array.from(active, ([element, render]) => ({
      element,
      render,
      bounds: element.getBoundingClientRect(),
    }))
    for (const { element, render, bounds } of scenes) render(element, bounds, height)
  }

  function schedule() {
    if (active.size && !frame && !reduced.value) frame = requestAnimationFrame(paint)
  }

  useEventListener('resize', schedule)
  useEventListener('scroll', schedule, { passive: true })
  watch(reduced, schedule)
  onScopeDispose(() => cancelAnimationFrame(frame))
  return { active, schedule }
})

export function useScene(target: Ref<HTMLElement | undefined>, render: SceneRenderer) {
  const { active, schedule } = useSceneClock()
  useIntersectionObserver(
    target,
    ([entry]) => {
      const element = target.value
      if (!element || !entry) return
      element.classList.toggle('in-view', entry.isIntersecting)
      if (entry.isIntersecting) active.set(element, render)
      else active.delete(element)
      schedule()
    },
    { rootMargin: '80px' }
  )
  useResizeObserver(target, schedule)
  onBeforeUnmount(() => {
    if (target.value) active.delete(target.value)
  })
  return schedule
}
