<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="section__head">
      <h2 id="skills-title" class="section__title">{{ t('skills.title') }}</h2>
      <p class="section__sub">{{ t('skills.sub') }}</p>
    </div>

    <div class="skills__proof" aria-live="polite">
      <template v-if="selectedSkill">
        <div class="skills__proof-head">
          <div class="skills__proof-title">
            <span class="skills__proof-label">{{ t('skills.used_in') }}</span>
            <span class="skills__proof-selected">{{ selectedSkill }}</span>
          </div>
          <button type="button" class="skills__clear" @click="selectedSkill = null">
            {{ t('skills.clear') }}
          </button>
        </div>

        <div v-if="matchedProjects.length" class="skills__matches">
          <button
            v-for="proj in matchedProjects"
            :key="proj.slug"
            type="button"
            class="skill-match"
            @click="emit('select-project', proj)"
          >
            <span class="skill-match__name">{{ t(`projects.${proj.slug}.name`) }}</span>
            <span class="skill-match__cat">{{ t(`projects.${proj.slug}.category`) }}</span>
            <span class="skill-match__arrow" aria-hidden="true">→</span>
          </button>
        </div>
        <p v-else class="skills__empty">{{ t('skills.no_projects') }}</p>
      </template>

      <p v-else class="skills__hint">{{ t('skills.select_hint') }}</p>
    </div>

    <div class="skills__grid">
      <div v-for="cat in skillCatalog.categories" :key="cat" class="skill-group">
        <div class="skill-group__head">
          <h3 class="skill-group__name">{{ t(`skills.categories.${cat}`) }}</h3>
          <span class="skill-group__count">{{ skillCatalog.byCategory[cat].length }}</span>
        </div>

        <div class="skill-group__tags">
          <button
            v-for="s in skillCatalog.byCategory[cat]"
            :key="s.id"
            type="button"
            class="skill-tag"
            :class="{
              active: selectedSkill === s.name,
              'has-projects': projectCountFor(s.name) > 0
            }"
            :aria-pressed="selectedSkill === s.name"
            @click="toggleSkill(s.name)"
          >
            <component :is="s.icon" v-if="s.icon" class="skill-tag__icon" aria-hidden="true" />
            <span>{{ s.name }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { skillCatalog } from '@/data/skills'
import { projects } from '@/data/projects'
import type { IProject } from '@/interfaces/project'

const emit = defineEmits<{ (e: 'select-project', project: IProject): void }>()

const { t } = useI18n()
const selectedSkill = ref<string | null>(null)

const SKILL_ALIASES: Record<string, string[]> = {
  'Generative AI': ['OpenAI', 'Azure OpenAI', 'LangChain'],
  RAG: ['pgvector', 'Azure OpenAI', 'OpenAI'],
  Agents: ['LangChain', 'OpenAI', 'Azure OpenAI', 'Power BI MCP'],
  'Tool Calling': ['Power BI MCP', 'OpenAI', 'LangChain'],
  'Vector Databases': ['pgvector'],
  WebSockets: ['WebSocket'],
  SQL: ['SQL', 'PostgreSQL'],
  'Power BI': ['Power BI', 'Power BI Embedded', 'Power BI MCP'],
  'ETL / ELT': ['Pandas', 'Python'],
  'JavaScript (ES6+)': ['JavaScript'],
  'APIs REST': ['API', 'FastAPI', 'NestJS'],
  Security: ['OAuth2', 'Azure AD', 'RLS', 'Webhooks HMAC']
}

function projectsForSkill(skillName: string): IProject[] {
  const needles = [skillName, ...(SKILL_ALIASES[skillName] ?? [])].map(s => s.toLowerCase())
  return projects.filter(proj =>
    proj.technologies.some(tech => {
      const normalized = tech.toLowerCase()
      return needles.some(n => normalized === n || normalized.includes(n))
    })
  )
}

const projectCountCache = new Map<string, number>()
function projectCountFor(skillName: string): number {
  if (!projectCountCache.has(skillName)) {
    projectCountCache.set(skillName, projectsForSkill(skillName).length)
  }
  return projectCountCache.get(skillName) ?? 0
}

const matchedProjects = computed(() =>
  selectedSkill.value ? projectsForSkill(selectedSkill.value) : []
)

function toggleSkill(name: string) {
  selectedSkill.value = selectedSkill.value === name ? null : name
}
</script>

<style lang="scss" scoped>
.skills__proof {
  margin-bottom: 28px;
  padding: 18px 22px;
  border-radius: 12px;
  border: 1px solid $border;
  background: $surface;
  min-height: 62px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}

.skills__hint,
.skills__empty {
  font-size: 13.5px;
  color: $muted;
  line-height: 1.5;
}

.skills__proof-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.skills__proof-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.skills__proof-label {
  font-size: 13px;
  color: $dim;
}

.skills__proof-selected {
  font-family: $mono;
  font-size: 12.5px;
  font-weight: 500;
  color: $primary;
  padding: 3px 9px;
  border-radius: 6px;
  background: rgba($primary, 0.12);
}

.skills__clear {
  font-size: 12.5px;
  color: $muted;
  min-height: 36px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid $border;
  transition: color $transition-fast, border-color $transition-fast;

  &:hover {
    color: $secondary;
    border-color: $border-strong;
  }
}

.skills__matches {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-match {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid $border-strong;
  background: rgba($bg, 0.55);
  text-align: left;
  transition: border-color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: rgba($primary, 0.55);
    background: rgba($primary, 0.08);

    .skill-match__arrow {
      transform: translateX(3px);
    }
  }
}

.skill-match__name {
  font-size: 13.5px;
  font-weight: 600;
  color: $secondary;
}

.skill-match__cat {
  font-size: 12px;
  color: $dim;

  @media (max-width: $mobile) {
    display: none;
  }
}

.skill-match__arrow {
  color: $primary;
  transition: transform $transition-fast;
}

.skills__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

.skill-group {
  background: rgba($surface, 0.65);
  border: 1px solid $border;
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skill-group__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid $border;
}

.skill-group__name {
  font-family: $font-display;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: $secondary;
}

.skill-group__count {
  font-family: $mono;
  font-size: 11px;
  color: $dim;
}

.skill-group__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 6px 11px;
  border-radius: 7px;
  border: 1px solid $border;
  background: rgba($bg, 0.45);
  font-size: 12.5px;
  color: $muted;
  transition: border-color $transition-fast, color $transition-fast, background-color $transition-fast;

  &.has-projects {
    color: rgba($secondary, 0.88);
  }

  &:hover {
    border-color: $border-strong;
    color: $secondary;
    background: $elevated;
  }

  &.active {
    border-color: $primary;
    background: rgba($primary, 0.14);
    color: #ffffff;
  }
}

.skill-tag__icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}
</style>
