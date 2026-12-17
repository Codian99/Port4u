<script setup lang="ts">
import { about } from '~/data/about'
import type { ContactPayload } from '~/types/portfolio'
import type { FetchError } from 'ofetch'
const { submitContact } = useApi()
const fields = ['name', 'email', 'subject', 'message'] as const
type Key = keyof ContactPayload
const blank = () => ({ name: '', email: '', subject: '', message: '' })
const data = reactive<ContactPayload>(blank())
const touched = ref<Partial<Record<Key, boolean>>>({})
const errors = ref<Partial<Record<Key, string[]>>>({})
const pending = ref(false)
const status = ref('')
const form = ref<HTMLFormElement>()
const closing = ref<HTMLElement>()
useScene(closing, (el, box, height) =>
  el.style.setProperty('--entry', String(clampProgress(1 - box.top / height)))
)
const deliveryFailed = ref(false)
const draft = computed(
  () =>
    'mailto:' +
    about.email +
    '?subject=' +
    encodeURIComponent(data.subject) +
    '&body=' +
    encodeURIComponent(data.message + '\n\n' + data.name + '\n' + data.email)
)
const copied = ref('')
function error(key: Key) {
  if (!touched.value[key]) return ''
  const value = data[key].trim()
  if (!value) return 'Enter your ' + key + '.'
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return 'Enter a valid email address.'
  if (key === 'message' && value.length < 10) return 'Please use at least 10 characters.'
  return errors.value[key]?.[0] ?? ''
}
function editing(key: Key, event: Event) {
  data[key] = (event.target as HTMLInputElement | HTMLTextAreaElement).value
  errors.value[key] = undefined
  status.value = ''
  if (data[key]) touched.value[key] = true
}
async function focusInvalid() {
  await nextTick()
  form.value?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()
}
async function submit() {
  if (pending.value) return
  fields.forEach((k) => {
    touched.value[k] = true
  })
  if (fields.some(error)) return focusInvalid()
  deliveryFailed.value = false
  pending.value = true
  status.value = ''
  try {
    const result = await submitContact({
      name: data.name.trim(),
      email: data.email.trim(),
      subject: data.subject.trim(),
      message: data.message.trim(),
    })
    if (!result?.data?.id) throw new Error('Missing receipt')
    status.value = 'Message received. Thank you for getting in touch!'
    Object.assign(data, blank())
    touched.value = {}
    errors.value = {}
  } catch (err) {
    const e = err as FetchError
    deliveryFailed.value = e.status !== 422 && e.status !== 429
    if (e.status === 422) {
      errors.value = e.data?.errors ?? {}
      status.value = 'Please check the form and try again.'
    } else
      status.value =
        e.status === 429
          ? 'Too many attempts. Please wait a minute before trying again.'
          : 'I couldn’t confirm delivery. Please try again or email me directly.'
  } finally {
    pending.value = false
    await focusInvalid()
  }
}
async function copy() {
  try {
    await navigator.clipboard.writeText(about.email)
    copied.value = 'Email copied.'
  } catch {
    copied.value = 'Select the address to copy it manually.'
  }
}
</script>
<template>
  <section id="contact" ref="closing" class="band">
    <div class="horizon" aria-hidden="true">
      <img src="/images/summit.webp" alt="" width="1860" height="846" loading="lazy" >
    </div>
    <div class="wrap split">
      <div>
        <p class="kicker">Contact</p>
        <h2 class="display">Let’s work together.</h2>
        <p class="lead my-8">
          Have a website project or a role in mind? Tell me what you’re working on.
        </p>
        <div class="flex gap-3 flex-wrap items-center">
          <a :href="'mailto:' + about.email">{{ about.email }}</a>
          <button class="circle" aria-label="Copy email address" @click="copy">
            <Icon name="lucide:copy" />
          </button>
        </div>
        <p class="text-sm" role="status">{{ copied }}</p>
        <div class="flex flex-wrap items-center gap-x-7 gap-y-2">
          <ProfileLinks />
          <a :href="about.resume_url" download class="inline-flex items-center gap-2 min-h-11">
            <Icon name="lucide:download" aria-hidden="true" />
            Download résumé
          </a>
        </div>
      </div>
      <form ref="form" method="post" action="/api/v1/contact" novalidate @submit.prevent="submit">
        <div
          v-for="field in fields"
          :key="field"
          :class="{ wide: field === 'subject' || field === 'message' }"
        >
          <label :for="field" class="capitalize">{{ field }}</label>
          <component
            :is="field === 'message' ? 'textarea' : 'input'"
            :id="field"
            :name="field"
            :value="data[field]"
            :type="field === 'message' ? undefined : field === 'email' ? 'email' : 'text'"
            :autocomplete="field === 'name' || field === 'email' ? field : 'off'"
            :maxlength="field === 'message' ? 5000 : 255"
            :readonly="pending"
            required
            :aria-invalid="Boolean(error(field))"
            :aria-describedby="field + '-error'"
            @input="editing(field, $event)"
            @blur="touched[field] = true"
          />
          <p :id="field + '-error'" class="error" aria-live="polite">{{ error(field) }}</p>
        </div>
        <div class="wide">
          <button v-magnet type="submit" class="pill hot" :disabled="pending">
            {{ pending ? 'Sending…' : 'Send message' }}
            <Icon name="lucide:arrow-up-right" size="18" />
          </button>
          <p class="mt-4" role="status">{{ status }}</p>
          <a
            v-if="deliveryFailed"
            class="inline-flex items-center gap-2 underline underline-offset-4"
            :href="draft"
          >
            Open message in email
            <Icon name="lucide:arrow-up-right" />
          </a>
        </div>
      </form>
    </div>
  </section>
