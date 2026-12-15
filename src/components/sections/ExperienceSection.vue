<template>
  <section id="experience" class="section" aria-labelledby="experience-title">
    <div class="section__head">
      <h2 id="experience-title" class="section__title">{{ t('experience.title') }}</h2>
    </div>

    <article
      v-for="job in jobs"
      :key="job.slug"
      class="job"
      :aria-labelledby="`role-${job.slug} company-${job.slug}`"
    >
      <h3 :id="'role-' + job.slug" class="job__role">
        <span v-for="part in t(`experience.${job.slug}.role`).split(' · ')" :key="part">{{ part }}</span>
      </h3>
      <div class="job__meta">
        <p :id="'company-' + job.slug" class="job__company">
          {{ job.companyKey ? t(job.companyKey) : job.company }}
        </p>
        <p class="job__dates">
          <time :datetime="job.startDate">{{ formatDate(job.startDate, locale) }}</time>
          —
          <time v-if="job.finishDate" :datetime="job.finishDate">{{ formatDate(job.finishDate, locale) }}</time>
          <span v-else class="accent">{{ t('experience.present') }}</span>
        </p>
        <p v-if="job.location || job.workMode" class="job__location">
          {{ [job.location, job.workMode && t('experience.' + job.workMode)].filter(Boolean).join(' · ') }}
        </p>
      </div>

      <div class="job__content">
        <p>{{ t(`experience.${job.slug}.summary`) }}</p>
        <details>
          <summary
            class="text-link"
            :aria-labelledby="`toggle-${job.slug} role-${job.slug} company-${job.slug}`"
          >
            <span :id="'toggle-' + job.slug">
              <span class="show">{{ t('experience.show_details') }}</span>
              <span class="hide">{{ t('experience.hide_details') }}</span>
            </span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6" /></svg>
          </summary>
          <div v-if="job.projects.length" class="job__projects">
            <button
              v-for="project in job.projects"
              :key="project.slug"
              type="button"
              class="text-link"
              aria-haspopup="dialog"
              :aria-label="t('projects.open', { name: t(`projects.${project.slug}.name`) })"
              @click="openProject($event, project)"
            >
              {{ t(`projects.${project.slug}.name`) }}
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6" /></svg>
            </button>
          </div>
          <p
            v-for="paragraph in t(`experience.${job.slug}.description`).split('\n\n')"
            :key="paragraph"
            class="job__description"
          >{{ paragraph }}</p>
          <ul class="job__skills" :aria-label="t('experience.skills_label')">
            <li v-for="skill in job.skills" :key="skill" class="chip chip--sm">
              {{ te('experience.skill_names.' + skill) ? t('experience.skill_names.' + skill) : skill }}
            </li>
          </ul>
        </details>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import type { IProject } from '@/interfaces/project'
import { formatDate } from '@/utils/portfolio'

const { t, te, locale } = useI18n()
const emit = defineEmits<{ (e: 'select-project', project: IProject): void }>()
const jobs = experiences.map(job => ({
  ...job,
  projects: projects.filter(project => job.projectSlugs?.includes(project.slug))
}))

function openProject(event: MouseEvent, project: IProject) {
  // Pointer activation in Safari needs an explicit focus target for dialog dismissal.
  const button = event.currentTarget as HTMLButtonElement
  button.focus({ preventScroll: true })
  emit('select-project', project)
}
</script>

<style lang="scss" scoped>
.job {
  display: grid;
  grid-template-columns: clamp(260px, 27%, 300px) minmax(0, 1fr);
  gap: $space-8 $space-32;
  border-top: 1px solid $border-strong;
  padding-block: $space-24 $space-12;
  overflow-wrap: anywhere;

  &:last-child {
    padding-bottom: 0;
  }

  @media (max-width: $mobile) {
    grid-template-columns: minmax(0, 1fr);
    gap: $space-12;
  }
}

.job__role {
  font-family: $font-display;
  font-size: clamp(1.1875rem, 1rem + 0.5vw, 1.4375rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.25;
  text-wrap: balance;

  span + span {
    @media (width > $mobile) {
      &::before {
        content: ' · ';
      }
    }

    @media (max-width: $mobile) {
      display: block;
      margin-top: 2px;
      font-size: 1rem;
      font-weight: 600;
    }
  }
}

.job__meta {
  line-height: 1.6;

  @media (width > $mobile) {
    grid-column: 1;
    grid-row: 1 / 3;
  }
}

.job__company {
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.job__dates, .job__location {
  font-size: $type-meta;
  color: $muted;
}

.job__dates {
  font-family: $mono;
  margin-top: 4px;
}

.job__content {
  line-height: 1.6;
  color: rgba($secondary, 0.86);
}

summary {
  cursor: pointer;
  margin-top: 4px;

  &::-webkit-details-marker {
    display: none;
  }
}

details:not([open]) .hide, details[open] .show {
  display: none;
}

svg {
  width: 1.1em;
  height: 1.1em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

details[open] summary svg {
  transform: rotate(180deg);
}

.job__projects, .job__skills {
  display: flex;
  flex-wrap: wrap;
  gap: $space-8 $space-24;
}

.job__description {
  color: $muted;
  font-size: 1rem;
  margin-top: $space-12;
}

.job__skills {
  gap: $space-8;
  margin-block: $space-16 $space-12;
}
</style>
