<template>
  <section id="projects" class="section projects" aria-labelledby="projects-title">
    <div class="projects__header">
      <div class="section__head projects__head">
        <h2 id="projects-title" class="section__title">{{ t('projects.title') }}</h2>
        <p class="section__sub">{{ t('projects.intro') }}</p>
      </div>

      <div class="projects__filters" role="tablist" :aria-label="t('projects.title')">
        <button
          v-for="filter in FILTERS"
          :key="filter.id"
          type="button"
          role="tab"
          class="filter-tab"
          :class="{ active: activeFilter === filter.id }"
          :aria-selected="activeFilter === filter.id"
          @click="activeFilter = filter.id"
        >
          <span>{{ t(filter.labelKey) }}</span>
          <span class="filter-tab__count">{{ filterCounts[filter.id] }}</span>
        </button>
      </div>
    </div>

    <template v-if="activeFilter === 'all'">
      <!-- Lead featured case study -->
      <article v-if="leadProject" class="lead-card" :aria-labelledby="`project-${leadProject.slug}`">
        <div class="lead-card__media">
          <img
            v-if="leadProject.images?.[0]"
            :src="leadProject.images[0]"
            :alt="t(`projects.${leadProject.slug}.image_alt`)"
            loading="eager"
          />
        </div>
        <div class="lead-card__body">
          <div class="card-meta">
            <span class="card-category">{{ t(`projects.${leadProject.slug}.category`) }}</span>
            <span v-if="leadProject.status" class="status-badge" :class="`status-badge--${leadProject.status}`">
              {{ t(`projects.${leadProject.status}_label`) }}
            </span>
          </div>
          <h3 :id="`project-${leadProject.slug}`" class="lead-card__title">{{ t(`projects.${leadProject.slug}.name`) }}</h3>
          <p class="lead-card__desc">{{ t(`projects.${leadProject.slug}.description`) }}</p>
          <div class="card-tech">
            <span v-for="tech in leadProject.technologies.slice(0, 6)" :key="tech" class="chip chip--sm">{{ tech }}</span>
          </div>
          <div class="card-actions">
            <button
              class="card-action-primary"
              type="button"
              :aria-label="t('projects.open', { name: t(`projects.${leadProject.slug}.name`) })"
              @click="emit('select', leadProject)"
            >
              {{ t('projects.see_details') }} <span class="card-arrow" aria-hidden="true">→</span>
            </button>
            <a
              v-if="leadProject.repoUrl"
              class="card-action-repo"
              :href="leadProject.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('projects.repo_label') + ': ' + leadProject.title"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      <!-- Visual featured showcase grid (2 columns) -->
      <div class="showcase-grid">
        <article
          v-for="proj in featuredVisualProjects"
          :key="proj.slug"
          class="showcase-card"
          :aria-labelledby="`project-${proj.slug}`"
        >
          <div class="showcase-card__media" :class="{ 'showcase-card__media--mobile': isMobileShot(proj.slug) }">
            <div v-if="isMobileShot(proj.slug)" class="phone-frame">
              <img
                :src="proj.images![0]"
                :alt="t(`projects.${proj.slug}.image_alt`)"
                loading="lazy"
              />
            </div>
            <img
              v-else-if="proj.images?.[0]"
              :src="proj.images[0]"
              :alt="t(`projects.${proj.slug}.image_alt`)"
              loading="lazy"
            />
          </div>

          <div class="showcase-card__body">
            <div class="card-meta">
              <span class="card-category">{{ t(`projects.${proj.slug}.category`) }}</span>
              <span v-if="proj.status" class="status-badge" :class="`status-badge--${proj.status}`">
                {{ t(`projects.${proj.status}_label`) }}
              </span>
            </div>
            <h3 :id="`project-${proj.slug}`" class="showcase-card__title">{{ t(`projects.${proj.slug}.name`) }}</h3>
            <p class="showcase-card__desc">{{ t(`projects.${proj.slug}.summary`) }}</p>
            <div class="card-tech">
              <span v-for="tech in proj.technologies.slice(0, 5)" :key="tech" class="chip chip--sm">{{ tech }}</span>
            </div>
            <div class="card-actions">
              <button
                class="card-action-primary"
                type="button"
                :aria-label="t('projects.open', { name: t(`projects.${proj.slug}.name`) })"
                @click="emit('select', proj)"
              >
                {{ t('projects.see_details') }} <span class="card-arrow" aria-hidden="true">→</span>
              </button>
              <a
                v-if="proj.repoUrl"
                class="card-action-repo"
                :href="proj.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="t('projects.repo_label') + ': ' + proj.title"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Remaining projects & open-source agents -->
      <div class="archive">
        <h3 class="archive__heading">{{ t('projects.more_title') }}</h3>
        <div class="archive__grid">
          <article
            v-for="proj in archiveProjects"
            :key="proj.slug"
            class="archive-card"
            :aria-labelledby="`project-${proj.slug}`"
          >
            <div v-if="proj.images?.[0]" class="archive-card__thumb">
              <img
                :src="proj.images[0]"
                :alt="t(`projects.${proj.slug}.image_alt`)"
                loading="lazy"
              />
            </div>
            <div class="archive-card__body">
              <div class="card-meta">
                <span class="card-category">{{ t(`projects.${proj.slug}.category`) }}</span>
                <span v-if="proj.status" class="status-badge" :class="`status-badge--${proj.status}`">
                  {{ t(`projects.${proj.status}_label`) }}
                </span>
              </div>
              <h4 :id="`project-${proj.slug}`" class="archive-card__title">{{ t(`projects.${proj.slug}.name`) }}</h4>
              <p class="archive-card__desc">{{ t(`projects.${proj.slug}.description`) }}</p>
              <div class="card-tech">
                <span v-for="tech in proj.technologies.slice(0, 4)" :key="tech" class="chip chip--sm">{{ tech }}</span>
              </div>
              <div class="card-actions">
                <button
                  class="card-action-primary"
                  type="button"
                  :aria-label="t('projects.open', { name: t(`projects.${proj.slug}.name`) })"
                  @click="emit('select', proj)"
                >
                  {{ t('projects.see_details') }} <span class="card-arrow" aria-hidden="true">→</span>
                </button>
                <a
                  v-if="proj.repoUrl"
                  class="card-action-repo"
                  :href="proj.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="t('projects.repo_label') + ': ' + proj.title"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </template>

    <!-- Filtered view -->
    <div v-else class="showcase-grid showcase-grid--filtered">
      <article
        v-for="proj in filteredProjects"
        :key="proj.slug"
        class="showcase-card"
        :class="{ 'showcase-card--no-media': !proj.images?.length }"
        :aria-labelledby="`project-${proj.slug}`"
      >
        <div
          v-if="proj.images?.[0]"
          class="showcase-card__media"
          :class="{ 'showcase-card__media--mobile': isMobileShot(proj.slug) }"
        >
          <div v-if="isMobileShot(proj.slug)" class="phone-frame">
            <img
              :src="proj.images[0]"
              :alt="t(`projects.${proj.slug}.image_alt`)"
              loading="lazy"
            />
          </div>
          <img
            v-else
            :src="proj.images[0]"
            :alt="t(`projects.${proj.slug}.image_alt`)"
            loading="lazy"
          />
        </div>

        <div class="showcase-card__body">
          <div class="card-meta">
            <span class="card-category">{{ t(`projects.${proj.slug}.category`) }}</span>
            <span v-if="proj.status" class="status-badge" :class="`status-badge--${proj.status}`">
              {{ t(`projects.${proj.status}_label`) }}
            </span>
          </div>
          <h3 :id="`project-${proj.slug}`" class="showcase-card__title">{{ t(`projects.${proj.slug}.name`) }}</h3>
          <p class="showcase-card__desc">{{ t(`projects.${proj.slug}.description`) }}</p>
          <div class="card-tech">
            <span v-for="tech in proj.technologies.slice(0, 5)" :key="tech" class="chip chip--sm">{{ tech }}</span>
          </div>
          <div class="card-actions">
            <button
              class="card-action-primary"
              type="button"
              :aria-label="t('projects.open', { name: t(`projects.${proj.slug}.name`) })"
              @click="emit('select', proj)"
            >
              {{ t('projects.see_details') }} <span class="card-arrow" aria-hidden="true">→</span>
            </button>
            <a
              v-if="proj.repoUrl"
              class="card-action-repo"
              :href="proj.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('projects.repo_label') + ': ' + proj.title"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { projects } from '@/data/projects'
