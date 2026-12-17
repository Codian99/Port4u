<script setup lang="ts">
import { projects } from '~/data/projects'
definePageMeta({ key: (route) => route.path })

const route = useRoute()
const project = projects.find((item) => item.slug === route.params.slug)
if (!project)
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })

useSeo({
  title: project.title + ' case study',
  description: project.summary,
  image: project.thumbnail,
  type: 'article',
})
</script>

<template>
  <article class="wrap study">
    <NuxtLink to="/#projects" class="kicker">Selected work</NuxtLink>
    <div class="split">
      <div>
        <p class="category">{{ project.category }} / {{ project.statusLabel }}</p>
        <h1 class="display">{{ project.title }}</h1>
        <p class="lead">{{ project.summary }}</p>
        <ul class="chips">
          <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
        </ul>
        <div class="flex flex-wrap gap-3">
          <a v-if="project.github_url" :href="project.github_url" class="pill">
            Source code
            <Icon name="lucide:arrow-up-right" size="16" />
          </a>
          <a v-if="project.live_url" :href="project.live_url" class="pill">
            Live site
            <Icon name="lucide:arrow-up-right" size="16" />
          </a>
        </div>
      </div>
      <figure>
        <img
          :src="project.thumbnail"
          width="1200"
          height="750"
          alt="The Port4u homepage with an editorial headline over a monochrome alpine valley"
        >
        <figcaption>Screenshot of the Port4u homepage.</figcaption>
      </figure>
    </div>
    <div class="notes">
      <section>
        <h2>My role</h2>
        <p class="lead">{{ project.role }}</p>
      </section>
      <section>
        <h2>Technical challenges</h2>
        <ul class="list-disc pl-5 lead">
          <li v-for="item in project.challenges" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <h2>Implementation</h2>
        <p class="lead">{{ project.description }}</p>
      </section>
      <section>
        <h2>Deliverables</h2>
        <ul class="list-disc pl-5 lead">
          <li v-for="item in project.features" :key="item">{{ item }}</li>
        </ul>
      </section>
      <section>
        <h2>Trade-offs</h2>
        <p class="lead">{{ project.lessons }}</p>
      </section>
    </div>
    <NuxtLink to="/#contact" class="pill">
      Get in touch
      <Icon name="lucide:arrow-up-right" size="16" />
    </NuxtLink>
  </article>
</template>

<style scoped>
.study {
  padding-block: clamp(110px, 15vh, 190px) 90px;
}
.category,
figcaption {
  font-size: 13px;
  color: var(--color-muted);
}
h1 {
  margin: 12px 0 20px;
}
.chips {
  margin: 24px 0;
}
figure {
  align-self: center;
}
img {
  width: 100%;
  height: auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 12px;
}
figcaption {
  margin-top: 10px;
}
.notes {
  max-width: 76ch;
  margin: clamp(40px, 7vw, 110px) 0 34px;
}
.notes section {
  border-top: 1px solid var(--color-border);
  padding-block: 22px;
}
h2 {
  font-size: clamp(23px, 2.6vw, 38px);
  letter-spacing: -0.05em;
  margin-bottom: 8px;
}
</style>