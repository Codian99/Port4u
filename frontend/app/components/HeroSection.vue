<script setup lang="ts">
import { about } from '~/data/about'
const hero = ref<HTMLElement>()
useScene(hero, (el, box) => {
  el.style.setProperty('--travel', String(clampProgress(-box.top / box.height)))
})
</script>
<template>
  <section id="home" ref="hero">
    <AppBackground />
    <div class="intro wrap">
      <p v-if="about.availability" class="status">Available for work</p>
      <h1>
        <span>Francis</span>
        <span>Ian<i>.</i></span>
      </h1>
      <p class="role">WordPress Developer</p>
      <div class="buttons">
        <a v-magnet class="pill hot" href="#projects">
          View work
          <Icon name="lucide:arrow-down-right" size="19" />
        </a>
        <a v-if="about.resume_url" v-magnet class="pill" :href="about.resume_url" download>
          Résumé
          <Icon name="lucide:download" size="17" />
        </a>
      </div>
    </div>
    <div class="base wrap">
      <div class="profiles">
        <ProfileLinks />
        <span class="place">
          <Icon name="lucide:globe" size="16" />
          {{ about.location }}
        </span>
      </div>
      <a href="#projects" class="scroll" aria-label="Scroll to explore selected work">
        <span>Scroll to explore</span>
        <span class="circle"><Icon name="lucide:arrow-down" size="18" /></span>
      </a>
    </div>
  </section>
</template>
<style scoped>
#home {
  --travel: 0;
  min-height: max(720px, 100svh);
  position: relative;
  isolation: isolate;
  overflow: clip;
}
.intro {
  position: absolute;
  top: 37%;
  left: 50%;
  transform: translate(-50%, -50%) translateY(calc(var(--travel) * 19vh));
  text-align: center;
  opacity: clamp(0, 1.15 - var(--travel) * 1.85, 1);
}
.intro:focus-within{opacity:1}
.status {
  justify-content: center;
  animation: arrive var(--duration) both;
}
h1 {
  display: flex;
  justify-content: center;
  gap: 0.27em;
  overflow: hidden;
  font-size: clamp(98px, min(12.3vw, 19svh), 230px);
  line-height: 1.11;
  letter-spacing: -0.078em;
  font-weight: 580;
  margin: 1.5vh 0 1vh;
  transform: scale(calc(1 + var(--travel) * 0.26)) translateY(calc(var(--travel) * -8vh));
}
h1 span {
  display: block;
  animation: lift 0.88s var(--ease) both;
}
h1 span + span {
  animation-delay: 0.075s;
}
i {
  color: var(--accent);
  font-style: normal;
  letter-spacing: -0.05em;
}
.role {
  font-size: clamp(21px, 2vw, 34px);
  font-weight: 420;
  letter-spacing: -0.035em;
  animation: arrive var(--duration) 0.22s both;
}
.buttons,
.base,
.profiles,
.place,
.scroll {
  display: flex;
  align-items: center;
}
.buttons {
  justify-content: center;
  gap: 14px;
  margin-top: clamp(22px, 3.8vh, 46px);
  animation: arrive var(--duration) 0.32s both;
}
.buttons .pill:not(.hot) {
  background: color-mix(in srgb, var(--color-bg) 58%, transparent);
}
.buttons .pill:hover {
  border-color: currentColor;
}
.base {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4.5%;
  justify-content: space-between;
  animation: arrive var(--duration) 0.4s both;
}
.place {
  margin-left: 20px;
  border-left: 1px solid var(--color-border-strong);
  padding-left: 22px;
  gap: 10px;
  font-size: 14px;
}
.scroll {
  gap: 15px;
  font: 12px monospace;
  text-transform: uppercase;
  letter-spacing: 0.11em;
}
.scroll .iconify {
  animation: point 2.3s infinite;
  animation-play-state: paused;
}
.in-view .scroll .iconify {
  animation-play-state: running;
}
@keyframes lift {
  from {
    transform: translateY(108%);
  }
}
@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
}
@keyframes point {
  50% {
    transform: translateY(4px);
  }
}
@media (max-width: 760px) {
  #home {
    min-height: max(690px, 100svh);
  }
  .intro {
    top: 37%;
  }
  h1 {
    font-size: 17vw;
    margin: 18px 0 12px;
  }
  .status {
    font-size: 11px;
  }
  .buttons {
    gap: 10px;
    margin-top: 26px;
  }
  .base {
    bottom: 24px;
  }
  .scroll > span:first-child,
  .place {
    display: none;
  }
}
@media (max-width: 360px) {
  .buttons .pill {
    padding-inline: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  #home {
    --travel: 0 !important;
  }
}
</style>