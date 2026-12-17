<script setup lang="ts">
import { projects } from '~/data/projects'
const filter = ref('All')
const filters = ['All', ...new Set(projects.flatMap((p) => p.technologies))]
const visible = computed(() =>
  projects.filter((p) => filter.value === 'All' || p.technologies.includes(filter.value))
)
const desktop = useMediaQuery(
  '(min-width: 1024px) and (min-height: 740px) and (pointer:fine) and (prefers-reduced-motion:no-preference)'
)
const ready = useMounted()
const pinned = computed(() => ready.value && desktop.value && visible.value.length > 1)
const scene = ref<HTMLElement>()
const track = ref<HTMLElement>()
const current = ref(0)
const schedule = useScene(scene, (el, box, height) => {
  if (!pinned.value || !track.value) return
  const fraction = clampProgress(-box.top / (box.height - height))
  // Let each project rest fully in view at both ends of each scroll interval.
  const step = fraction * (visible.value.length - 1)
  const start = Math.floor(step)
  const transition = clampProgress((step - start - 0.12) / 0.76)
  const position = start + transition * transition * (3 - 2 * transition)
  current.value = Math.round(position)
  track.value.style.transform = 'translate3d(' + -100 * position + '%,0,0)'
  el.style.setProperty('--progress', String(fraction))
  Array.from(track.value.children).forEach((slide, i) => {
    const offset = Math.min(1, Math.max(-1, i - position))
    const node = slide as HTMLElement
    if (node.style.getPropertyValue('--offset') === String(offset)) return
    node.style.setProperty('--offset', String(offset))
    node.style.setProperty('--distance', String(Math.abs(offset)))
  })
})
function jump(index: number, instant = false) {
  if (!pinned.value || !scene.value) return
  const box = scene.value.getBoundingClientRect()
  const start = window.scrollY + box.top
  const step = (box.height - innerHeight) / (visible.value.length - 1)
  window.scrollTo({ top: start + index * step, behavior: instant ? 'instant' : 'smooth' })
}
function select(tech: string) {
  if (filter.value === tech) return
  const top = scene.value?.getBoundingClientRect().top ?? 0
  if (pinned.value && top < 0) window.scrollBy({ top, behavior: 'instant' })
  filter.value = tech
  current.value = 0
  nextTick(schedule)
}
function focusSlide(event: FocusEvent, index: number) {
  if (pinned.value && (event.target as HTMLElement).matches(':focus-visible')) jump(index, true)
}
watch(pinned, () => {
  current.value = 0
  nextTick(schedule)
})
</script>
<template>
  <section id="projects" ref="scene" :class="{ pinned }" :style="{ '--steps': visible.length - 1 }">
    <div class="stage">
      <div class="wrap">
        <div class="headline">
          <h2 class="display">
            Selected work<span>.</span>
          </h2>
          <div v-if="pinned" class="controls">
            <span class="counter" aria-live="polite">
              {{ String(current + 1).padStart(2, '0') }} /
              {{ String(visible.length).padStart(2, '0') }}
            </span>
            <button
              class="circle"
              aria-label="Previous project"
              :disabled="!current"
              @click="jump(current - 1)"
            >
              <Icon name="lucide:arrow-left" />
            </button>
            <button
              class="circle"
              aria-label="Next project"
              :disabled="current === visible.length - 1"
              @click="jump(current + 1)"
            >
              <Icon name="lucide:arrow-right" />
            </button>
          </div>
        </div>
        <div
          class="filters flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by technology"
        >
          <button
            v-for="tech in filters"
            :key="tech"
            :aria-pressed="filter === tech"
            @click="select(tech)"
          >
            {{ tech }}
          </button>
        </div>
        <span class="sr-only" aria-live="polite">{{ visible.length }} matching projects</span>
        <div class="window">
          <div ref="track" class="works">
            <ProjectCard
              v-for="(project, i) in visible"
              :key="project.slug"
              :project="project"
              :horizontal="pinned"
              @focusin="focusSlide($event, i)"
            />
          </div>
        </div>
        <div v-if="pinned" class="meter"><span /></div>
      </div>
    </div>
  </section>
</template>
<style scoped>
section {
  --progress: 0;
  --steps: 0;
}
.stage {
  padding-block: clamp(72px, 8vw, 140px);
}
.headline,
.controls {
  display: flex;
  align-items: center;
  gap: 12px;
}
.headline {
  justify-content: space-between;
}
.display span {
  color: var(--accent);
}
.counter {
  font: 14px monospace;
  letter-spacing: 0.08em;
  margin-right: 15px;
}
button:disabled {
  opacity: 0.32;
  cursor: default;
}
.filters {
  margin: 32px 0 44px;
}
.filters button {
  border: 1px solid var(--color-border);
  border-radius: 30px;
  font-size: 14px;
  padding: 9px 15px;
  transition: 0.25s;
}
.filters button:hover {
  border-color: var(--accent);
}
.filters [aria-pressed='true'] {
  background: var(--color-text);
  color: var(--color-bg);
}
.works {
  display: grid;
  gap: 72px;
}
section:not(.pinned) .works {
  transform: none !important;
}
.pinned {
  height: calc(100vh + var(--steps) * 85vh);
}
.pinned .stage {
  position: sticky;
  top: var(--header);
  height: calc(100vh - var(--header));
  display: flex;
  align-items: center;
  padding: 0;
  background: color-mix(in srgb, var(--color-bg), var(--color-surface) calc(var(--progress) * 85%));
}
.pinned .display {
  font-size: min(5vw, 8vh);
}
.pinned .filters {
  margin: clamp(16px, 3vh, 42px) 0 4vh;
}
.pinned .filters button {
  font-size: 13px;
  padding: 8px 13px;
}
.pinned .window {
  overflow: clip;
  overflow-clip-margin: 5px;
}
.pinned .works {
  display: flex;
  gap: 0;
}
.meter {
  margin-top: 5vh;
  height: 2px;
  background: var(--color-border);
}
.meter span {
  display: block;
  height: 100%;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(calc((1 + var(--progress) * var(--steps)) / (var(--steps) + 1)));
}
@media (max-width: 760px) {
  .filters {
    margin: 24px 0 32px;
  }
  .filters button {
    font-size: 13px;
    padding: 8px 12px;
  }
  .works {
    gap: 50px;
  }
}
</style>