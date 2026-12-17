<script setup lang="ts">
import type { ExperienceItem } from '~/types/portfolio'
defineProps<{ items: ExperienceItem[] }>()
const timeline = ref<HTMLElement>()
useScene(timeline, (element, bounds, height) => {
  element.style.setProperty(
    '--line',
    String(clampProgress((height * 0.8 - bounds.top) / bounds.height))
  )
})
</script>
<template>
  <ol ref="timeline">
    <li v-for="job in items" :key="job.id">
      <p class="date">
        <span v-if="job.start_date">
          {{ job.start_date.slice(0, 4) }}{{ job.current ? ' – Present' : '' }} ·
        </span>
        <a v-if="job.company_url" :href="job.company_url">
          {{ job.company }}
          <Icon name="lucide:arrow-up-right" aria-hidden="true" />
        </a>
        <span v-else>{{ job.company }}</span>
      </p>
      <h3>{{ job.role }}</h3>
      <p class="lead">{{ job.description }}</p>
    </li>
  </ol>
</template>
<style scoped>
ol {
  position: relative;
  border-left: 1px solid var(--color-border-strong);
}
ol:before {
  content: '';
  position: absolute;
  inset: 0 auto 0 -1px;
  width: 1px;
  transform: scaleY(var(--line, 1));
  transform-origin: top;
  background: var(--accent);
}
li {
  padding: 1rem 0 1.7rem clamp(20px, 4vw, 56px);
}
.date {
  font-size: 14px;
  color: var(--color-muted);
}
.date a:hover {
  color: var(--accent);
}
h3 {
  font-size: clamp(24px, 3.3vw, 48px);
  letter-spacing: -0.05em;
  line-height: 1.08;
  margin: 12px 0 18px;
}
@media (prefers-reduced-motion: reduce) {
  ol:before {
    transform: none;
  }
}
</style>