import type { IProject } from '@/interfaces/project'

type FilterId = 'all' | 'ai' | 'fullstack' | 'mobile_data' | 'public'

const emit = defineEmits<{ (e: 'select', project: IProject): void }>()

const { t } = useI18n()
const activeFilter = ref<FilterId>('all')

const FILTERS: Array<{ id: FilterId; labelKey: string }> = [
  { id: 'all', labelKey: 'projects.filter_all' },
  { id: 'ai', labelKey: 'projects.filter_ai' },
  { id: 'fullstack', labelKey: 'projects.filter_fullstack' },
  { id: 'mobile_data', labelKey: 'projects.filter_mobile_data' },
  { id: 'public', labelKey: 'projects.filter_public' }
]

const PROJECT_GROUPS: Record<string, Array<Exclude<FilterId, 'all' | 'public'>>> = {
  fictor360_ai: ['ai', 'fullstack'],
  hr_platform: ['ai', 'fullstack'],
  tetris_ai: ['ai', 'fullstack'],
  agente_financeiro: ['ai'],
  super_app: ['fullstack', 'mobile_data'],
  yt_signals: ['ai', 'fullstack'],
  ask_about_me: ['ai'],
  theo_glpi: ['ai'],
  candidate_portal: ['fullstack', 'ai'],
  fictor360_pbi: ['fullstack', 'mobile_data'],
  data_pipeline: ['mobile_data'],
  filmoteca_tmdb: ['mobile_data']
}

