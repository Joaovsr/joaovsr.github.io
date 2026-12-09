<template>
  <section id="now" class="section now" aria-labelledby="now-title">
    <div class="now__header">
      <div class="section__head now__head">
        <h2 id="now-title" class="section__title">{{ t('now.title') }}</h2>
        <p class="section__sub">{{ t('now.sub') }}</p>
      </div>
      <span class="now__updated">{{ t('now.updated') }}</span>
    </div>

    <div class="now__grid">
      <article v-for="item in nowItems" :key="item.id" class="now-card">
        <span class="now-card__tag">{{ t(`now.items.${item.id}.tag`) }}</span>
        <h3 class="now-card__title">{{ t(`now.items.${item.id}.title`) }}</h3>
        <p class="now-card__body">{{ t(`now.items.${item.id}.body`) }}</p>

        <div v-if="item.projectSlugs?.length" class="now-card__links">
          <button
            v-for="proj in resolveProjects(item.projectSlugs)"
            :key="proj.slug"
            type="button"
            class="now-card__pill"
            @click="emit('select-project', proj)"
          >
            {{ t(`projects.${proj.slug}.name`) }} <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { nowItems } from '@/data/now'
import { projects } from '@/data/projects'
import type { IProject } from '@/interfaces/project'

const emit = defineEmits<{ (e: 'select-project', project: IProject): void }>()
const { t } = useI18n()

function resolveProjects(slugs: string[]): IProject[] {
  return slugs
    .map(slug => projects.find(p => p.slug === slug))
    .filter((p): p is IProject => Boolean(p))
}
</script>

<style lang="scss" scoped>
.now__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 36px;
}

.now__head {
  margin-bottom: 0;
}

.now__updated {
  font-family: $mono;
  font-size: 11.5px;
  color: $accent;
  padding: 5px 11px;
  border-radius: 7px;
  border: 1px solid rgba($accent, 0.28);
  background: rgba($accent, 0.08);
}

.now__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: $tablet) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

.now-card {
  background: rgba($surface, 0.72);
  border: 1px solid $border;
  border-radius: 14px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.now-card__tag {
  font-family: $mono;
  font-size: 11px;
  color: $primary;
}

.now-card__title {
  font-family: $font-display;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;
  color: $secondary;
}

.now-card__body {
  font-size: 14px;
  line-height: 1.68;
  color: $muted;
  flex: 1;
}

.now-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 8px;
}

.now-card__pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 34px;
  padding: 5px 10px;
  border-radius: 7px;
  border: 1px solid $border-strong;
  background: rgba($bg, 0.55);
  font-size: 12px;
  font-weight: 500;
  color: $secondary;
  transition: border-color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: rgba($primary, 0.55);
    background: rgba($primary, 0.1);
  }
}
</style>
