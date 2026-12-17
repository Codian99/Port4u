<script setup lang="ts">
import { about } from '~/data/about'
const links = [
  {
    label: 'GitHub',
    icon: 'simple-icons:github',
    url: about.social.github.includes('yourusername')
      ? 'https://github.com/Codian99'
      : about.social.github,
  },
  { label: 'Email', icon: 'lucide:mail', url: 'mailto:' + about.email },
  ...Object.entries(about.social)
    .filter(([key, url]) => key !== 'github' && url && !url.includes('yourusername'))
    .map(([label, url]) => ({ label, url, icon: 'lucide:arrow-up-right' })),
]
</script>
<template>
  <div class="flex items-center gap-4 flex-wrap">
    <a
      v-for="link in links"
      :key="link.label"
      :href="link.url"
      :aria-label="link.label"
      class="inline-flex gap-2 items-center capitalize"
      :title="link.label"
    >
      <Icon :name="link.icon" size="20" />
      <span v-if="link.icon === 'lucide:arrow-up-right'">{{ link.label }}</span>
    </a>
  </div>
</template>
<style scoped>
a {
  min-height: 40px;
  min-width: 28px;
  transition: 0.25s;
}
a:hover {
  color: var(--accent);
  transform: translateY(-3px);
}
</style>