const FEATURED_SLUGS = new Set([
  'fictor360_ai',
  'hr_platform',
  'tetris_ai',
  'yt_signals',
  'candidate_portal',
  'super_app',
  'filmoteca_tmdb'
])
const MOBILE_SHOT_SLUGS = new Set(['super_app', 'filmoteca_tmdb'])

const isMobileShot = (slug: string) => MOBILE_SHOT_SLUGS.has(slug)

const matchesFilter = (proj: IProject, filter: FilterId) => {
  if (filter === 'all') return true
  if (filter === 'public') return proj.status === 'public'
  return PROJECT_GROUPS[proj.slug]?.includes(filter) ?? false
}

const filterCounts = computed<Record<FilterId, number>>(() => ({
  all: projects.length,
  ai: projects.filter(p => matchesFilter(p, 'ai')).length,
  fullstack: projects.filter(p => matchesFilter(p, 'fullstack')).length,
  mobile_data: projects.filter(p => matchesFilter(p, 'mobile_data')).length,
  public: projects.filter(p => matchesFilter(p, 'public')).length
}))

const leadProject = computed(() => projects.find(p => p.slug === 'fictor360_ai') ?? projects[0])
const featuredVisualProjects = computed(() =>
  ['hr_platform', 'tetris_ai', 'yt_signals', 'candidate_portal', 'super_app', 'filmoteca_tmdb']
    .map(slug => projects.find(p => p.slug === slug))
    .filter((p): p is IProject => Boolean(p))
)
const archiveProjects = computed(() => projects.filter(p => !FEATURED_SLUGS.has(p.slug)))
const filteredProjects = computed(() => projects.filter(p => matchesFilter(p, activeFilter.value)))
</script>

<style lang="scss" scoped>
.projects__header {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 36px;
}

.projects__head {
  margin-bottom: 0;
}

.projects__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid $border;
  background: rgba($surface, 0.7);
  font-size: 13px;
  font-weight: 500;
  color: $muted;
  transition: border-color $transition-fast, background-color $transition-fast, color $transition-fast;

  &:hover {
    color: $secondary;
    border-color: $border-strong;
  }

  &.active {
    background: $secondary;
    border-color: $secondary;
    color: $bg;

    .filter-tab__count {
      color: rgba($bg, 0.68);
    }
  }
}

.filter-tab__count {
  font-family: $mono;
  font-size: 11px;
  color: $dim;
}

/* Shared card micro-elements */
.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  flex-wrap: wrap;
}

.card-category {
  font-size: 12px;
  font-weight: 500;
  color: $primary;
  line-height: 1.35;
}

.status-badge {
  font-family: $mono;
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 5px;
  border: 1px solid $border;
  color: $muted;
  background: rgba($elevated, 0.7);

  &--public {
    color: $positive;
    border-color: rgba($positive, 0.25);
    background: rgba($positive, 0.08);
  }
}

.card-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  margin-top: auto;
  border-top: 1px solid $border;
}

