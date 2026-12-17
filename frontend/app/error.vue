<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
useHead({ title: 'Page unavailable', meta: [{ name: 'robots', content: 'noindex' }] })
</script>
<template>
  <main class="wrap min-h-screen flex flex-col justify-center items-start gap-8">
    <p class="kicker">{{ error.statusCode }}</p>
    <h1 class="display">
      {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <div class="flex flex-wrap gap-4">
      <a href="/" class="pill hot">Back to home</a>
      <a class="pill" href="/#contact">Contact me</a>
    </div>
  </main>
</template>
