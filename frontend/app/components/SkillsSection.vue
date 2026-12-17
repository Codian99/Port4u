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
const selected = ref<string[]>([])
function toggle(slug: string) {
  selected.value = selected.value.includes(slug)
    ? selected.value.filter((s) => s !== slug)
    : [...selected.value, slug]
}
</script>
<template>
  <section id="skills" class="band">
    <div class="wrap">
      <p class="kicker">Skills</p>
      <h2 class="display">My toolkit</h2>
      <div class="bento">
        <article v-for="group in groups" :key="group.slug" v-reveal class="rise">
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
.bento {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
}
article {
  grid-column: span 2;
  background: var(--color-surface);
  border-radius: 18px;
  padding: clamp(20px, 2.2vw, 38px);
  border: 1px solid var(--color-border);
}
article:first-child,
article:nth-child(5) {
  grid-column: span 4;
}
@media (min-width: 1001px) {
  article:nth-child(3),
  article:nth-child(4) {
    grid-column: span 3;
  }
}
button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  text-align: left;
  gap: 10px;
  font-size: clamp(20px, 1.7vw, 32px);
  font-weight: 570;
  letter-spacing: -0.045em;
  min-height: 44px;
}
button:hover,
.iconify {
  color: var(--accent);
}
ul {
  display: grid;
  gap: 18px;
  margin-top: 24px;
}
article:first-child ul,
article:nth-child(5) ul {
  grid-template-columns: 1fr 1fr;
}
li {
  display: flex;
  gap: 12px;
  align-items: center;
  color: var(--color-muted);
  font-size: 15px;
}
li .iconify {
  transition: transform 0.3s;
}
li:hover .iconify {
  transform: rotate(-9deg) scale(1.25);
}
.lead {
  font-size: 16px;
}
@media (max-width: 1000px) {
  .bento {
    grid-template-columns: 1fr 1fr;
  }
  .bento article {
    grid-column: auto;
  }
  .bento article ul {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 670px) {
  .bento {
    grid-template-columns: 1fr;
  }
}
</style>
