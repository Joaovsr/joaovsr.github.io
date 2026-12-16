<template>
  <header ref="header" class="top">
    <div class="top__inner">
      <a href="#hero" class="top__brand" :aria-label="`JV ${profile.name}`">
        <span class="top__mark" aria-hidden="true">JV</span> <span class="top__name">{{ profile.nameShort }}</span>
      </a>

      <nav class="top__nav" :aria-label="t('navigation')">
        <a
          v-for="s in NAV_SECTIONS"
          :key="s"
          :href="`#${s}`"
          class="top__link"
          :class="{ active: activeSection === s }"
          :aria-current="activeSection === s ? 'location' : undefined"
        >
          {{ t(`nav.${s}`) }}
        </a>
      </nav>

      <div class="top__actions">
        <button
          type="button"
          class="cmd-trigger"
          :aria-label="`${t('command.button')} ⌘K`"
          aria-keyshortcuts="Meta+k Control+k"
          @click="openCommand"
        >
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="9" cy="9" r="6" />
            <path d="M13.5 13.5L17 17" stroke-linecap="round" />
          </svg>
          <span class="cmd-trigger__label">{{ t('command.button') }}</span>
          <kbd class="cmd-trigger__kbd">⌘K</kbd>
        </button>

        <details ref="mobileNav" class="top__mobile-nav" @keydown.esc.prevent="closeMobileNav" @focusout="onMenuFocusOut">
          <summary :aria-label="`Menu · ${t('navigation')}`">
            <span>Menu</span>
            <svg class="top__menu-icon" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" />
            </svg>
          </summary>
          <nav :aria-label="t('navigation')">
            <a
              v-for="s in NAV_SECTIONS"
              :key="s"
              :href="`#${s}`"
              :class="{ active: activeSection === s }"
              :aria-current="activeSection === s ? 'location' : undefined"
              @click="mobileNav?.removeAttribute('open')"
            >
              {{ t(`nav.${s}`) }}
            </a>
          </nav>
        </details>

        <button class="lang" type="button" :aria-label="`PT / EN · ${t('change_language')}`" @click="toggleLocale">
          <span :class="{ 'lang__active': locale === 'pt-BR' }" lang="pt-BR">PT</span>
          <span class="lang__separator" aria-hidden="true">/</span>
          <span :class="{ 'lang__active': locale === 'en-US' }" lang="en-US">EN</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { NAV_SECTIONS } from '@/data/navigation'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { toggleLocale } from '@/plugins/i18n'

const emit = defineEmits<{ (e: 'open-command'): void }>()

const { t, locale } = useI18n()
const header = ref<HTMLElement>()
const activeSection = ref<typeof NAV_SECTIONS[number]>('hero')
const mobileNav = ref<HTMLDetailsElement>()

function openCommand(event: MouseEvent) {
  // Safari does not focus buttons on pointer activation.
  if (event.currentTarget instanceof HTMLButtonElement) event.currentTarget.focus({ preventScroll: true })
  emit('open-command')
}

function closeMobileNav() {
  mobileNav.value?.removeAttribute('open')
  mobileNav.value?.querySelector('summary')?.focus()
}

function onMenuFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !mobileNav.value?.contains(event.relatedTarget)) {
    mobileNav.value?.removeAttribute('open')
  }
}

let observer: ResizeObserver
let headerHeight = 0

function updateActiveSection() {
  // Several anchors can share the final scroll position on tall screens.
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
    const focused = document.activeElement
    const target = NAV_SECTIONS.find(id => id === focused?.id)
    activeSection.value = target && focused && focused.getBoundingClientRect().top >= headerHeight - 1
      ? target
      : 'contact'
    return
  }

  let current: typeof activeSection.value = 'hero'
  for (const id of NAV_SECTIONS) {
    const section = document.getElementById(id)
    if (!section || section.getBoundingClientRect().top > headerHeight + 32) break
    current = id
  }
  activeSection.value = current
}

// Moving between clamped anchors doesn't dispatch a scroll event.
function onFocusIn(event: FocusEvent) {
  if (event.target instanceof HTMLElement && event.target.matches('main > section')) updateActiveSection()
}

function measureHeader() {
  headerHeight = header.value!.offsetHeight
  document.documentElement.style.setProperty('--top-height', headerHeight + 'px')
  updateActiveSection()
}

onMounted(() => {
  measureHeader()
  observer = new ResizeObserver(measureHeader)
  observer.observe(header.value!)
  document.addEventListener('focusin', onFocusIn)
  window.addEventListener('scroll', updateActiveSection, { passive: true })
})

