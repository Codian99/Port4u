<script setup lang="ts">
import { about } from '~/data/about'
import { experiences } from '~/data/experience'
import { projects } from '~/data/projects'

useSeo({ title: 'Francis Ian — WordPress Developer', description: about.tagline })
useHead({
  link: [
    { rel: 'preload', as: 'image', href: '/images/valley-small.webp', media: '(max-width: 760px)' },
    { rel: 'preload', as: 'image', href: '/images/valley.webp', media: '(min-width: 761px)' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Francis Ian',
        jobTitle: about.title,
        url: useRuntimeConfig().public.siteUrl,
      }),
    },
  ],
})
useProfileStore().$patch({ about, experience: experiences })
const services = [
  {
    title: 'Custom WordPress Websites',
    description:
      'Lightweight custom themes with zero page-builder bloat, built mobile-first and optimised for Core Web Vitals.',
    icon: 'lucide:layout-template',
  },
  {
    title: 'Custom Plugin Development',
    description:
      'Bespoke plugins that extend WordPress exactly how your business needs, written in clean, maintainable code.',
    icon: 'lucide:puzzle',
  },
  {
    title: 'WooCommerce Development',
    description:
      'Online stores with custom product types, flexible shipping rules and a checkout that actually converts.',
    icon: 'lucide:shopping-cart',
  },
  {
    title: 'Website Migrations',
    description:
      'Zero-downtime moves between hosts with careful planning, a rollback plan and post-migration verification.',
    icon: 'lucide:arrow-left-right',
  },
  {
    title: 'Performance Optimization',
    description:
      'Faster load times and better Core Web Vitals through caching, asset optimisation and clean code.',
    icon: 'lucide:gauge',
  },
  {
    title: 'Hosting & Maintenance',
    description:
      'Reliable management of hosting, backups, security updates and monitoring so you can focus on content.',
    icon: 'lucide:server',
  },
]

