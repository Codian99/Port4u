<template>
  <footer v-reveal class="rise">
    <div class="wrap flex items-center justify-between gap-4 flex-wrap">
      <span>© {{ new Date().getUTCFullYear() }} Francis Ian</span>
      <NuxtLink class="inline-flex items-center gap-2" to="/#home">
        Back to top
        <Icon name="lucide:arrow-up" />
      </NuxtLink>
    </div>
  </footer>
</template>
<style scoped>
footer {
  border-top: 1px solid var(--color-border);
  padding: 32px 0;
  color: var(--color-muted);
  font-size: 14px;
}
a:hover {
  color: var(--accent);
}
</style>
