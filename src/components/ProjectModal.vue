<template>
  <dialog ref="dialog" class="project-dialog" aria-labelledby="project-title" @close="emit('close')" @click="closeBackdrop">
    <template v-if="project">
      <header class="dialog__header">
        <span v-if="project.status" class="dialog__status" :class="{ 'dialog__status--public': project.status === 'public' }">
          {{ t('projects.' + project.status + '_label') }}
        </span>
        <button type="button" autofocus :aria-label="t('projects.close')" @click="dialog?.close()">
          {{ t('projects.close') }} <span aria-hidden="true">×</span>
        </button>
      </header>
      <div class="dialog__body">
        <p class="dialog__category">{{ t('projects.' + project.slug + '.category') }}</p>
        <h2 id="project-title">{{ t('projects.' + project.slug + '.name') }}</h2>
        <p class="dialog__description">{{ t('projects.' + project.slug + '.description') }}</p>
        <a v-if="project.repoUrl" class="dialog__repo btn btn--ghost" :href="project.repoUrl" target="_blank" rel="noopener noreferrer">
          {{ t('projects.repo_label') }} <span aria-hidden="true">↗</span>
        </a>
        <div class="dialog__tech">
          <span v-for="tech in project.technologies" :key="tech" class="chip">{{ tech }}</span>
        </div>
        <div class="dialog__story">
          <section v-for="part in ['problem', 'solution', 'result']" :key="part" :class="'dialog__' + part">
            <h3>{{ t('projects.' + part + '_label') }}</h3>
            <p>{{ t('projects.' + project.slug + '.' + part) }}</p>
          </section>
        </div>
        <section v-if="project.images?.length" class="dialog__media-section">
          <h3>{{ t('projects.screenshots_label') }}</h3>
          <div class="dialog__gallery">
            <a
              v-for="(src, index) in project.images"
              :key="src"
              :href="src"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('projects.enlarge', { number: index + 1 }) + ': ' + t('projects.' + project.slug + '.name')"
            >
              <img :src="src" :alt="t('projects.' + project.slug + '.image_alt') + ' (' + (index + 1) + ')'" loading="lazy" />
            </a>
          </div>
          <p class="dialog__hint">{{ t('projects.image_hint') }}</p>
        </section>
      </div>
    </template>
  </dialog>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import type { IProject } from '@/interfaces/project'

const props = defineProps<{ project: IProject | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const { t } = useI18n()
const dialog = ref<HTMLDialogElement | null>(null)

watch(() => props.project, project => {
  if (project) dialog.value?.showModal()
  else dialog.value?.close()
  document.body.style.overflow = project ? 'hidden' : ''
}, { flush: 'post' })

onUnmounted(() => {
  document.body.style.overflow = ''
})

function closeBackdrop(event: MouseEvent) {
  if (event.target !== dialog.value) return
  const bounds = dialog.value.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    dialog.value.close()
  }
}
</script>

<style scoped lang="scss">
.project-dialog {
  width: min(880px, calc(100% - 32px));
  max-height: calc(100dvh - 48px);
  margin: auto;
  border: 1px solid $border-strong;
  border-radius: 16px;
  padding: 0;
  background: $surface;
  color: $secondary;
  overscroll-behavior: contain;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.7);
}

.project-dialog::backdrop {
  background: rgba(6, 8, 13, 0.78);
  backdrop-filter: blur(6px);
}

.dialog__header {
  position: sticky;
  top: 0;
  background: rgba($surface, 0.94);
  backdrop-filter: blur(10px);
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 32px;
  border-bottom: 1px solid $border;
}

.dialog__status {
  font-family: $mono;
  font-size: 11px;
  padding: 4px 9px;
  border-radius: 5px;
  border: 1px solid $border;
  color: $muted;
  background: $elevated;

  &--public {
    color: $positive;
    border-color: rgba($positive, 0.25);
    background: rgba($positive, 0.08);
  }
}

.dialog__header button {
  min-height: 44px;
  padding: 8px 4px 8px 16px;
  font-size: 13.5px;
  font-weight: 500;
  color: $muted;
  transition: color $transition-fast;

  &:hover {
    color: $secondary;
  }
}

.dialog__body {
  padding: 32px;
}

.dialog__category {
  font-size: 13px;
  font-weight: 500;
  color: $primary;
  margin-bottom: 10px;
}

h2 {
  font-family: $font-display;
  font-size: clamp(26px, 3.8vw, 38px);
  letter-spacing: -0.03em;
  font-weight: 700;
  line-height: 1.15;
  color: $secondary;
  margin-bottom: 16px;
}

p {
  font-size: 14.5px;
  line-height: 1.75;
  color: $muted;
}

.dialog__description {
  font-size: 15.5px;
  color: rgba($secondary, 0.85);
}

.dialog__repo {
  margin-top: 20px;
  width: fit-content;
}

.dialog__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 22px 0 30px;
}

.dialog__story {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.dialog__story section {
  padding: 20px;
  border-radius: 12px;
  background: rgba($bg, 0.45);
  border: 1px solid $border;
}

.dialog__story .dialog__result {
  grid-column: 1 / -1;
  border-color: rgba($primary, 0.28);
  background: rgba($primary, 0.06);
}

.dialog__result h3 {
  color: $primary;
}

h3 {
  font-family: $font-display;
  font-size: 16px;
  font-weight: 700;
  color: $secondary;
  margin-bottom: 10px;
}

.dialog__media-section {
  margin-top: 32px;
}

.dialog__gallery {
  display: grid;
  gap: 16px;
}

.dialog__gallery a {
  display: block;
  background: $bg;
  border: 1px solid $border;
  padding: 14px;
  border-radius: 12px;
}

.dialog__gallery img {
  max-height: 440px;
  width: auto;
  max-width: 100%;
  margin: auto;
  object-fit: contain;
  border-radius: 6px;
}

.dialog__hint {
  margin-top: 10px;
  font-size: 12.5px;
  color: $dim;
}

@media (max-width: 650px) {
  .dialog__body {
    padding: 22px 20px;
  }

  .dialog__header {
    padding-inline: 20px;
  }

  .dialog__story {
    grid-template-columns: 1fr;
  }
}
</style>
