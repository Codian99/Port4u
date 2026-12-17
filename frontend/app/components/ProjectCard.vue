<script setup lang="ts">
import type { projects } from '~/data/projects'
defineProps<{ project: (typeof projects)[number] }>()

const feature = ref<HTMLElement>()
useScene(feature, (element, bounds, height) => {
  const progress = clampProgress((height - bounds.top) / (bounds.height + height))
  element.style.setProperty('--preview-travel', String(progress))
})
</script>

<template>
  <article ref="feature" class="feature">
    <div class="copy">
      <p class="category">{{ project.statusLabel }}</p>
      <h3>{{ project.title }}</h3>
      <p class="lead">{{ project.summary }}</p>
      <ul class="chips">
        <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
      </ul>
      <NuxtLink class="pill" :to="'/projects/' + project.slug">
        Read case study
        <Icon name="lucide:arrow-up-right" size="17" />
      </NuxtLink>
    </div>
    <figure>
      <NuxtLink
        :to="'/projects/' + project.slug"
        class="preview"
        :aria-label="'View the ' + project.title + ' case study'"
      >
        <img
          :src="project.thumbnail"
          width="1200"
          height="750"
          alt="The Port4u homepage with an editorial headline over a monochrome alpine valley"
          loading="lazy"
        >
      </NuxtLink>
      <figcaption>Port4u homepage.</figcaption>
    </figure>
  </article>
</template>

<style scoped>
.feature {
  display: grid;
  grid-template-columns: 0.86fr 1.36fr;
  gap: 6%;
  align-items: center;
  margin-top: clamp(32px, 5.6vw, 82px);
}
h3 {
  font-size: clamp(48px, 6vw, 100px);
  font-weight: 560;
  line-height: 1;
  letter-spacing: -0.075em;
  margin: 12px 0 20px;
}
.category,
figcaption {
  font-size: 13px;
  color: var(--color-muted);
}
.chips {
  margin: 22px 0 28px;
}
.preview {
  display: block;
  overflow: clip;
  border: 1px solid var(--color-border-strong);
  border-radius: 12px;
}
.preview img {
  width: 100%;
  height: auto;
}
figcaption {
  margin-top: 10px;
}
@media (min-width: 900px) and (prefers-reduced-motion: no-preference) {
  .preview img {
    transform: scale(1.045) translateY(calc((var(--preview-travel, 0.5) - 0.5) * 4%));
    transition: scale 0.45s var(--ease);
  }
  .preview:hover img {
    scale: 1.028;
  }
}
@media (max-width: 860px) {
  .feature {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>