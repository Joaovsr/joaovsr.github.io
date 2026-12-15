<template>
  <div class="home">
    <a class="skip-link" href="#main">{{ t('skip_content') }}</a>
    <TopBar @open-command="commandOpen = true" />
    <main id="main" tabindex="-1" ref="mainRef" class="main">
      <HeroSection tabindex="-1" />
      <ProjectsSection tabindex="-1" @select="selectedProject = $event" />
      <ExperienceSection tabindex="-1" @select-project="selectedProject = $event" />
      <RagDemoSection tabindex="-1" />
      <SkillsGraphSection tabindex="-1" @select-project="selectedProject = $event" />
      <EducationSection tabindex="-1" />
      <ContactSection tabindex="-1" />
    </main>
    <ProjectModal :project="selectedProject" @close="selectedProject = null" />
    <CommandPalette
      :open="commandOpen"
      @close="commandOpen = false"
      @toggle="commandOpen = !commandOpen"
      @select-project="selectedProject = $event"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScrollReveal } from '@/composables/useScrollReveal'
import type { IProject } from '@/interfaces/project'
import TopBar from '@/components/TopBar.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import CommandPalette from '@/components/CommandPalette.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import RagDemoSection from '@/components/sections/RagDemoSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import SkillsGraphSection from '@/components/sections/SkillsGraphSection.vue'
import EducationSection from '@/components/sections/EducationSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'

const { t } = useI18n()
const mainRef = ref<HTMLElement>()
const selectedProject = ref<IProject | null>(null)
const commandOpen = ref(false)
useScrollReveal(mainRef)
</script>

<style lang="scss" scoped>
.home {
  background: $bg;
  color: $secondary;
  font-family: $font;
  min-height: 100vh;
  position: relative;
}

.main {
  position: relative;
  z-index: 2;
  padding-top: var(--top-height);
}
</style>
