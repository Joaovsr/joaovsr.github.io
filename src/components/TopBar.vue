<template>
  <header class="top">
    <div class="top__inner">
      <a href="#hero" class="top__brand" :aria-label="profile.name">
        <span class="top__mark" aria-hidden="true">JV</span>
        <span class="top__name">{{ profile.nameShort }}</span>
      </a>

      <nav class="top__nav" :aria-label="t('navigation')">
        <a
          v-for="(s, i) in NAV_SECTIONS"
          :key="s"
          :href="`#${s}`"
          class="top__link"
          :class="{ active: activeIdx === i }"
          :aria-current="activeIdx === i ? 'location' : undefined"
        >
          {{ t(`nav.${s}`) }}
        </a>
      </nav>

      <div class="top__actions">
        <button
          type="button"
          class="cmd-trigger"
          :aria-label="`${t('command.button')} (Cmd+K)`"
          @click="emit('open-command')"
        >
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="9" cy="9" r="6" />
            <path d="M13.5 13.5L17 17" stroke-linecap="round" />
          </svg>
          <span class="cmd-trigger__label">{{ t('command.button') }}</span>
          <kbd class="cmd-trigger__kbd">⌘K</kbd>
        </button>

        <details ref="mobileNav" class="top__mobile-nav" @keydown.esc.prevent="closeMobileNav">
          <summary :aria-label="t('navigation')">
            <span>Menu</span>
            <svg class="top__menu-icon" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" />
            </svg>
          </summary>
          <nav :aria-label="t('navigation')">
            <a
              v-for="(s, i) in NAV_SECTIONS"
              :key="s"
              :href="`#${s}`"
              :class="{ active: activeIdx === i }"
              :aria-current="activeIdx === i ? 'location' : undefined"
              @click="mobileNav?.removeAttribute('open')"
            >
              {{ t(`nav.${s}`) }}
            </a>
          </nav>
        </details>

        <button class="lang" type="button" :aria-label="t('change_language')" @click="toggleLocale">
          <span :class="{ 'lang__active': locale === 'pt-BR' }" lang="pt-BR">PT</span>
          <span class="lang__separator" aria-hidden="true">/</span>
          <span :class="{ 'lang__active': locale === 'en-US' }" lang="en-US">EN</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { toggleLocale } from '@/plugins/i18n'

const emit = defineEmits<{ (e: 'open-command'): void }>()

const NAV_SECTIONS = ['hero', 'projects', 'ask', 'experience', 'skills', 'contact'] as const

const { t, locale } = useI18n()
const activeIdx = ref(0)
const mobileNav = ref<HTMLDetailsElement>()

function closeMobileNav() {
  mobileNav.value?.removeAttribute('open')
  mobileNav.value?.querySelector('summary')?.focus()
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const idx = NAV_SECTIONS.findIndex(id => id === entry.target.id)
        if (idx !== -1) activeIdx.value = idx
      }
    },
    { threshold: 0, rootMargin: '-40% 0px -50% 0px' }
  )
  for (const id of NAV_SECTIONS) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
})

onUnmounted(() => {
  observer?.disconnect()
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
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 20px;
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
  font-size: 12px;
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
  justify-self: center;
}

.top__link {
  position: relative;
  min-width: 44px;
  justify-content: center;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 13.5px;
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
  justify-self: end;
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
  font-size: 12.5px;
  transition: border-color $transition-fast, color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: $border-strong;
    color: $secondary;
    background: $elevated;
  }
}

.cmd-trigger__kbd {
  font-family: $mono;
  font-size: 10.5px;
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
  font-size: 11px;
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

@media (max-width: $tablet) {
  .top__inner {
    grid-template-columns: auto 1fr auto;
    gap: 12px;
  }

  .top__link {
    padding-inline: 9px;
    font-size: 12.5px;
  }

  .cmd-trigger__label {
    display: none;
  }
}

@media (max-width: $mobile) {
  .top__inner {
    display: flex;
    justify-content: space-between;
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

  .cmd-trigger__kbd {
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
    font-size: 13px;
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

@media (max-width: 400px) {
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
