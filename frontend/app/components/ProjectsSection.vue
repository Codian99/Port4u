<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <section id="projects" class="band">
    <div class="wrap">
      <p class="kicker">Work</p>
      <h2 class="display">Selected work.</h2>
      <ProjectCard v-for="project in projects" :key="project.slug" :project="project" />
    </div>
  </section>
</template>

<style scoped>
#projects {
  border-top-color: var(--color-border);
}
</style>