</template>
<style scoped>
#contact {
  position: relative;
  isolation: isolate;
  overflow: clip;
  min-height: calc(100svh - var(--header));
  display: flex;
  align-items: center;
  --entry: 1;
}
.horizon {
  position: absolute;
  inset: 0;
  z-index: -1;
  mask-image: linear-gradient(transparent 1%, #000 72%);
}
.horizon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: translateY(calc((1 - var(--entry)) * -14%)) scale(calc(1.22 - var(--entry) * 0.19));
  object-position: 70% center;
  opacity: 0.42;
}
:global(html.light .horizon img) {
  filter: invert(1) hue-rotate(180deg);
}
.split {
  grid-template-columns: 1.1fr 1fr;
  gap: 9%;
}
.display {
  font-size: clamp(62px, 7.25vw, 136px);
  line-height: 0.98;
  transform: translateY(calc(max(0, 0.8 - var(--entry)) * 100px));
  opacity: clamp(0.25, var(--entry) * 1.7, 1);
}
form {
  background: var(--color-bg);
  padding: clamp(20px, 3vw, 48px);
  border-radius: 18px;
  border: 1px solid var(--color-border);
}
@media (max-width: 860px) {
  .split {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .horizon img {
    opacity: 0.23;
  }
}
@media (prefers-reduced-motion: reduce) {
  #contact {
    --entry: 1 !important;
  }
}

form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  min-width: 0;
}
form > div {
  min-width: 0;
}
.wide {
  grid-column: 1/-1;
}
label {
  font-size: 14px;
  font-weight: 550;
}
input,
textarea {
  display: block;
  width: 100%;
  border: 1px solid var(--color-border-strong);
  border-radius: 12px;
  background: var(--color-surface);
  padding: 14px;
  margin: 8px 0 4px;
  transition: border-color 0.25s;
}
textarea {
  min-height: 155px;
  resize: vertical;
}
input:focus,
textarea:focus,
[aria-invalid='true'] {
  border-color: var(--accent);
}
.error,
a:hover {
  color: var(--accent);
}
.error {
  font-size: 14px;
}
button:disabled {
  opacity: 0.7;
}
@media (max-width: 600px) {
  form {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
