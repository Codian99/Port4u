<script setup lang="ts">
import { skillCategories } from '~/data/skills'
const expertise = ref<HTMLElement>()
useScene(expertise, (el, box, height) => {
  el.style.setProperty(
    '--expertise',
    String(clampProgress((height - box.top) / (box.height + height)))
  )
})
</script>

<template>
  <div id="skills" ref="expertise" class="wrap expertise">
    <div id="services" class="heading">
      <h3>Expertise</h3>
    </div>
    <dl>
      <div
        v-for="category in skillCategories"
        :id="category.slug"
        :key="category.id"
        class="discipline"
      >
        <dt>
          <Icon v-if="category.icon" :name="category.icon" aria-hidden="true" />
          {{ category.name }}
        </dt>
        <dd>
          <ul class="chips">
            <li v-for="skill in category.skills" :key="skill.id">{{ skill.name }}</li>
          </ul>
        </dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.expertise {
  margin-top: clamp(64px, 9vw, 132px);
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 7%;
}
h3 {
  font-size: clamp(28px, 3vw, 52px);
  letter-spacing: -0.055em;
  line-height: 1.1;
}
.discipline {
  padding: 24px 0;
  border-top: 1px solid var(--color-border);
}
dt {
  display: flex;
  align-items: center;
  gap: 0.6em;
  font-size: clamp(18px, 2vw, 27px);
  font-weight: 550;
  letter-spacing: -0.033em;
}
dt .iconify {
  color: var(--accent);
  flex-shrink: 0;
}
dd {
  margin-top: 14px;
}
@media (min-width: 900px) and (prefers-reduced-motion: no-preference) {
  .heading {
    position: sticky;
    align-self: start;
    top: calc(var(--header) + 36px);
    transform: translateY(calc((var(--expertise, 0.5) - 0.5) * 40px));
  }
}
@media (max-width: 860px) {
  .expertise {
    grid-template-columns: 1fr;
    gap: 26px;
  }
}
</style>
