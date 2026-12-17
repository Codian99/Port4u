<script setup lang="ts">
const route = useRoute()
const theme = useColorMode()
const links = [
  ['home', 'Home'],
  ['projects', 'Work'],
  ['about', 'About'],
  ['services', 'Services'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
] as const
const open = ref(false)
const active = ref('home')
const toggle = ref<HTMLButtonElement>()
const bar = ref<HTMLElement>()
const scrolled = ref(false)
const progress = ref<HTMLElement>()
function update() {
  const y = window.scrollY
  if (innerWidth > 980 && open.value) close()
  const distance = document.documentElement.scrollHeight - innerHeight
  scrolled.value = y > 28
  if (progress.value)
    progress.value.style.transform = 'scaleX(' + (distance > 0 ? y / distance : 0) + ')'
  if (route.path !== '/') {
    active.value = 'projects'
    return
  }
  const marker = innerHeight * 0.36
  active.value =
    distance - y <= 2
      ? 'contact'
      : (links
          .filter(
            ([id]) =>
              (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker
          )
          .at(-1)?.[0] ?? 'home')
}
function onBlur(event: FocusEvent) {
  if (event.relatedTarget && !bar.value?.contains(event.relatedTarget as Node)) close()
}
function close() {
  open.value = false
}
async function toggleMenu() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    bar.value?.querySelector<HTMLElement>('nav a')?.focus()
  }
}
function escape() {
  if (open.value) {
    close()
    toggle.value?.focus()
  }
}
onClickOutside(bar, close)
useEventListener('scroll', update, { passive: true })
useEventListener('resize', update)
onMounted(update)
watch(
  () => route.fullPath,
  () => {
    close()
    nextTick(update)
  }
)
</script>
<template>
  <header ref="bar" :class="{ solid: scrolled || open }" @keydown.esc="escape" @focusout="onBlur">
    <div class="wrap mast">
      <NuxtLink to="/#home" class="logo" @click="close">
        <img width="40" height="34" src="/favicon.svg" alt="" >
        Port4u
      </NuxtLink>
      <nav id="sections" :class="{ open }" aria-label="Sections">
        <NuxtLink
          v-for="[id, label] in links"
          :key="id"
          :to="'/#' + id"
          :aria-current="id === active ? 'location' : undefined"
          @click="close"
        >
          {{ label }}
        </NuxtLink>
      </nav>
      <div class="actions">
        <button
          type="button"
          class="circle mode"
          aria-label="Toggle light and dark mode"
          @click="theme.preference = theme.value === 'dark' ? 'light' : 'dark'"
        >
          <Icon class="sun" name="lucide:sun" size="20" />
          <Icon class="moon" name="lucide:moon" size="20" />
        </button>
        <NuxtLink
          to="/#contact"
          class="talk"
          :aria-current="active === 'contact' ? 'location' : undefined"
          @click="close"
        >
          Let’s talk
          <Icon name="lucide:arrow-up-right" size="17" />
        </NuxtLink>
        <button
          ref="toggle"
          class="circle menu"
          :aria-expanded="open"
          aria-controls="sections"
          aria-label="Toggle navigation"
          @click="toggleMenu"
        >
          <Icon :name="open ? 'lucide:x' : 'lucide:menu'" size="20" />
        </button>
      </div>
    </div>
    <div ref="progress" class="progress" />
  </header>
</template>
<style scoped>
header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 30;
  transition: background 0.3s;
}
.solid {
  background: var(--color-bg);
  box-shadow: 0 1px var(--color-border);
}
.progress {
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
}
.mast,
.logo,
nav,
.actions,
.talk {
  display: flex;
  align-items: center;
}
.mast {
  height: 96px;
  justify-content: space-between;
  transition: height 0.3s;
}
.solid .mast {
  height: 72px;
}
.logo {
  gap: 10px;
  font-size: 25px;
  letter-spacing: -1.3px;
  font-weight: 720;
}
nav {
  gap: clamp(22px, 2.5vw, 46px);
}
nav a {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-muted);
  position: relative;
  padding: 12px 0;
}
nav a:after {
  content: '';
  position: absolute;
  bottom: 3px;
  height: 2px;
  left: 0;
  right: 0;
  background: var(--accent);
  transform: scaleX(0);
  transition: transform 0.25s;
}
nav a:is(:hover, [aria-current]) {
  color: var(--color-text);
}
nav a:is(:hover, [aria-current]):after {
  transform: scaleX(1);
}
.actions {
  gap: 14px;
}
.talk {
  padding: 12px 21px;
  border-radius: 40px;
  background: var(--color-text);
  color: var(--color-bg);
  font-weight: 600;
  font-size: 14px;
  gap: 12px;
  transition: background 0.25s;
}
.talk[aria-current],
.talk:hover {
  background: var(--accent);
  color: #100c09;
}
.menu,
nav a:last-child,
.mode .moon,
:global(html.light .mode .sun) {
  display: none;
}
:global(html.light .mode .moon) {
  display: block;
}
@media (max-width: 980px) {
  .mast,
  .solid .mast {
    height: 72px;
  }
  .menu,
  nav a:last-child {
    display: flex;
  }
  nav {
    position: absolute;
    inset: 100% 0 auto;
    display: grid;
    gap: 0;
    background: var(--color-bg);
    padding: 4svh 6% 9svh;
    height: calc(100dvh - var(--header));
    align-content: center;
    overscroll-behavior: contain;
    max-height: calc(100dvh - var(--header));
    overflow: auto;
    visibility: hidden;
    opacity: 0;
    transform: translateY(-16px);
    transition: 0.22s;
    box-shadow: 0 1px var(--color-border);
  }
  nav.open {
    transform: none;
    opacity: 1;
    visibility: visible;
  }
  nav a {
    font-size: clamp(26px, min(10vw, 6svh), 58px);
    padding: clamp(6px, 1.1vh, 14px) 0;
    letter-spacing: -0.05em;
    line-height: 1.17;
  }
  @media (max-height: 510px) {
    nav {
      align-content: start;
    }
  }
  nav.open a {
    animation: menu-enter 0.45s var(--ease) both;
  }
  nav.open a:nth-child(n + 3) {
    animation-delay: 0.045s;
  }
  nav.open a:nth-child(n + 5) {
    animation-delay: 0.09s;
  }
  @keyframes menu-enter {
    from {
      transform: translateY(15px);
      opacity: 0;
    }
  }
  .actions {
    gap: 8px;
  }
}
@media (max-width: 560px) {
  .logo {
    font-size: 21px;
    gap: 6px;
  }
  .logo img {
    width: 31px;
  }
  .talk {
    font-size: 12px;
    padding: 10px 14px;
    gap: 5px;
  }
  .actions .circle {
    height: 38px;
    width: 38px;
  }
}
@media (max-width: 365px) {
  .talk {
    display: none;
  }
}
</style>
