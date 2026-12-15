<template>
  <section id="education" class="section edu" aria-labelledby="education-title">
    <div class="section__head">
      <h2 id="education-title" class="section__title">{{ t('education.title') }}</h2>
    </div>

    <div class="edu__grid">
      <div class="edu__col">
        <article v-for="edu in education" :key="edu.slug" class="edu-item">
          <div class="edu-item__top">
            <span class="edu-item__period">
              {{ formatDate(edu.startDate, locale) }} — {{ edu.finishDate ? formatDate(edu.finishDate, locale) : t('education.ongoing') }}
            </span>
            <span v-if="!edu.finishDate" class="edu-item__badge">{{ t('education.ongoing') }}</span>
          </div>
          <h3 class="edu-item__deg">{{ t(`education.${edu.slug}.degree`) }}</h3>
          <p class="edu-item__inst">{{ edu.institution }}</p>
          <p v-if="te(`education.${edu.slug}.focus`)">{{ t(`education.${edu.slug}.focus`) }}</p>
        </article>
      </div>

      <div class="certs">
        <h3 class="certs__title">{{ t('education.certifications_title') }}</h3>
        <ul class="certs__list">
          <li v-for="cert in certifications" :key="cert.id" class="cert">
            <span class="cert__title">{{ cert.title }}</span>
            <span class="cert__issuer">{{ cert.issuer }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { education, certifications } from '@/data/education'
import { formatDate } from '@/utils/portfolio'

const { t, te, locale } = useI18n()
</script>

<style lang="scss" scoped>
.edu__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  align-items: start;

  @media (max-width: $tablet) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

.edu__col {
  display: flex;
  flex-direction: column;
}

.edu-item {
  padding: 20px 0;
  border-top: 1px solid $border;
  display: flex;
  flex-direction: column;
  gap: 6px;

  &:first-child {
    padding-top: 0;
    border-top: 0;
  }
}

.edu-item__top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.edu-item__period {
  font-family: $mono;
  font-size: 12px;
  color: $primary;
}

.edu-item__badge {
  font-family: $mono;
  font-size: 10.5px;
  padding: 2px 8px;
  border-radius: 5px;
  color: $accent;
  border: 1px solid rgba($accent, 0.28);
  background: rgba($accent, 0.08);
}

.edu-item__deg {
  font-family: $font-display;
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.35;
  color: $secondary;
}

.edu-item__inst {
  font-size: 13.5px;
  color: $muted;
}

.certs {
  background: rgba($surface, 0.65);
  border: 1px solid $border;
  border-radius: 14px;
  padding: 24px;
}

.certs__title {
  font-family: $font-display;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: $secondary;
  margin-bottom: 14px;
}

.certs__list {
  display: flex;
  flex-direction: column;
}

.cert {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 0;
  border-top: 1px solid $border;

  &:first-child {
    border-top: 0;
    padding-top: 4px;
  }

  &:last-child {
    padding-bottom: 0;
  }
}

.cert__title {
  font-size: 13.5px;
  font-weight: 500;
  color: $secondary;
  line-height: 1.45;
}

.cert__issuer {
  font-family: $mono;
  font-size: 11px;
  color: $dim;
}
</style>