.card-action-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  font-size: 13.5px;
  font-weight: 500;
  color: $secondary;
  transition: color $transition-fast;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
  }
}

.card-action-repo {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 40px;
  padding: 0 4px;
  font-size: 13px;
  font-weight: 500;
  color: $muted;
  transition: color $transition-fast;

  &:hover {
    color: $primary;
  }
}

.card-arrow {
  color: $primary;
  transition: transform $transition-fast;
}

/* Lead featured card */
.lead-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  background: $surface;
  border: 1px solid $border;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 24px;
  transition: border-color $transition-base, transform $transition-base;

  &:hover,
  &:focus-within {
    border-color: $border-strong;
    transform: translateY(-2px);

    .card-action-primary {
      color: #ffffff;
    }

    .card-arrow {
      transform: translateX(4px);
    }

    .lead-card__media img {
      transform: scale(1.02);
    }
  }

  @media (max-width: $tablet) {
    grid-template-columns: 1fr;
  }
}

.lead-card__media {
  background: radial-gradient(circle at 35% 30%, rgba($primary, 0.1), #0b0e16 78%);
  border-right: 1px solid $border;
  padding: 20px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: auto;
    max-height: 360px;
    object-fit: contain;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
    transition: transform $transition-slow;
  }

  @media (max-width: $tablet) {
    border-right: 0;
    border-bottom: 1px solid $border;
    padding: 16px;

    img {
      max-height: 300px;
    }
  }
}

.lead-card__body {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: $mobile) {
    padding: 22px 20px;
  }
}

.lead-card__title {
  font-family: $font-display;
  font-size: clamp(22px, 2.5vw, 28px);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: $secondary;
}

.lead-card__desc {
  font-size: 14.5px;
  line-height: 1.7;
  color: $muted;
}

/* Visual 2-up showcase grid */
.showcase-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}

.showcase-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: $surface;
  border: 1px solid $border;
  border-radius: 14px;
  overflow: hidden;
  transition: border-color $transition-base, transform $transition-base;

  &:hover,
  &:focus-within {
    border-color: $border-strong;
    transform: translateY(-2px);

    .card-action-primary {
      color: #ffffff;
    }

    .card-arrow {
      transform: translateX(4px);
    }

    .showcase-card__media > img {
      transform: scale(1.025);
    }
  }
}

.showcase-card__media {
  aspect-ratio: 16 / 10;
  background: #0e111a;
  border-bottom: 1px solid $border;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform $transition-slow;
  }
}

.showcase-card__media--mobile {
  background: radial-gradient(circle at 50% 25%, rgba($primary, 0.14), rgba($bg, 0.92) 75%);
  padding: 20px 24px 0;
  align-items: flex-start;
}

.phone-frame {
  width: min(210px, 52%);
  aspect-ratio: 9 / 17.5;
  border-radius: 22px 22px 0 0;
  border: 4px solid #222736;
  border-bottom: 0;
  background: #0b0d12;
  overflow: hidden;
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.55);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
}

.showcase-card__body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 13px;
  flex: 1;

  @media (max-width: $mobile) {
    padding: 20px;
  }
}

.showcase-card__title {
  font-family: $font-display;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: $secondary;
}

.showcase-card__desc {
  font-size: 14px;
  line-height: 1.65;
  color: $muted;
  flex: 1;
}

/* Archive / More projects */
.archive {
  margin-top: 52px;
  padding-top: 40px;
  border-top: 1px solid $border;
}

.archive__heading {
  font-family: $font-display;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $secondary;
  margin-bottom: 24px;
}

.archive__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: $tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
  }
}

.archive-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: rgba($surface, 0.75);
  border: 1px solid $border;
  border-radius: 12px;
  overflow: hidden;
  transition: border-color $transition-base, transform $transition-base;

  &:hover,
  &:focus-within {
    border-color: $border-strong;
    transform: translateY(-2px);

    .card-action-primary {
      color: #ffffff;
    }

    .card-arrow {
      transform: translateX(4px);
    }
  }
}

.archive-card__thumb {
  aspect-ratio: 16 / 9;
  background: #0e111a;
  border-bottom: 1px solid $border;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
}

.archive-card__body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  flex: 1;
}

.archive-card__title {
  font-family: $font-display;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
  color: $secondary;
}

.archive-card__desc {
  font-size: 13.5px;
  line-height: 1.65;
  color: $muted;
  flex: 1;
}
</style>
