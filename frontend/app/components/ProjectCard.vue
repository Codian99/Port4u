<script setup lang="ts">
import type { Project } from '~/types/portfolio'
const projectIcons: Record<string, string> = {
  'custom-wordpress-plugin': 'lucide:puzzle',
  'woocommerce-store-development': 'lucide:shopping-cart',
  'wordpress-malware-scanner': 'lucide:shield-check',
  'website-migration-project': 'lucide:arrow-left-right',
  'wordpress-performance-optimization': 'lucide:gauge',
  'hosting-server-management': 'lucide:server',
}
const technologies: Record<string, string> = {
  WordPress: 'simple-icons:wordpress',
  PHP: 'simple-icons:php',
  MySQL: 'devicon:mysql',
  'WP-CLI': 'lucide:square-terminal',
  WooCommerce: 'lucide:shopping-bag',
  cPanel: 'simple-icons:cpanel',
  Linux: 'simple-icons:linux',
  DNS: 'lucide:network',
  Nginx: 'devicon:nginx',
  SSL: 'lucide:lock',
}
defineProps<{ project: Project; horizontal: boolean }>()
const more = ref(false)
const reduced = usePreferredReducedMotion()
function tilt(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || reduced.value !== 'no-preference') return
  const el = e.currentTarget as HTMLElement
  const box = el.getBoundingClientRect()
  el.style.setProperty('--pitch', (0.5 - (e.clientY - box.top) / box.height) * 6 + 'deg')
  el.style.setProperty('--yaw', ((e.clientX - box.left) / box.width - 0.5) * 6 + 'deg')
}
function reset(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  el.style.removeProperty('--pitch')
  el.style.removeProperty('--yaw')
}
</script>
<template>
  <article v-reveal :class="{ slide: horizontal }">
    <NuxtLink
      class="poster block"
      :to="'/projects/' + project.slug"
      :aria-label="'View ' + project.title"
      @pointermove="tilt"
      @pointerleave="reset"
    >
      <div class="frame">
        <IconOrbit
          :center="projectIcons[project.slug] || 'lucide:code'"
          :icons="project.technologies.map((tech) => technologies[tech] || 'lucide:code')"
        />
      </div>
    </NuxtLink>
    <div class="story">
      <h3>
        <NuxtLink :to="'/projects/' + project.slug">{{ project.title }}</NuxtLink>
      </h3>
      <div class="copy">
        <div v-if="!horizontal || !more">
          <p class="lead">{{ project.summary }}</p>
          <ul class="chips mt-5">
            <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
          </ul>
        </div>
        <div
          :id="'details-' + project.id"
          :class="{ unfold: !horizontal, shown: more }"
          :hidden="horizontal && !more"
          :inert="!more"
        >
          <div>
            <ul class="list-disc pl-5 leading-7" :class="{ 'mt-4': !horizontal }">
              <li v-for="item in project.features" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="links">
        <NuxtLink :to="'/projects/' + project.slug" class="pill">
          Case study
          <Icon name="lucide:arrow-up-right" size="17" />
        </NuxtLink>
        <button
          :aria-expanded="more"
          :aria-controls="'details-' + project.id"
          class="inline-flex items-center gap-2 py-3 text-sm"
          @click="more = !more"
        >
          {{ more ? 'Close' : 'Details' }}
          <Icon :name="more ? 'lucide:minus' : 'lucide:plus'" />
        </button>
      </div>
    </div>
  </article>
</template>
<style scoped>
article {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  align-items: center;
  gap: 6%;
  min-width: 0;
}
.slide {
  flex: 0 0 100%;
  padding: 5px;
  --distance: 0;
  --offset: 0;
  opacity: clamp(0, 1.4 - var(--distance) * 1.5, 1);
}
.slide .poster {
  transform: translateX(calc(var(--offset) * 9%)) scale(calc(1 - var(--distance) * 0.09));
}
.frame {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  transform: perspective(1100px) rotateX(var(--pitch, 0deg)) rotateY(var(--yaw, 0deg));
  transition:
    scale 0.4s var(--ease),
    transform 0.45s var(--ease),
    clip-path 0.7s var(--ease);
}
.slide .frame {
  transition:
    transform 0.45s var(--ease),
    scale 0.4s var(--ease);
  clip-path: inset(0 calc(var(--distance) * 16%) round 16px);
}
.frame {
  display: flex;
  align-items: center;
  padding: 46px 0;
  --angle: calc(var(--offset, 0) * 65deg);
}
@media (prefers-reduced-motion: no-preference) {
  .poster:hover .frame {
    scale: 1.035;
  }
}
h3 {
  font-size: clamp(32px, 3.35vw, 66px);
  font-weight: 570;
  line-height: 1.06;
  letter-spacing: -0.055em;
  overflow-wrap: anywhere;
}
.slide h3 {
  transform: translateX(calc(var(--offset) * -12%));
  font-size: min(3.4vw, 5.8vh, 62px);
}
.copy {
  margin: 22px 0 28px;
}
.slide .copy {
  opacity: clamp(0.23, 1 - var(--distance) * 1.4, 1);
  transform: translateY(calc(var(--distance) * 35px));
  min-height: 123px;
}
.lead {
  font-size: clamp(16px, 1.2vw, 20px);
}
.links {
  display: flex;
  align-items: center;
  gap: 24px;
}
.links .pill {
  min-height: 46px;
  font-size: 14px;
}
h3 a:hover,
button:hover {
  color: var(--accent);
}
@media (prefers-reduced-motion: no-preference) {
  article:not(.slide) .frame {
    clip-path: inset(0 round 16px);
  }
  article.pending-reveal:not(.slide):not(:focus-within) .frame {
    clip-path: inset(0 0 65% round 16px);
  }
}
@media (max-width: 860px) {
  .story {
    min-width: 0;
  }
  .links {
    gap: 15px;
  }
}
@media (max-width: 860px) {
  article {
    grid-template-columns: 1fr;
    gap: 26px;
  }
  .copy {
    margin: 15px 0 20px;
  }
}
</style>
