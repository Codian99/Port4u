<script setup lang="ts">
import { skillCategories } from '~/data/skills'
const descriptions: Record<string, string> = {
  wordpress:
    'I build PHP plugins, custom themes and editable blocks so content teams can make changes on their own.',
  woocommerce: 'I connect the catalog, shipping rules and payments into a single checkout flow.',
  frontend:
    'I build responsive interfaces with HTML, CSS and JavaScript, using Vue for complex interactions.',
  hosting:
    'I move sites between hosts, configure DNS and certificates, and plan for recovery before cutover.',
  tools:
    'I track changes with Git, manage dependencies with Composer and automate routine maintenance using WP-CLI.',
  database:
    'I work with custom WordPress tables, database cleanup and URL changes during migrations.',
}
const groups = [
  ...skillCategories.map((group) => ({
    ...group,
    skills: group.skills.filter((s) => s.id !== 25),
  })),
  {
    slug: 'database',
    name: 'Databases',
    skills: skillCategories.flatMap((c) => c.skills.filter((s) => s.id === 25)),
  },
]
const orbitIcons = [
  'simple-icons:wordpress',
  'lucide:shopping-bag',
  'devicon:vuejs',
  'lucide:server',
  'devicon:git',
  'devicon:mysql',
]
const field = ref<HTMLElement>()
const highlighted = ref(0)
useScene(field, (el, box, height) =>
  el.style.setProperty(
    '--angle',
    (clampProgress((height - box.top) / (box.height + height)) - 0.5) * 100 + 'deg'
  )
)
const selected = ref<string[]>([])
function toggle(slug: string) {
  selected.value = selected.value.includes(slug)
    ? selected.value.filter((s) => s !== slug)
    : [...selected.value, slug]
}
</script>
<template>
  <section id="skills" class="band">
    <div ref="field" class="wrap toolkit">
      <div class="constellation">
        <p class="kicker">Skills</p>
        <h2 class="display">My toolkit</h2>
        <div class="orbit" aria-hidden="true">
          <div class="center"><Icon :name="orbitIcons[highlighted] || 'lucide:code'" /></div>
          <div
            v-for="(icon, i) in orbitIcons"
            :key="icon"
            :style="{ '--phase': i * 60 + 'deg' }"
            class="satellite"
          >
            <span><Icon :name="icon" /></span>
          </div>
        </div>
      </div>
      <div class="categories">
        <article
          v-for="(group, i) in groups"
          :key="group.slug"
          v-reveal
          class="rise"
          @pointerenter="highlighted = i"
          @focusin="highlighted = i"
        >
          <h3>
            <button
              :aria-expanded="selected.includes(group.slug)"
              :aria-controls="'skill-' + group.slug"
              @click="toggle(group.slug)"
            >
              {{ group.name }}
              <Icon :name="selected.includes(group.slug) ? 'lucide:minus' : 'lucide:plus'" />
            </button>
          </h3>
          <ul>
            <li v-for="item in group.skills" :key="item.id">
              <Icon v-if="item.icon" :name="item.icon" size="20" class="shrink-0" />
              {{ item.name }}
            </li>
          </ul>
          <div
            :id="'skill-' + group.slug"
            class="unfold"
            :class="{ shown: selected.includes(group.slug) }"
            :inert="!selected.includes(group.slug)"
          >
            <div>
              <p class="lead mt-6">{{ descriptions[group.slug] }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
<style scoped>
#skills {
  background: var(--color-surface);
}
.toolkit {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: 9%;
  align-items: start;
}
.constellation {
  position: sticky;
  top: 16vh;
}
.orbit {
  position: relative;
  width: min(27vw, 40vh);
  aspect-ratio: 1;
  margin: 12vh auto 5vh;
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
.in-view .satellite .iconify {
  animation-play-state: running;
}
@keyframes float {
  to {
    transform: translateY(-4px);
  }
}
article {
  padding: 26px 0 36px;
  border-top: 1px solid var(--color-border);
}
button {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  text-align: left;
  min-height: 44px;
  font-size: clamp(24px, 2.3vw, 38px);
  letter-spacing: -0.045em;
  font-weight: 550;
}
button:hover,
button[aria-expanded='true'],
li .iconify {
  color: var(--accent);
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 26px;
  margin-top: 22px;
}
li {
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 15px;
  color: var(--color-muted);
}
li .iconify {
  transition: transform 0.3s;
}
li:hover .iconify {
  transform: rotate(-10deg) scale(1.23);
}
.lead {
  font-size: 16px;
}
@media (max-width: 860px) {
  .toolkit {
    display: block;
  }
  .constellation {
    position: relative;
    top: auto;
  }
  .orbit {
    width: min(55vw, 270px);
    margin: 64px auto;
  }
  li {
    font-size: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .constellation {
    position: static;
  }
  .toolkit {
    --angle: 0deg !important;
  }
}
</style>