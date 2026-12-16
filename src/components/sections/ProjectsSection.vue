<template>
  <section id="projects" class="section projects" aria-labelledby="projects-title">
    <div class="projects__header">
      <h2 id="projects-title" class="section__title">{{ t('projects.title') }}</h2>
      <button
        ref="toggle"
        type="button"
        class="text-link"
        :aria-expanded="expanded"
        aria-controls="project-list"
        @click="toggleCatalog"
      >
        {{ expanded ? t('projects.show_featured') : t('projects.view_all', { count: projectCatalog.all.length }) }}
        <svg class="chevron" viewBox="0 0 20 20" aria-hidden="true">
          <path d="m4 7 6 6 6-6" />
        </svg>
      </button>
    </div>

    <div id="project-list" :class="expanded ? 'catalog' : 'highlights'">
      <template v-if="expanded">
        <div ref="filterBar" class="filters" role="group" :aria-label="t('projects.filter_label')">
          <button
            v-for="(list, filter) in projectCatalog"
            :key="filter"
            type="button"
            class="btn btn--ghost"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ t('projects.filter_' + filter) }} <span>{{ list.length }}</span>
          </button>
        </div>
        <div class="results">
          <span role="status">{{ t('projects.count', { count: visibleProjects.length }) }}</span>
          <button v-if="activeFilter !== 'all'" type="button" class="text-link" @click="resetFilter">
            {{ t('projects.clear_filter') }} <span aria-hidden="true">×</span>
          </button>
        </div>
      </template>

      <article
        v-for="project in visibleProjects"
        :key="project.slug"
        class="project"
        :aria-labelledby="'project-' + project.slug"
      >
        <div v-if="!expanded" class="project__media">
          <div class="cover" :class="'cover--' + project.slug">
            <template v-if="coverOf(project)">
              <div class="cover__context" aria-hidden="true">
                <img :src="coverOf(project)" alt="" loading="lazy" />
              </div>
              <div class="cover__detail">
                <img
                  :src="coverOf(project)"
                  :alt="coverAlt(project)"
                  loading="lazy"
                />
              </div>
            </template>
            <span v-else aria-hidden="true">{{ t('projects.' + project.slug + '.name') }}</span>
          </div>
        </div>
        <div class="project__body">
          <div class="project__heading">
            <h3 :id="'project-' + project.slug">{{ t('projects.' + project.slug + '.name') }}</h3>
            <span v-if="project.status" class="badge" :class="{ 'badge--public': project.status === 'public' }">
              {{ t('projects.' + project.status + '_label') }}
            </span>
          </div>
          <p>{{ t('projects.' + project.slug + '.summary') }}</p>
          <ul v-if="!expanded" class="project__tech" :aria-label="t('projects.tech_label')">
            <li v-for="tech in project.technologies.slice(0, 3)" :key="tech">{{ tech }}</li>
          </ul>
          <div class="project__actions">
            <button
              type="button"
              class="text-link project__open"
              :aria-label="t('projects.open', { name: t('projects.' + project.slug + '.name') })"
              aria-haspopup="dialog"
              @click="openProject($event, project)"
            >
              {{ t('projects.see_details') }}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 10h15m-6-6 6 6-6 6" />
              </svg>
            </button>
            <a
              v-if="project.repoUrl"
              class="text-link project__repo"
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('projects.repo_label') + ': ' + t('projects.' + project.slug + '.name')"
            >
              GitHub
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 15 15 5M5 5h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { featuredProjects, projectCatalog } from '@/data/projects'
import type { IProject } from '@/interfaces/project'

const emit = defineEmits<{ (e: 'select', project: IProject): void }>()
const { t, te } = useI18n()
const toggle = ref<HTMLButtonElement>()
const filterBar = ref<HTMLElement>()
const expanded = ref(false)
const activeFilter = ref<keyof typeof projectCatalog>('all')
const visibleProjects = computed(() => expanded.value ? projectCatalog[activeFilter.value] : featuredProjects)
const coverOf = (project: IProject) => project.cover ?? project.images?.[0]

function coverAlt(project: IProject) {
  const key = 'projects.' + project.slug
  return t(te(key + '.cover_alt') ? key + '.cover_alt' : key + '.image_alt.0')
}

function resetFilter() {
  activeFilter.value = 'all'
  filterBar.value?.querySelector('button')?.focus()
}

async function toggleCatalog() {
  expanded.value = !expanded.value
  await nextTick()
  resetFilter()
  if (!expanded.value) toggle.value?.focus()
}

function openProject(event: MouseEvent, project: IProject) {
  // Safari doesn't focus buttons on pointer activation. Give the dialog a return target.
  const button = event.currentTarget as HTMLButtonElement
  button.focus({ preventScroll: true })
  emit('select', project)
}
</script>

