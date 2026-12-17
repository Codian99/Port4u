<script setup lang="ts">
import { about } from '~/data/about'
</script>
<template>
  <a
    :href="about.social.github"
    class="inline-flex min-h-11 items-center gap-2 hover:text-[var(--accent)]"
  >
    <Icon name="simple-icons:github" size="20" aria-hidden="true" />
    GitHub
  </a>
</template>