onUnmounted(() => {
  observer.disconnect()
  document.removeEventListener('focusin', onFocusIn)
  window.removeEventListener('scroll', updateActiveSection)
  document.documentElement.style.removeProperty('--top-height')
})

// Translated text above the viewport can change the current section's offset.
watch(locale, async () => {
  const section = document.getElementById(activeSection.value)
  if (!section) return
  const top = section.getBoundingClientRect().top
  await nextTick()
  window.scrollBy({ top: section.getBoundingClientRect().top - top, behavior: 'instant' })
})
</script>

<style lang="scss" scoped>
.top {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba($bg, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid $border;
  z-index: $z-nav;
}

.top__inner {
  max-width: $content-width;
  min-height: 72px;
  margin: 0 auto;
  padding: $space-12 var(--gutter);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: $space-12;
}

.top__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  min-width: 44px;
  width: fit-content;
  white-space: nowrap;
}

.top__mark {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 7px;
  background: $elevated;
  border: 1px solid $border-strong;
  font-family: $font-display;
  font-size: $type-meta;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $secondary;
}

.top__name {
  font-family: $font-display;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $secondary;
}

.top__nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.top__link {
  position: relative;
  min-width: 44px;
  justify-content: center;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: $space-8;
  border-radius: 7px;
  font-size: $type-meta;
  font-weight: 500;
  color: $muted;
  transition: color $transition-fast, background-color $transition-fast;

  &:hover {
    color: $secondary;
    background: rgba($secondary, 0.04);
  }

  &.active {
    color: $secondary;
    background: rgba($secondary, 0.07);
  }
}

.top__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cmd-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 7px 10px;
  border-radius: 7px;
  border: 1px solid $border;
  background: rgba($surface, 0.8);
  color: $muted;
  font-size: $type-meta;
  transition: border-color $transition-fast, color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: $border-strong;
    color: $secondary;
    background: $elevated;
  }
}

.cmd-trigger__kbd {
  font-family: $mono;
  font-size: $type-meta;
  color: $dim;
  padding: 1px 5px;
  border-radius: 4px;
  border: 1px solid $border;
  background: rgba($bg, 0.65);
}

.top__mobile-nav {
  display: none;
}

.lang {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: $mono;
  font-size: $type-meta;
  color: $dim;
  border: 1px solid $border;
  border-radius: 7px;
  padding: 8px 11px;
  min-height: 44px;
  background: rgba($surface, 0.8);
  cursor: pointer;
  transition: border-color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: $border-strong;
    background: $elevated;
  }
}

.lang__active {
  color: $secondary;
  font-weight: 500;
}

.lang__separator {
  color: $dim;
}

@media (max-width: 1140px) {
  .top__inner {
    gap: 10px;
    min-height: 68px;
    padding-block: 10px;
  }

  .top__nav {
    display: none;
  }

  .cmd-trigger {
    min-width: 44px;
    justify-content: center;
    padding: 10px;
  }

  .cmd-trigger__label, .cmd-trigger__kbd {
    display: none;
  }

  .top__mobile-nav {
    display: block;
  }

  .top__mobile-nav summary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 12px;
    border: 1px solid $border;
    border-radius: 7px;
    background: $surface;
    font-size: $type-meta;
    color: $secondary;
    cursor: pointer;
    list-style: none;
  }

  .top__mobile-nav summary::-webkit-details-marker {
    display: none;
  }

  .top__mobile-nav nav {
    position: absolute;
    top: calc(100% + 6px);
    inset-inline: var(--gutter);
    max-height: calc(100dvh - var(--top-height) - 16px);
    overflow-y: auto;
    overscroll-behavior: contain;
    display: grid;
    gap: 2px;
    padding: 8px;
    border: 1px solid $border-strong;
    border-radius: 10px;
    background: $surface;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.55);
  }

  .top__mobile-nav nav a {
    display: flex;
    align-items: center;
    min-height: 46px;
    padding: 10px 14px;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    color: $muted;
  }

  .top__mobile-nav nav a:hover {
    color: $secondary;
    background: $elevated;
  }

  .top__mobile-nav nav a.active {
    color: $secondary;
    background: rgba($primary, 0.12);
  }

  .top__mobile-nav[open] summary {
    color: $primary;
    border-color: rgba($primary, 0.45);
  }
}

@media (max-width: 460px) {
  .top__name {
    font-size: 14px;
  }

  .top__mobile-nav summary > span {
    display: none;
  }

  .top__mobile-nav summary {
    min-width: 44px;
  }
}

@media (max-width: 359px) {
  .top__name {
    display: none;
  }
}
</style>