<style lang="scss" scoped>
.projects {
  container-type: inline-size;
  overflow-wrap: anywhere;

  svg {
    width: 1.1em;
    height: 1.1em;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
}

.projects__header, .results {
  @include flex-between;
  flex-wrap: wrap;
  gap: $space-8;
}

.projects__header {
  margin-bottom: $space-24;

  [aria-expanded="true"] .chevron {
    transform: rotate(180deg);
  }
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: $space-8;

  button {
    padding-inline: $space-12;

    &[aria-pressed="true"] {
      background: $secondary;
      color: $bg;
    }
  }

  span {
    font-family: $mono;
  }
}

.results {
  min-height: 52px;
  font-size: $type-meta;
  color: $muted;
}

.project {
  position: relative;
  isolation: isolate;
}

.project__body {
  display: flex;
  flex-direction: column;
  gap: $space-12;
  min-width: 0;
}

.project__heading, .project__actions, .project__tech {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: $space-8 $space-12;
}

h3 {
  font: 700 1.25rem/1.2 $font-display;
  letter-spacing: -0.02em;
}

.badge {
  padding: 3px 7px;
  border-radius: 5px;
  background: $elevated;
  color: #b8c2d1;
  font-size: 0.75rem;
  line-height: 1.4;

  &--public {
    background: rgba($positive, 0.1);
    color: $positive;
  }
}

p {
  color: #b0b9c8;
  font-size: 0.9375rem;
  line-height: 1.55;
}

.project__tech {
  color: $muted;
  font: 400 $type-meta/1.5 $mono;
  gap: 4px $space-8;

  li + li::before {
    content: '·';
    margin-right: $space-8;
    color: $decoration;
  }
}

.project__actions {
  gap: $space-8 $space-24;
}

.project__open {
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  svg {
    transition: transform $transition-fast;
  }

  &:hover svg {
    transform: translateX(3px);
  }
}

.project__repo {
  position: relative;
  color: $secondary;
}

.highlights {
  display: grid;
  gap: $space-24;

  .project {
    display: flex;
    flex-direction: column;
    border: 1px solid $border;
    border-radius: 16px;
    overflow: hidden;
    background: $surface;
    transition: border-color $transition-fast;

    &:hover, &:focus-within {
      border-color: rgba($primary, 0.55);
    }
  }

  .project__body {
    padding: $space-24 20px $space-12;
    flex: 1;
  }

  p {
    flex: 1;
  }

  @container (min-width: 40rem) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @container (min-width: 59rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    .project:first-child {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 54% 1fr;

      .project__body {
        justify-content: center;
        padding: $space-32 8%;
        gap: $space-16;
      }

      h3 {
        font-size: 1.875rem;
      }

      p {
        font-size: 1.0625rem;
        flex: initial;
      }
    }
  }
}

.catalog {
  .project {
    padding-block: $space-16;
    border-top: 1px solid $border;

    &:hover h3 {
      color: $glow;
    }
  }

  .project__body {
    gap: $space-8 $space-24;
  }

  @container (min-width: 43rem) {
    .project__body {
      display: grid;
      grid-template-columns: 1fr 15rem;
    }

    .project__actions {
      grid-area: 1 / 2 / 3;
      align-self: center;
    }
  }
}

// Both frames use the same WebP. Coordinates are fractions of the original
// screenshot, so the selected region scales with the 16:9 cover.
@mixin crop($source-width, $x, $y, $width, $height) {
  aspect-ratio: calc($width / $height);

  img {
    width: calc(100% * $source-width / $width);
    max-width: none;
    position: absolute;
    left: calc(-100% * $x / $width);
    top: calc(-100% * $y / $height);
  }
}

.project__media {
  display: grid;
  container-type: inline-size;
  align-items: center;
  background: $bg;
}

.cover {
  @include flex-center;
  aspect-ratio: 16 / 9;
  position: relative;
  overflow: hidden;
  background: $elevated;
  font: 700 1.5rem/1.2 $font-display;
}

.cover__context, .cover__detail {
  position: absolute;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.3);
}

.cover__detail {
  width: 100%;
}

.cover--fictor360_ai {
  background: radial-gradient(ellipse at 35% 110%, #437264, transparent 68%),
    linear-gradient(115deg, #283a36, #0c2124);

  .cover__context {
    @include crop(1170, 105, 25, 598, 423);
    width: 54%;
    left: 5%;
    transform: rotate(-4deg);
  }

  .cover__detail {
    @include crop(1170, 905, 74, 265, 237);
    width: 54%;
    right: 5%;
  }

  @container (max-width: 28rem) {
    .cover__context {
      width: 61%;
      top: 6%;
      left: 9%;
    }

    .cover__detail {
      @include crop(1170, 905, 240, 265, 70);
      width: 79%;
      bottom: 8%;
    }
  }
}

.cover--arcade_ai {
  background: linear-gradient(125deg, #31254e, #19213d);

  .cover__context {
    @include crop(790, 170, 80, 258, 344);
    width: 36%;
    left: 6%;
  }

  .cover__detail {
    @include crop(790, 554, 173, 176, 143);
    width: 47%;
    right: 6%;
  }
}

.cover--hr_platform {
  background: linear-gradient(125deg, #233966, #53699a);

  .cover__context {
    @include crop(790, 186, 458, 531, 183);
    width: 83%;
    bottom: 8%;
  }

  .cover__detail {
    @include crop(790, 186, 207, 531, 96);
    width: 89%;
    top: 8%;
  }
}

.cover--super_app {
  background: linear-gradient(120deg, #354325, #687927);

  .cover__context {
    width: 23%;
    left: 7%;
    aspect-ratio: 1280 / 2629;
    outline: 3px solid $bg;

    // Hide the greeting and author on this particular app screen.
    &::before, &::after {
      content: '';
      position: absolute;
    }

    &::before {
      inset: 7% 10% 88% 3%;
      background: #c6d400;
    }

    &::after {
      inset: 82% 54% 12.75% 12%;
      background: #eae9ec;
    }
  }

  .cover__detail {
    @include crop(420, 44, 177, 333, 160);
    width: 59%;
    right: 6%;
  }
}
</style>
