<script setup lang="ts">
import { projects } from '~/data/projects'
import { cover, artwork, publicLink } from '~/data/showcase'
definePageMeta({ key: (route) => route.path })
const route = useRoute()
const index = projects.findIndex((item) => item.slug === route.params.slug)
const project = projects[index]
if (!project)
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
const next = projects[(index + 1) % projects.length]
const images = [...new Set([cover(project), ...project.gallery])]
const slide = ref(0)
function move(delta: number) {
  slide.value = (slide.value + delta + images.length) % images.length
}
useSeo({
  title: project.title,
  description: project.summary,
  image: cover(project),
  type: 'article',
})
</script>
<template>
  <article class="wrap study">
    <NuxtLink to="/#projects" class="kicker">All work</NuxtLink>
    <h1 class="display">{{ project.title }}</h1>
    <ul class="chips my-8">
      <li v-for="tech in project.technologies" :key="tech">{{ tech }}</li>
    </ul>
    <div class="grid lg:grid-cols-2 gap-12">
      <div>
        <figure
          aria-label="Project illustrations"
          @keydown.left.prevent="move(-1)"
          @keydown.right.prevent="move(1)"
        >
          <div class="preview">
            <Transition name="page">
              <img
                :key="slide"
                :src="images[slide]"
                :alt="
                  slide === 0
                    ? artwork[project.slug]?.alt || project.title
                    : project.title + ' project graphic'
                "
              >
            </Transition>
          </div>
          <figcaption class="flex justify-between items-center mt-4">
            <span aria-live="polite">Illustration {{ slide + 1 }} / {{ images.length }}</span>
            <div v-if="images.length > 1" class="flex gap-2">
              <button
                v-for="step in [-1, 1]"
                :key="step"
                class="circle"
                :aria-label="step === 1 ? 'Next illustration' : 'Previous illustration'"
                @click="move(step)"
              >
                <Icon :name="step === 1 ? 'lucide:arrow-right' : 'lucide:arrow-left'" />
              </button>
            </div>
          </figcaption>
        </figure>
      </div>
      <div>
        <h2>Brief</h2>
        <p class="lead">{{ project.summary }}</p>
        <h2>Challenges</h2>
        <ul class="lead list-disc pl-5">
          <li v-for="challenge in project.challenges" :key="challenge">{{ challenge }}</li>
        </ul>
        <h2>Approach and results</h2>
        <p class="lead">{{ project.description }}</p>
        <h2>What I delivered</h2>
        <ul class="lead">
          <li v-for="feature in project.features" :key="feature">
            <Icon name="lucide:check" class="mr-3" />
            {{ feature }}
          </li>
        </ul>
        <div class="flex gap-3 mt-5">
          <a
            v-if="project.live_url && publicLink(project.live_url)"
            :href="project.live_url"
            class="pill"
          >
            Live site
          </a>
          <a
            v-if="project.github_url && publicLink(project.github_url)"
            :href="project.github_url"
            class="pill"
          >
            Repository
          </a>
        </div>
      </div>
    </div>
    <NuxtLink
      v-if="next"
      :to="'/projects/' + next.slug"
      class="block mt-16 border-t border-current pt-8"
    >
      <span class="kicker">Next project</span>
      <span class="text-3xl">{{ next.title }} ↗</span>
    </NuxtLink>
  </article>
</template>
<style scoped>
.study {
  padding-block: 150px 84px;
}
h1 {
  max-width: 18em;
}
.preview {
  position: relative;
  aspect-ratio: 1.5;
  background: var(--color-surface);
  overflow: hidden;
  border-radius: 18px;
}
img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
h2 {
  font-weight: 600;
  margin-bottom: 10px;
  font-size: 24px;
  letter-spacing: -0.04em;
}
h2:not(:first-child) {
  margin-top: 30px;
}
a:hover {
  color: var(--accent);
}
</style>
