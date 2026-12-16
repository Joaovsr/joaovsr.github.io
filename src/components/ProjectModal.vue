<template>
  <dialog
    ref="dialog"
    class="project-dialog"
    aria-labelledby="project-title"
    @close="emit('close')"
    @click="closeBackdrop"
  >
    <template v-if="project">
      <header>
        <h2 id="project-title">{{ t(prefix + 'name') }}</h2>
        <button type="button" autofocus class="text-link" @click="dialog?.close()">
          {{ t('projects.close') }}
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M4 16 16 4" /></svg>
        </button>
      </header>

      <div :key="project.slug" class="dialog__body" tabindex="0">
        <div class="dialog__meta">
          <span v-if="project.status">{{ t('projects.' + project.status + '_label') }}</span>
          <a
            v-if="project.repoUrl"
            class="text-link"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('projects.repo_label') }} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p class="dialog__summary">{{ t(prefix + 'summary') }}</p>

        <section v-if="current" :aria-label="t('projects.screenshots_label')">
          <div
            class="viewer"
            :class="{
              'viewer--zoomed': zoomed,
              'viewer--portrait': project.slug === 'super_app' || project.slug === 'filmoteca_tmdb'
            }"
          >
            <button
              type="button"
              class="viewer__zoom"
              :aria-label="zoomed ? t('projectDetail.fit') : t('projects.enlarge', { number: selected + 1 })"
              @click="zoomed = !zoomed"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="6.5" />
                <path d="m13 13 5 5M5.5 8.5h6" />
                <path v-if="!zoomed" d="M8.5 5.5v6" />
              </svg>
            </button>
            <div :key="current" class="viewer__pane" :tabindex="zoomed ? 0 : undefined">
              <div class="capture">
                <img :src="current" :alt="imageAlt(selected)" />
                <span v-for="inset in masks[current]" :key="inset" :style="{ inset }" />
              </div>
            </div>
          </div>
          <div v-if="images.length > 1" class="thumbnails">
            <button
              v-for="(src, index) in images"
              :key="src"
              type="button"
              :aria-label="t('projectDetail.show', { number: index + 1, count: images.length, description: imageAlt(index) })"
              :aria-pressed="index === selected"
              @click="selectImage(index)"
            >
              <span class="capture">
                <img :src="src" alt="" />
                <span v-for="inset in masks[src]" :key="inset" :style="{ inset }" />
              </span>
            </button>
          </div>
        </section>

        <section v-for="part in ['result', 'problem', 'solution']" :key="part" :class="'dialog__' + part">
          <h3>{{ t('projects.' + part + '_label') }}</h3>
          <p>{{ t(prefix + part) }}</p>
        </section>
        <section>
          <h3>{{ t('projects.tech_label') }}</h3>
          <ul>
            <li v-for="tech in project.technologies" :key="tech" class="chip">{{ tech }}</li>
          </ul>
        </section>
      </div>
    </template>
  </dialog>
</template>

<script setup lang="ts">
import { computed, ref, watchPostEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import type { IProject } from '@/interfaces/project'

const props = defineProps<{ project: IProject | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const { t } = useI18n()
const dialog = ref<HTMLDialogElement | null>(null)
const prefix = computed(() => 'projects.' + props.project?.slug + '.')
const images = computed(() => props.project?.images ?? [])
const selected = ref(0)
const current = computed(() => images.value[selected.value])
const zoomed = ref(false)

// Display masks only. Review and sanitize the original files before publication.
const masks: Record<string, string[]> = {
  '/projects/super-app-mobile.webp': ['6.8% 9% 87.8% 2%', '81.8% 53% 12.5% 11%', '81.8% 0 12.5% 97%'],
  '/projects/fictor360ai.webp': ['57% 0 0 76.8%', '78.5% 23% 8.5% 67.5%', '6% 0 85.5% 76.8%'],
  '/projects/hr-platform-2.webp': ['5.5% 42% 85.5% 22%']
}

function imageAlt(index: number) {
  return t(prefix.value + 'image_alt.' + index)
}

function selectImage(index: number) {
  selected.value = index
  zoomed.value = false
}

watchPostEffect(onCleanup => {
  const modal = dialog.value
  if (!modal) return
  if (!props.project) {
    modal.close()
    return
  }

  selectImage(0)
  modal.showModal()
  const previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  onCleanup(() => { document.body.style.overflow = previousOverflow })
})

function closeBackdrop(event: MouseEvent) {
  const modal = dialog.value
  if (!modal || event.target !== modal) return
  const bounds = modal.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    modal.close()
  }
}
</script>

<style scoped lang="scss">
.project-dialog {
  --inset: clamp(16px, 4vw, 36px);
  width: min(880px, 100% - 24px);
  max-width: none;
  max-height: calc(100dvh - 32px);
  margin: auto;
  overflow: hidden;
  overflow-wrap: anywhere;
  border: 1px solid $border-strong;
  border-radius: 16px;
  background: $surface;
  color: $secondary;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.55);

  :focus-visible {
    outline-offset: -3px;
  }

  &[open] {
    display: flex;
    flex-direction: column;
  }

  &::backdrop {
    background: rgba($bg, 0.8);
    backdrop-filter: blur(6px);
  }
}

