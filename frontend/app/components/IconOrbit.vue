<script setup lang="ts">
defineProps<{ center: string; icons: string[] }>()
</script>
<template>
  <div class="orbit" aria-hidden="true">
    <div class="center"><Icon :name="center" /></div>
    <div
      v-for="(icon, i) in icons"
      :key="icon"
      :style="{ '--phase': (i * 360) / icons.length + 'deg' }"
      class="satellite"
    >
      <span><Icon :name="icon" /></span>
    </div>
  </div>
</template>
<style scoped>
.orbit {
  position: relative;
  width: min(76%, 38vh, 420px);
  aspect-ratio: 1;
  margin: 0 auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.orbit:before {
  content: '';
  position: absolute;
  inset: 19%;
  border: 1px dashed var(--color-border-strong);
  border-radius: 50%;
}
.center {
  display: flex;
  font-size: clamp(50px, 6vw, 96px);
  color: var(--accent);
}
.satellite {
  position: absolute;
  inset: 0;
  transform: rotate(calc(var(--phase) + var(--angle, 0deg)));
  display: flex;
  justify-content: center;
}
.satellite > span {
  display: grid;
  place-items: center;
  width: 19%;
  aspect-ratio: 1;
  height: fit-content;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: var(--color-bg);
  font-size: clamp(21px, 2.4vw, 35px);
  transform: translateY(-50%) rotate(calc(-1 * (var(--angle, 0deg) + var(--phase))));
}
.satellite .iconify {
  animation: float 3s ease-in-out infinite alternate;
  animation-play-state: paused;
}
.satellite:nth-child(odd) .iconify {
  animation-delay: -2s;
}
:global(.in-view .orbit .satellite .iconify) {
  animation-play-state: running;
}
@keyframes float {
  to {
    transform: translateY(-4px);
  }
}

@media (max-width: 860px) {
  .orbit {
    width: min(55vw, 270px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .orbit {
    --angle: 0deg !important;
  }
}
</style>
