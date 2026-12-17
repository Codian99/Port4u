<script setup lang="ts">
import type { Project } from '~/types/portfolio'
import { cover, artwork } from '~/data/showcase'
defineProps<{ project: Project }>()
const more = ref(false)
function tilt(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion:reduce)').matches)
    return
  const el = e.currentTarget as HTMLElement
  const box = el.getBoundingClientRect()
  el.style.transform =
    'perspective(900px) rotateY(' +
    ((e.clientX - box.left) / box.width - 0.5) * 6 +
    'deg) rotateX(' +
    (0.5 - (e.clientY - box.top) / box.height) * 6 +
    'deg)'
}
</script>
<template>
  <article v-reveal>
    <NuxtLink :to="'/projects/' + project.slug" class="block">
      <div
        class="frame"
        @pointermove="tilt"
        @pointerleave="($event.currentTarget as HTMLElement).style.transform = ''"
      >
        <img
          width="621"
          height="412"
          :src="cover(project)"
          :alt="artwork[project.slug]?.alt || project.title"
          loading="lazy"
        >
        <span class="pill">
          Case study
          <Icon name="lucide:arrow-up-right" size="18" />
        </span>
      </div>
      <h3>
        {{ project.title }}
        <Icon name="lucide:arrow-up-right" class="shrink-0" />
      </h3>
    </NuxtLink>
    <p class="lead">{{ project.summary }}</p>
    <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
      <ul class="chips">
        <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
      </ul>
      <button
        :aria-expanded="more"
        :aria-controls="'details-' + project.id"
        class="flex items-center gap-2 text-sm py-2"
        @click="more = !more"
      >
        Details
        <Icon :name="more ? 'lucide:minus' : 'lucide:plus'" />
      </button>
    </div>
    <div :id="'details-' + project.id" class="unfold" :class="{ shown: more }" :inert="!more">
      <div>
        <ul class="mt-4 list-disc pl-5 leading-8">
          <li v-for="item in project.features" :key="item">{{ item }}</li>
        </ul>
        <NuxtLink
          class="inline-flex items-center gap-2 mt-5 underline underline-offset-4"
          :to="'/projects/' + project.slug"
        >
          Read case study
          <Icon name="lucide:arrow-right" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>
<style scoped>
.frame {
  position: relative;
  overflow: hidden;
  border-radius: 18px;
  transition:
    transform 0.45s var(--ease),
    clip-path 0.7s var(--ease);
  clip-path: inset(0 round 18px);
}
@media (prefers-reduced-motion: no-preference) {
  .pending-reveal:not(:focus-within) .frame {
    clip-path: inset(0 0 65% round 18px);
  }
}
img {
  width: 100%;
  aspect-ratio: 621/412;
  object-fit: cover;
  transition: transform 0.65s var(--ease);
}
.pill {
  position: absolute;
  bottom: 22px;
  right: 22px;
  min-height: 42px;
  font-size: 14px;
  padding: 0 18px;
  background: #101010;
  color: white;
  transform: translateY(6px);
  opacity: 0;
  transition: 0.3s;
}
a:is(:hover, :focus-visible) img {
  transform: scale(1.055);
}
a:is(:hover, :focus-visible) .pill {
  opacity: 1;
  transform: none;
}
h3 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: clamp(23px, 2vw, 36px);
  font-weight: 560;
  letter-spacing: -0.045em;
  line-height: 1.18;
  margin: 24px 0 12px;
}
a:hover h3 .iconify,
button:hover {
  color: var(--accent);
}
.lead {
  font-size: 16px;
}
</style>
