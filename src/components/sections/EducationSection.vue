<template>
  <section id="education" class="section edu" aria-labelledby="education-title">
    <div>
      <h2 id="education-title" class="section__title">{{ t('education.title') }}</h2>
      <ul>
        <li v-for="edu in education" :key="edu.slug" class="degree">
          <span class="eyebrow">
            {{ formatDate(edu.startDate, locale) }} — {{ edu.finishDate ? formatDate(edu.finishDate, locale) : t('education.ongoing') }}
          </span>
          <h3>{{ t(`education.${edu.slug}.degree`) }}</h3>
          <p>{{ edu.institution }}</p>
          <p v-if="te(`education.${edu.slug}.focus`)" class="degree__focus">{{ t(`education.${edu.slug}.focus`) }}</p>
        </li>
      </ul>
    </div>

    <div class="certs">
      <h3 class="section__title">{{ t('education.certifications_title') }}</h3>
      <ul>
        <li v-for="cert in featured" :key="cert.id">
          {{ cert.title }}
          <p>{{ cert.issuer }}</p>
        </li>
      </ul>
      <details v-if="remaining.length">
        <summary class="text-link">
          <span class="show">{{ t('education.more', { count: remaining.length }) }}</span>
          <span class="hide">{{ t('education.less') }}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </summary>
        <ul>
          <li v-for="cert in remaining" :key="cert.id">
            {{ cert.title }}
            <p>{{ cert.issuer }}</p>
          </li>
        </ul>
      </details>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { education, certifications } from '@/data/education'
import { formatDate } from '@/utils/portfolio'

const { t, te, locale } = useI18n()
const featured = certifications.slice(0, 3)
const remaining = certifications.slice(featured.length)
</script>

<style lang="scss" scoped>
.edu {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: $space-64;
  overflow-wrap: anywhere;

  @include mobile {
    grid-template-columns: minmax(0, 1fr);
    gap: $space-32;
  }
}

.section__title {
  margin-bottom: $space-24;
}

li {
  border-top: 1px solid $border;
  padding-block: $space-16;
  line-height: 1.5;

  p {
    color: $muted;
    font-size: $type-meta;
    font-weight: 400;
    margin-top: 4px;
  }
}

.degree h3 {
  font: 700 clamp(1.125rem, 1rem + 0.4vw, 1.375rem)/1.3 $font-display;
  letter-spacing: -0.02em;
  text-wrap: balance;
  margin-top: $space-8;
}

p.degree__focus {
  font-size: 1rem;
  margin-top: $space-12;
}

.degree:last-child {
  padding-bottom: 0;
}

.certs li {
  font-weight: 500;
}

summary {
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    width: 1.1em;
  }
}

details:not([open]) .hide, details[open] .show {
  display: none;
}

details[open] summary svg {
  transform: rotate(180deg);
}
</style>
