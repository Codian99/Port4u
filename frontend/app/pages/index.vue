<script setup lang="ts">
import { about } from '~/data/about'
import { experiences } from '~/data/experience'

const siteUrl = useRuntimeConfig().public.siteUrl
useSeo({ title: about.name + ' · ' + about.title, description: about.tagline })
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
        name: about.name,
        jobTitle: about.title,
        url: siteUrl,
        sameAs: [about.social.github],
      }),
    },
  ],
})
useProfileStore().$patch({ about, experience: experiences })
</script>

<template>
  <div>
    <HeroSection />
    <ProjectsSection />
    <section id="about" class="band">
      <div class="wrap split">
        <div>
          <p class="kicker">About</p>
          <h2 class="display">What I build and maintain.</h2>
        </div>
        <div class="bio">
          <p class="lead">
            I’m Francis Ian. My work spans WordPress development, website maintenance and web
            applications.
          </p>
          <p class="lead">
            Troubleshooting and migrations shape how I build. I think about who will maintain a
            site, how it will be deployed and how to recover it when something breaks.
          </p>
        </div>
      </div>
      <LazySkillsSection hydrate-on-visible />
    </section>
    <section id="experience" class="band">
      <div class="wrap split">
        <div>
          <p class="kicker">Experience</p>
          <h2 class="display">Professional work.</h2>
        </div>
        <LazyAppTimeline hydrate-on-visible :items="experiences" />
      </div>
    </section>
    <LazyContactSection hydrate-on-visible />
  </div>
</template>

<style scoped>
#about {
  background: var(--color-surface);
}
.bio {
  display: grid;
  gap: 1.25rem;
  align-content: center;
}
</style>
