<script setup lang="ts">
import { projects } from '~/data/projects'
const filter = ref('All')
const filters = ['All', ...new Set(projects.flatMap((p) => p.technologies))]
const visible = computed(() =>
  projects.filter((p) => filter.value === 'All' || p.technologies.includes(filter.value))
)
</script>
<template>
  <section id="projects" class="band">
    <div class="wrap">
      <div v-reveal class="rise">
        <p class="kicker">Portfolio</p>
        <h2 class="display">
          Selected work
          <sup>{{ projects.length }}</sup>
        </h2>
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
          @click="filter = tech"
        >
          {{ tech }}
        </button>
      </div>
      <span class="sr-only" aria-live="polite">{{ visible.length }} matching projects</span>
      <div class="works">
        <ProjectCard v-for="project in visible" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>
<style scoped>
sup {
  font: 400 0.33em monospace;
  color: var(--accent);
  letter-spacing: 0;
  margin-left: 0.5em;
  vertical-align: top;
  top: 0.25em;
}
.filters {
  margin: 36px 0 44px;
}
.filters button {
  border: 1px solid var(--color-border);
  border-radius: 30px;
  font-size: 14px;
  padding: 10px 17px;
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px 4%;
}
@media (min-width: 901px) {
  .works article:nth-child(even) {
    transform: translateY(50px);
  }
}
@media (max-width: 760px) {
  .works {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .filters button {
    font-size: 13px;
    padding: 8px 13px;
  }
  .filters {
    margin: 28px 0;
  }
}
</style>
