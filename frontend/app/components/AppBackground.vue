<script setup lang="ts">
const field = ref<HTMLElement>()
const motion = useMediaQuery('(prefers-reduced-motion: no-preference) and (pointer: fine)')
function move(event: PointerEvent) {
  if (!motion.value || !field.value || window.scrollY > innerHeight) return
  field.value.style.setProperty('--x', (event.clientX / innerWidth - 0.5) * 20 + 'px')
  field.value.style.setProperty('--y', (event.clientY / innerHeight - 0.5) * 14 + 'px')
}
useEventListener('pointermove', move, { passive: true })
</script>
<template>
  <div ref="field" aria-hidden="true" class="scene">
    <div class="sky">
      <picture>
        <source media="(max-width: 760px)" srcset="/images/valley-small.webp" >
        <img
          src="/images/valley.webp"
          class="range"
          alt=""
          width="1672"
          height="941"
          fetchpriority="high"
        >
      </picture>
    </div>
    <div class="dust">
      <span
        v-for="i in 24"
        :key="i"
        :style="{
          left: ((i * 37) % 100) + '%',
          top: ((i * i * 7) % 49) + 7 + '%',
          animationDelay: -i * 1.3 + 's',
        }"
      />
    </div>
    <div class="ledge">
      <img src="/images/ascent.webp" alt="" width="800" height="311" fetchpriority="high" >
    </div>
  </div>
</template>
<style scoped>
.scene {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  --x: 0px;
  --y: 0px;
  background: #030303;
}
:global(html.light .scene) {
  background: #fcfcfc;
}
.sky,
.dust,
.ledge {
  position: absolute;
  inset: 0;
}
.sky {
  transform: translateY(calc(var(--travel) * 30vh)) scale(calc(1 + var(--travel) * 0.16));
  transform-origin: 50% 70%;
}
.range {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100%;
  transform: scale(1.025) translate(calc(var(--x) * -0.58), calc(var(--y) * -0.66));
  transition: transform 1s var(--ease);
}
:global(html.light .sky) {
  filter: invert(1);
}
.ledge {
  transform: translateY(calc(var(--travel) * 9vh)) scale(calc(1 + var(--travel) * 0.36));
  transform-origin: 50% 100%;
}
.ledge img {
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: auto;
  height: 33%;
  max-width: none;
  mask: url('/images/ascent-mask.svg') center/100% 100% no-repeat;
  transform: translateX(-50%) translate(var(--x), calc(var(--y) * 0.2));
  transition: transform 0.8s var(--ease);
}
.dust {
  transform: translateY(calc(var(--travel) * 43vh));
  translate:calc(var(--x)*1.2) 0;
  transition: translate 0.8s;
}
.dust span {
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background: var(--color-text);
  opacity: 0.6;
  animation: drift 9s ease-in-out infinite alternate;
  animation-play-state: paused;
}
:global(.in-view .dust span) {
  animation-play-state: running;
}
.dust span:nth-child(3n) {
  background: var(--action);
  box-shadow: 0 0 5px #ff602c80;
}
@keyframes drift {
  to {
    opacity: 0.15;
    transform: translate(7px, -30px);
  }
}
.scene:after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 78%, var(--color-bg) 101%);
  opacity: calc(0.75 + var(--travel) * 0.25);
}
@media (max-aspect-ratio: 6/5) {
  .range {
    height: 82%;
    mask-image: linear-gradient(transparent, #000 17%);
    object-fit: fill;
  }
  .ledge img {
    height: 28%;
  }
}
@media (prefers-reduced-motion:no-preference) {
  :global(.in-view .scene .sky), :global(.in-view .scene .ledge) {will-change: transform}
}
@media (max-width: 760px) {
  .dust span {animation: none}
  .dust span:nth-child(even){display:none}

  .range {
    height: 70%;
    width: 143%;
    left: -21.5%;
    max-width: none;
  }
  .ledge img {
    height: 24%;
  }
  .sky {
    transform: translateY(calc(var(--travel) * 12vh)) scale(calc(1 + var(--travel) * 0.08));
  }
  .ledge {
    transform: scale(calc(1 + var(--travel) * 0.12));
  }
}
@media (prefers-reduced-motion: reduce) {
  .scene {
    --x: 0px !important;
    --y: 0px !important;
  }
}
</style>