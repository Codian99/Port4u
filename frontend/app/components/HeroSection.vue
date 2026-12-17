<script setup lang="ts">
import { about } from '~/data/about'

const hero = ref<HTMLElement>()
useScene(hero, (element, bounds) => {
  element.style.setProperty('--travel', String(clampProgress(-bounds.top / bounds.height)))
})
</script>

<template>
  <section id="home" ref="hero">
    <AppBackground />
    <div class="wordmark" aria-hidden="true">Port4u</div>
    <div class="wrap composition">
      <div class="intro">
        <p class="kicker">
          {{ about.name }}
          <span aria-hidden="true">/</span>
          {{ about.title }}
        </p>
        <h1>
          <span>Building websites.</span>
          <span>Solving real problems.</span>
        </h1>
        <p class="lead">{{ about.tagline }}</p>
        <div class="buttons">
          <a v-magnet class="pill hot" href="#projects">
            View work
            <Icon name="lucide:arrow-down-right" size="19" />
          </a>
          <a v-magnet class="pill resume" :href="about.resume_url" download>
            Download résumé
            <Icon name="lucide:download" size="17" />
          </a>
        </div>
      </div>
      <a href="#projects" class="continue" aria-label="Scroll to selected work">
        <span>Explore the work</span>
        <span class="circle"><Icon name="lucide:arrow-down" size="18" /></span>
      </a>
    </div>
  </section>
</template>

<style scoped>
#home {
  --travel: 0;
  position: relative;
  isolation: isolate;
  overflow: clip;
}
.composition {
  position: relative;
  min-height: max(760px, 100svh);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  padding-block: clamp(130px, 20svh, 260px) 36px;
}
.wordmark {
  position: absolute;
  top: 22%;
  right: 3%;
  font-size: clamp(124px, 24vw, 480px);
  font-weight: 650;
  letter-spacing: -0.1em;
  line-height: 1;
  pointer-events: none;
  color: var(--color-text);
  opacity: 0.08;
  transform: translateY(calc(var(--travel) * 31vh));
}
.intro {
  transform: translateY(calc(var(--travel) * 7vh));
  padding: 14px 0 40px;
}
@media (min-width: 761px) {
  .intro::before {
    position: absolute;
    inset: -44px -55px -50px -12vw;
    content: '';
    z-index: -1;
    pointer-events: none;
    background: radial-gradient(
      ellipse at 28% 52%,
      var(--color-bg) 15%,
      color-mix(in srgb, var(--color-bg) 96%, transparent) 37%,
      transparent 74%
    );
  }
}
.kicker {
  color: var(--color-text);
  flex-wrap: wrap;
  column-gap: 0.75em;
  row-gap: 0.2em;
}
.kicker span {
  color: var(--accent);
}
.kicker:before {
  background: var(--accent);
}
h1 {
  font-size: clamp(54px, min(7.3vw, 12vh), 136px);
  line-height: 0.99;
  letter-spacing: -0.075em;
  font-weight: 570;
  text-wrap: balance;
}
h1 span {
  display: block;
}
h1 span + span {
  color: var(--color-text);
  animation-delay: 0.08s;
}
.lead {
  margin-top: 24px;
  max-width: 38ch;
  color: var(--color-text);
}
h1 span,
.lead,
.buttons {
  animation: arrive var(--duration) var(--ease) both;
}
.lead,
.buttons {
  animation-delay: 0.18s;
}
@keyframes arrive {
  from {
    transform: translateY(0.38em);
    opacity: 0;
  }
}
.buttons,
.continue {
  display: flex;
  align-items: center;
  gap: 14px;
}
.buttons {
  flex-wrap: wrap;
  margin-top: 28px;
}
.resume,
.continue .circle {
  background: var(--color-bg);
}
.continue {
  align-self: flex-end;
  font-size: 13px;
}
.continue:hover {
  color: var(--accent);
}
.continue .iconify {
  animation: point 2.7s ease infinite;
  animation-play-state: paused;
}
.in-view .continue .iconify {
  animation-play-state: running;
}
@keyframes point {
  50% {
    transform: translateY(4px);
  }
}
@media (max-width: 1000px) {
  .intro {
    background: radial-gradient(
      ellipse at 30% 40%,
      color-mix(in srgb, var(--color-bg) 86%, transparent),
      transparent 88%
    );
  }
}
@media (max-width: 760px) {
  .composition {
    min-height: max(720px, 100svh);
    padding-block: clamp(110px, 17svh, 158px) 26px;
  }
  h1 {
    font-size: clamp(46px, 10.75vw, 67px);
  }
  .wordmark {
    top: 50%;
    font-size: 32vw;
  }
  .intro {
    transform: translateY(calc(var(--travel) * 2vh));
  }
  .continue > span:first-child {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}
@media (prefers-reduced-motion: reduce) {
  #home {
    --travel: 0 !important;
  }
}
</style>
