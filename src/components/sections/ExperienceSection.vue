<template>
  <section id="experience" class="section exp" aria-labelledby="experience-title">
    <div class="section__head">
      <h2 id="experience-title" class="section__title">{{ t('experience.title') }}</h2>
    </div>

    <div class="exp__list">
      <article v-for="exp in experiences" :key="exp.slug" class="exp-row">
        <div class="exp-row__meta">
          <p class="exp-row__period">
            {{ fmt(exp.startDate) }} — {{ exp.finishDate ? fmt(exp.finishDate) : t('experience.present') }}
          </p>
          <p class="exp-row__company">
            {{ exp.companyKey ? t(exp.companyKey) : exp.company }}
          </p>
          <p v-if="exp.location || exp.workMode" class="exp-row__location">
            {{ exp.location }}<template v-if="exp.location && exp.workMode"> · </template><template v-if="exp.workMode">{{ t(`experience.${exp.workMode}`) }}</template>
          </p>
        </div>

        <div class="exp-row__content">
          <h3 class="exp-row__role">{{ t(`experience.${exp.slug}.role`) }}</h3>

          <template v-if="paragraphsFor(exp.slug).length > 1">
            <p class="exp-row__lead">{{ paragraphsFor(exp.slug)[0] }}</p>
            <ul class="exp-row__bullets">
              <li v-for="(item, idx) in paragraphsFor(exp.slug).slice(1)" :key="idx">{{ item }}</li>
            </ul>
          </template>
          <p v-else class="exp-row__lead">{{ paragraphsFor(exp.slug)[0] }}</p>

          <div class="exp-row__skills">
            <span v-for="s in exp.skills" :key="s" class="chip chip--sm">{{ s }}</span>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { experiences } from '@/data/experience'
import { formatDate } from '@/utils/portfolio'

const { t, locale } = useI18n()
const fmt = (date: string) => formatDate(date, locale.value)

function paragraphsFor(slug: string): string[] {
  return t(`experience.${slug}.description`)
    .split(/\n{2,}/)
    .map(p => p.trim())
    .filter(Boolean)
}
</script>

<style lang="scss" scoped>
.exp__list {
  display: flex;
  flex-direction: column;
}

.exp-row {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 20px 44px;
  padding: 32px 0;
  border-top: 1px solid $border;

  &:last-child {
    padding-bottom: 0;
  }

  @media (max-width: $tablet) {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 16px 28px;
  }

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 26px 0;
  }
}

.exp-row__meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 3px;
}

.exp-row__period {
  font-family: $mono;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: $primary;
}

.exp-row__company {
  font-size: 14.5px;
  font-weight: 600;
  color: $secondary;
}

.exp-row__location {
  font-size: 12.5px;
  color: $dim;
  line-height: 1.5;
}

.exp-row__content {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.exp-row__role {
  font-family: $font-display;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: $secondary;
}

.exp-row__lead {
  font-size: 14.5px;
  line-height: 1.72;
  color: rgba($secondary, 0.86);
  max-width: 68ch;
}

.exp-row__bullets {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 68ch;

  li {
    position: relative;
    padding-left: 16px;
    font-size: 14px;
    line-height: 1.68;
    color: $muted;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 10px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: $dim;
    }
  }
}

.exp-row__skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
}
</style>
