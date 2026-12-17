<script setup lang="ts">
const art = ref<HTMLElement>()
const motion = useMediaQuery('(prefers-reduced-motion: no-preference) and (pointer: fine)')
useEventListener('pointermove', (e) => {
  if (!motion.value || window.scrollY > innerHeight) return
  art.value?.style.setProperty('--x', (e.clientX / innerWidth - 0.5) * 15 + 'px')
  art.value?.style.setProperty('--y', (e.clientY / innerHeight - 0.5) * 12 + 'px')
})
</script>
<template>
  <div class="scenery" aria-hidden="true">
    <picture>
      <source media="(max-width: 500px)" srcset="/images/summit-mobile.webp">
      <img
        ref="art"
        src="/images/summit.webp"
        alt=""
        width="1860"
        height="846"
        fetchpriority="high"
      >
    </picture>
  </div>
</template>
<style scoped>
.scenery {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 70% 50%;
  transform: scale(1.025) translate(var(--x, 0), var(--y, 0));
  transition: transform 1s ease-out;
}
.scenery {
  transition: filter 0.35s;
}
@supports (animation-timeline: scroll()) {
  @media (min-width: 1025px) and (min-aspect-ratio: 1.51) and (prefers-reduced-motion: no-preference) {
    img {
      animation: parallax linear both;
      animation-timeline: scroll();
      animation-range: 0 100svh;
    }
    @keyframes parallax {
      to {
        translate: 0 7vh;
      }
    }
  }
}
.scenery:after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, #030303c9, transparent 61%),
    linear-gradient(#030303ba, transparent 20%, transparent 74%, #030303 100%);
}
:global(html.light .scenery) {
  filter: invert(1) hue-rotate(180deg);
}
@media (min-width: 761px) and (max-aspect-ratio: 3/2) {
  img {
    height: auto;
    width: 125%;
    max-width: none;
    left: -21%;
    top: 50%;
    translate: 0 -50%;
    mask-image: linear-gradient(transparent, #000 10%, #000 85%, transparent);
  }
  .scenery:after {
    background: linear-gradient(90deg, #030303 5%, #030303bd 39%, transparent 66%);
  }
}
@media (max-width: 760px) {
  img {
    width: 100%;
    height: min(45%, 400px);
    inset: auto 0 0;
    object-position: 91% center;
    mask-image: linear-gradient(transparent, #000 14%, #000 82%, transparent);
  }
  .scenery:after {
    background: linear-gradient(180deg, #030303 50%, transparent 67%, transparent 80%, #030303 99%);
  }
}
@media (max-width: 500px) {
  img { object-position: 65% center; }
}
</style>