const related = [
  'woocommerce-store-development',
  'custom-wordpress-plugin',
  'woocommerce-store-development',
  'website-migration-project',
  'wordpress-performance-optimization',
  'hosting-server-management',
]
const profile = ref<HTMLElement>()
useScene(profile, (el, box, height) => {
  const fraction = clampProgress((height - box.top) / (box.height + height))
  el.style.setProperty('--profile', String(fraction))
})
const stats = ref<HTMLElement>()
const totals = [
  { value: projects.length, label: 'Projects shown' },
  { value: experiences.length, label: 'Professional roles' },
]
const progress = ref(1)
const motion = usePreferredReducedMotion()
let frame = 0
const { stop } = useIntersectionObserver(stats, ([entry]) => {
  if (!entry?.isIntersecting) return
  stop()
  if (motion.value !== 'no-preference') return
  const start = performance.now()
  function tick(now: number) {
    progress.value = Math.min(1, Math.max(0, (now - start) / 680))
    if (progress.value < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>
<template>
  <div>
    <HeroSection />
    <ProjectsSection />
    <section id="about" ref="profile" class="band">
      <div class="wrap portrait">
        <div class="pinned-photo">
          <div class="crop">
            <img
              src="/images/studio.webp"
              width="870"
              height="1087"
              loading="lazy"
              alt="Laptop and an orange mug overlooking a misty mountain valley"
            >
          </div>
        </div>
        <div class="bio">
          <p class="kicker">About me</p>
          <h2 class="display">Hi, I’m Francis Ian.</h2>
          <p class="statement">
            I started out fixing WordPress sites. That still shapes the way I build them.
          </p>
          <p v-reveal class="rise lead">
            Working on backups, updates and hacked sites taught me to think about what happens after
            launch. Today I build accessible custom themes, plugins and WooCommerce stores, and manage the
            servers they run on.
          </p>
          <div id="why" v-reveal class="rise">
            <p class="statement">A good site should be easy to live with.</p>
            <p class="lead">
              I keep the code easy to follow, test changes before they go live and explain the
              trade-offs in plain language. I also use Vue and Laravel when a project calls for
              them.
            </p>
          </div>
          <div ref="stats" class="flex gap-12 my-9">
            <div v-for="item in totals" :key="item.label">
              <span aria-hidden="true" class="display">
                {{ Math.round(progress * item.value) }}
              </span>
              <span class="sr-only">{{ item.value }}</span>
              <p class="text-sm mt-2">{{ item.label }}</p>
            </div>
          </div>
          <a class="pill" :href="about.resume_url" download>
            Download résumé
            <Icon name="lucide:download" />
          </a>
        </div>
      </div>
    </section>
    <section id="services" class="band">
      <div class="wrap split">
        <div>
          <p class="kicker">Services</p>
          <h2 class="display">What I do</h2>
        </div>
        <div>
          <div v-for="(service, i) in services" :key="service.title" v-reveal class="service rise">
            <Icon :name="service.icon" size="26" class="mt-1 shrink-0" />
            <div>
              <h3 class="text-xl sm:text-2xl tracking-tight font-medium mb-2">
                {{ service.title }}
              </h3>
              <p class="lead">{{ service.description }}</p>
              <NuxtLink
                class="inline-flex items-center gap-2 text-sm mt-4"
                :to="'/projects/' + related[i]"
              >
                Related work
                <Icon name="lucide:arrow-up-right" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
    <LazySkillsSection hydrate-on-visible />
    <section id="experience" class="band">
      <div class="wrap split">
        <div>
          <p class="kicker">Experience</p>
          <h2 class="display">Career path</h2>
        </div>
        <LazyAppTimeline hydrate-on-visible :items="experiences" />
      </div>
    </section>
    <LazyContactSection hydrate-on-visible />
  </div>
</template>
<style scoped>
#about {
  --profile: 0.5;
  background: var(--color-surface);
}
.portrait {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8%;
  align-items: start;
}
.pinned-photo {
  position: sticky;
  top: 14vh;
}
.crop {
  height: 74vh;
  overflow: hidden;
  clip-path: inset(0 max(0%, calc(20% - var(--profile) * 58%)) 0 0 round 14px);
}
.crop img {
  width: 100%;
  height: 120%;
  object-fit: cover;
  transform: translateY(calc(-16% + var(--profile) * 16%));
}
.statement {
  font-size: clamp(28px, 3.1vw, 56px);
  line-height: 1.18;
  letter-spacing: -0.045em;
  margin: 8vh 0 4vh;
  text-wrap: balance;
}
.bio > .statement {
  opacity: clamp(0.35, var(--profile) * 3.8, 1);
  transform: translateY(max(0px, calc(65px - var(--profile) * 180px)));
}
.bio > .lead {
  margin-bottom: 15vh;
}
.bio .display {
  font-size: clamp(56px, 6vw, 110px);
}
.service a {
  border-bottom: 1px solid transparent;
  transition: border-color 0.25s;
}
.service a:hover {
  border-color: currentColor;
}
@media (min-width: 861px) and (prefers-reduced-motion: no-preference) {
  #services .split > div:first-child,
  #experience .split > div:first-child {
    position: sticky;
    top: 18vh;
    align-self: start;
  }
  .service .iconify {
    transition: transform 0.38s var(--ease);
  }
  .service:hover .iconify {
    transform: rotate(-9deg) scale(1.12);
  }
}
@media (max-width: 860px) {
  .portrait {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .pinned-photo {
    position: relative;
    top: auto;
  }
  .crop {
    height: 50svh;
  }
  .bio > .lead {
    margin-bottom: 60px;
  }
  .statement {
    margin: 36px 0 22px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pinned-photo {
    position: static;
  }
  #about {
    --profile: 0.5 !important;
  }
}

.service {
  padding-block: 28px;
  border-top: 1px solid var(--color-border);
  display: flex;
  gap: 24px;
}
.service > a,
.service > .iconify,
.service a:hover {
  color: var(--accent);
}
.service .lead {
  font-size: 16px;
}
</style>