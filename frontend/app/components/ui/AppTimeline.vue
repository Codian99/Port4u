<script setup lang="ts">
import type { ExperienceItem } from '~/types/portfolio'
defineProps<{ items: ExperienceItem[] }>()
const timeline = ref<HTMLElement>()
useScene(timeline, (el, box, height) =>
  el.style.setProperty('--line', String(clampProgress((height * 0.78 - box.top) / box.height)))
)
const expanded = ref<number | null>(0)
</script>
<template>
  <ol ref="timeline">
    <li v-for="(job, i) in items" :key="job.id" v-reveal class="rise">
      <button
        :aria-expanded="expanded === i"
        :aria-controls="'job-' + job.id"
        @click="expanded = expanded === i ? null : i"
      >
        <span>
          <span class="date">
            {{ job.start_date?.slice(0, 4) }}{{ job.current ? ' — Present' : '' }} ·
            {{ job.company }}
          </span>
          <span class="block mt-2 text-xl sm:text-2xl font-medium tracking-tight">
            {{ job.role }}
          </span>
        </span>
        <Icon :name="expanded === i ? 'lucide:minus' : 'lucide:plus'" size="22" class="shrink-0" />
      </button>
      <div
        :id="'job-' + job.id"
        class="unfold"
        :class="{ shown: expanded === i }"
        :inert="expanded !== i"
      >
        <div>
          <p class="lead">{{ job.description }}</p>
          <ul class="chips my-5">
            <li v-for="tag in job.technologies" :key="tag">{{ tag }}</li>
          </ul>
          <a v-if="job.company_url" :href="job.company_url" class="mb-5 inline-block">
            {{ job.company }} ↗
          </a>
        </div>
      </div>
    </li>
  </ol>
</template>
<style scoped>
ol {
  position: relative;
}
ol:before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 100%;
  transform: scaleY(var(--line, 1));
  transform-origin: top;
  background: var(--accent);
}
@media (prefers-reduced-motion: reduce) {
  ol:before {
    transform: none;
  }
}
ol > li {
  position: relative;
  padding-left: 32px;
  border-left: 1px solid var(--color-border-strong);
}
ol > li:before {
  content: '';
  position: absolute;
  left: -6px;
  top: 30px;
  width: 11px;
  height: 11px;
  background: var(--accent);
  border-radius: 50%;
}
button {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  gap: 10px;
  padding: 21px 0;
}
button:hover,
.date,
a:hover {
  color: var(--accent);
}
.date {
  font-size: 14px;
}
</style>