header, .dialog__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-12;
}

header {
  flex: none;
  padding: $space-12 var(--inset);
  border-bottom: 1px solid $border;

  button {
    color: $muted;
    flex-shrink: 0;
    max-width: 40%;
  }
}

svg {
  width: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
}

h2, h3 {
  font-family: $font-display;
  line-height: 1.15;
  letter-spacing: -0.025em;
}

h2 {
  font-size: clamp(1.25rem, 4vw, 2rem);
}

.dialog__body {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: $space-8 var(--inset) $space-32;

  section {
    margin-top: clamp(20px, 4vw, 28px);
  }
}

.dialog__meta {
  flex-wrap: wrap;
  gap: 0 $space-12;
  min-height: 44px;
  font-size: $type-meta;
  color: $muted;
}

h3 {
  font-size: 1.125rem;
  margin-bottom: $space-8;
}

p {
  max-width: 74ch;
  font-size: 1rem;
  line-height: 1.65;
  color: $muted;
}

.dialog__summary {
  color: $secondary;
  font-size: $type-body;
}

.dialog__result {
  border-bottom: 1px solid $border;
  padding-bottom: $space-24;

  h3 {
    font: 500 #{$type-meta} $mono;
    color: $primary;
  }

  p {
    color: $secondary;
    font-size: clamp(1.125rem, 2.6vw, 1.375rem);
    line-height: 1.45;
    font-weight: 500;
    letter-spacing: -0.02em;
  }
}

ul, .thumbnails {
  display: flex;
  flex-wrap: wrap;
  gap: $space-8;
}

.viewer {
  position: relative;
  container-type: size;
  width: 100%;
  aspect-ratio: 16 / 9;
  min-height: 180px;
  max-height: max(240px, 50dvh);
  background: $bg;
  border-radius: 10px;
  overflow: hidden;
}

.viewer--portrait {
  min-height: min(360px, 44dvh);
}

.viewer__zoom {
  position: absolute;
  z-index: 1;
  inset: 0;
  cursor: zoom-in;

  svg {
    position: absolute;
    bottom: $space-8;
    right: $space-8;
    width: 44px;
    padding: 10px;
    border: 1px solid $border-strong;
    border-radius: 50%;
    background: rgba($surface, 0.9);
  }
}

.viewer__pane {
  height: 100%;
  display: flex;
  overflow: auto;
}

.capture {
  display: block;
  position: relative;
  margin: auto;
  width: fit-content;
  max-width: 100%;

  img {
    max-height: 100cqh;
  }

  span {
    position: absolute;
    background: $elevated;
  }

  img[src$="/fictor360ai.webp"] ~ span {
    background: #e2e7ee;
  }
}

.viewer--zoomed {
  .viewer__zoom {
    inset: auto 0 0 auto;
    width: 60px;
    height: 60px;
    cursor: zoom-out;
  }

  .capture {
    flex: none;
    max-width: none;

    img {
      max-width: none;
      max-height: none;
    }
  }
}

.thumbnails {
  margin-top: $space-12;
  justify-content: center;

  button {
    width: min(84px, 21%);
    min-height: 48px;
    padding: 3px;
    border-radius: 6px;
    background: $bg;
    border: 2px solid transparent;

    &[aria-pressed='true'] {
      border-color: $primary;
    }
  }

  img {
    max-height: 44px;
  }
}
</style>
