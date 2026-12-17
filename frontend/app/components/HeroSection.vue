<script setup lang="ts">
import { about } from '~/data/about'
</script>
<template>
  <section id="home">
    <AppBackground />
    <div class="wrap hero">
      <div class="intro">
        <p v-if="about.availability" class="status">Available for work</p>
        <h1>
          <span><b>WordPress</b></span>
          <span><b>Developer<i>.</i></b></span>
        </h1>
        <p class="lead">
          I’m
          <strong>Francis Ian.</strong>
          I build fast, accessible websites, custom plugins and WooCommerce stores.
        </p>
        <div class="buttons flex items-center flex-wrap gap-4">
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
      <div class="base">
        <div class="flex items-center">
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
    </div>
  </section>
</template>
<style scoped>
#home {
  position: relative;
  isolation: isolate;
  background: var(--color-bg);
  transition: background 0.35s;
}
.hero {
  min-height: max(740px, 100svh);
  position: relative;
  display: flex;
  align-items: center;
  padding: 134px 0;
}
h1 {
  font-size: clamp(76px, 8.25vw, 144px);
  line-height: 0.99;
  letter-spacing: -0.074em;
  font-weight: 590;
  margin: 30px 0 24px -0.045em;
}
h1 span,
b {
  display: block;
}
h1 span {
  overflow: hidden;
  padding-bottom: 0.09em;
  margin-bottom: -0.09em;
}
b {
  font-weight: inherit;
  animation: lift 0.75s var(--ease) both;
}
h1 span + span b {
  animation-delay: 0.08s;
}
i {
  font-style: normal;
  color: var(--accent);
}
.intro .lead {
  max-width: 26em;
  font-size: clamp(17px, 1.37vw, 23px);
  letter-spacing: -0.016em;
  animation: enter 0.7s 0.16s both;
}
strong {
  font-weight: 600;
  color: var(--color-text);
}
.buttons {
  margin-top: 34px;
  animation: enter 0.7s 0.25s both;
}
.base,
.scroll,
.place {
  display: flex;
  align-items: center;
}
.base {
  position: absolute;
  bottom: 5%;
  width: 100%;
  justify-content: space-between;
  animation: enter 0.7s 0.32s both;
}
.place {
  margin-left: 21px;
  border-left: 1px solid var(--color-border-strong);
  padding-left: 24px;
  gap: 10px;
  color: var(--color-muted);
  font-size: 14px;
}
.scroll {
  gap: 16px;
  font: 12px monospace;
  text-transform: uppercase;
  letter-spacing: 0.13em;
}
.scroll .iconify {
  animation: point 2.3s infinite;
}
@keyframes lift {
  from {
    transform: translateY(105%);
  }
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}
@keyframes point {
  50% {
    transform: translateY(4px);
  }
}
@media (min-width: 761px) and (max-width: 1024px) {
  .intro .lead {
    max-width: 42vw;
  }
  h1 {
    font-size: 8.6vw;
  }
}
@media (max-width: 760px) {
  .hero {
    align-items: flex-start;
    min-height: max(810px, 100svh);
    padding: clamp(115px, 14svh, 150px) 0 390px;
  }
  h1 {
    font-size: min(16vw, 90px);
    margin: 22px 0 18px;
  }
  .intro .lead {
    font-size: 16px;
    max-width: 390px;
  }
  .buttons {
    margin-top: 22px;
    gap: 10px;
  }
  .base {
    bottom: 22px;
  }
  .scroll > span:first-child {
    display: none;
  }
  .status {
    font-size: 11px;
  }
  .place {
    font-size: 12px;
    margin-left: 10px;
    padding-left: 14px;
    gap: 7px;
  }
}
@media (max-width: 370px) {
  .place {
    display: none;
  }
  .buttons .pill {
    padding-inline: 13px;
  }
}
</style>