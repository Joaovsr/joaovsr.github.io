<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="skills__head">
      <h2 id="skills-title" class="section__title">{{ t('skills.title') }}</h2>
      <button
        type="button"
        class="text-link"
        aria-controls="skills-list"
        :aria-expanded="expanded"
        @click="expanded = !expanded; selectedId = null"
      >
        {{ expanded ? t('skills.highlights') : t('skills.all', { count: skills.length }) }}
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12" /><path v-if="!expanded" d="M10 4v12" /></svg>
      </button>
    </div>

    <div id="skills-list">
      <div v-for="group in expanded ? catalog : highlights" :key="group.key" class="skill-group">
        <h3>{{ t('skills.categories.' + group.key) }}</h3>
        <div class="skill-group__items">
          <template v-for="{ id, name, icon, matches } in group.items" :key="id">
            <button
              v-if="matches.length"
              :id="'skill-' + id"
              type="button"
              class="skill chip chip--skill"
              :aria-pressed="selectedId === id"
              :aria-label="t('skills.count', { name, count: matches.length }, matches.length)"
              :aria-controls="selectedId === id ? 'skill-results' : undefined"
              @click="toggleSkill(id)"
            >
              <component :is="icon" v-if="icon" aria-hidden="true" />
              <span>{{ name }}</span>
              <span class="skill__count">{{ matches.length }}</span>
            </button>
            <span v-else class="skill">
              <component :is="icon" v-if="icon" aria-hidden="true" />
              <span>{{ name }}</span>
            </span>

            <section v-if="selectedId === id" id="skill-results" aria-labelledby="skill-results-title">
              <div class="results__head">
                <h4 id="skill-results-title">{{ t('skills.used_in', { name }) }}</h4>
                <button type="button" class="text-link" @click="toggleSkill(id)">
                  {{ t('skills.clear') }}
                </button>
              </div>
              <div class="results__projects">
                <button
                  v-for="project in matches"
                  :key="project.slug"
                  type="button"
                  class="skill-match"
                  aria-haspopup="dialog"
                  :aria-label="t('projects.open', { name: t('projects.' + project.slug + '.name') })"
                  @click="openProject($event, project)"
                >
                  {{ t('projects.' + project.slug + '.name') }}
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6" /></svg>
                </button>
              </div>
            </section>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { featuredSkillGroups, projectsForSkill, skillCatalog, skills } from '@/data/skills'
import { projects } from '@/data/projects'
import type { IProject } from '@/interfaces/project'

const emit = defineEmits<{ (e: 'select-project', project: IProject): void }>()
const { t } = useI18n()
const expanded = ref(false)
const selectedId = ref<number | null>(null)
const byId = new Map(skills.map(skill => [
  skill.id, { ...skill, matches: projectsForSkill(skill.name, projects) }
]))
const highlights = featuredSkillGroups.map(({ key, ids }) => ({
  key, items: ids.map(id => byId.get(id)!)
}))
const catalog = skillCatalog.categories.map(key => ({
  key, items: skillCatalog.byCategory[key].map(skill => byId.get(skill.id)!)
}))

async function toggleSkill(id: number) {
  selectedId.value = selectedId.value === id ? null : id
  await nextTick()
  const trigger = document.getElementById('skill-' + id)
  trigger?.focus({ preventScroll: true })
  const firstProject = document.querySelector('#skill-results .skill-match')
  const target = firstProject && firstProject.getBoundingClientRect().bottom > window.innerHeight
    ? firstProject
    : trigger
  target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}

function openProject(event: MouseEvent, project: IProject) {
  // Give the native dialog a return target even on browsers that don't focus on tap.
  const button = event.currentTarget as HTMLButtonElement
  button.focus({ preventScroll: true })
  emit('select-project', project)
}
</script>

<style lang="scss" scoped>
.skills {
  overflow-wrap: anywhere;
}

.skills__head, .results__head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 $space-16;
}

.skills__head {
  margin-bottom: $space-24;
}

.text-link svg, .skill-match svg {
  width: 1.1em;
  height: 1.1em;
  flex: none;
  fill: none;
  stroke: $primary;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.skill-group {
  display: grid;
  grid-template-columns: 24% minmax(0, 1fr);
  gap: $space-12 $space-24;
  align-items: start;
  border-top: 1px solid $border-strong;
  padding-block: $space-16;

  &:last-child {
    padding-bottom: 0;
  }

  h3 {
    font: 600 1.125rem/1.4 $font-display;
    letter-spacing: -0.015em;
    padding-block: 10px;
  }

  @include mobile {
    grid-template-columns: minmax(0, 1fr);

    h3 {
      padding: 0;
    }
  }
}

.skill-group__items, .results__projects {
  display: grid;
  gap: $space-8;
  grid-template-columns: repeat(auto-fill, minmax(min(10rem, 100%), 1fr));
}

.skill-group__items {
  // Keep the active row intact when its full-width results are inserted.
  grid-auto-flow: dense;

  @media (width < 368px) {
    grid-template-columns: repeat(auto-fill, minmax(min(8.75rem, 100%), 1fr));

    .skill {
      gap: 5px;
      padding-inline: 6px;
    }
  }
}

.skill {
  display: flex;
  align-items: center;
  gap: $space-8;
  padding: $space-8 10px;
  color: $muted;
  text-align: left;
  font: 500 0.875rem/1.4 $font;

  svg {
    width: 18px;
    height: 18px;
    flex: none;
  }

  &.chip {
    color: $secondary;
    background: $surface;
    border-color: $border-strong;

    &:hover, &[aria-pressed="true"] {
      background: rgba($primary, 0.12);
      border-color: $primary;
    }

    &[aria-pressed="true"] {
      box-shadow: inset 0 0 0 1px $primary;
    }
  }
}

.skill__count {
  margin-left: auto;
  font: 500 $type-meta $mono;
  color: $primary;
}

#skill-results {
  grid-column: 1 / -1;
  padding: $space-8 $space-16 $space-16;
  background: rgba($primary, 0.07);
  border-radius: 8px;
}

.results__head {
  margin-bottom: $space-8;
}

.skill-match {
  scroll-margin-bottom: $space-24;
  display: flex;
  justify-content: space-between;
  gap: $space-8;
  align-items: center;
  min-height: 44px;
  padding: $space-8 $space-12;
  border: 1px solid $border-strong;
  border-radius: 6px;
  background: $surface;
  color: $secondary;
  font-size: 0.875rem;
  text-align: left;

  &:hover {
    border-color: $primary;
  }
}
</style>
