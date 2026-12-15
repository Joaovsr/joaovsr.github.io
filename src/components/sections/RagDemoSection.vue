<template>
  <section id="ask" class="section ask" aria-labelledby="ask-title">
    <div class="section__head">
      <h2 id="ask-title" class="section__title">{{ t('ask.title') }}</h2>
      <p class="section__sub">{{ t('ask.sub') }}</p>
    </div>

    <div class="ask__status" role="status" aria-atomic="true">{{ announcement }}</div>
    <div class="ask__layout">
      <div class="conversation">
        <h3 ref="questionRef" class="conversation__question" tabindex="-1">
          {{ t(current.questionKey) }}
        </h3>
        <div class="conversation__author">
          <img :src="profile.avatar" alt="" width="44" height="44" />
          {{ profile.nameShort }}
          <span v-if="isExample" class="eyebrow">{{ t('ask.example') }}</span>
        </div>
        <p class="conversation__answer" :aria-hidden="askLoading">
          {{ displayAnswer || t('ask.loading') }}<span v-if="askLoading && displayAnswer" class="cursor">▌</span>
        </p>

        <details class="method">
          <summary class="text-link">
            {{ t('ask.how') }}
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6" /></svg>
          </summary>
          <p>{{ t('ask.explanation') }}</p>
          <ol class="method__steps">
            <li
              v-for="(node, index) in ragPipeline"
              :key="node.id"
              :class="{ active: isExample || pipeStep > index }"
              :aria-current="askLoading && pipeStep === index + 1 ? 'step' : undefined"
            >
              {{ t(node.labelKey) }}
            </li>
          </ol>
          <div v-for="chunk in askChunks" :key="chunk.src" class="method__excerpt">
            <div class="method__source">{{ chunk.src }}</div>
            <p>{{ chunk.text }}</p>
            <span>{{ t('ask.similarity_label') }} · {{ chunk.score }}</span>
          </div>
        </details>
      </div>

      <div class="suggestions">
        <h3>{{ t('ask.related_questions') }}</h3>
        <button
          v-for="item in suggestions"
          :key="item.id"
          type="button"
          class="question"
          :disabled="askLoading"
          @click="selectQuestion(item.index)"
        >
          {{ t(item.questionKey) }}
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6" /></svg>
        </button>
        <button
          type="button"
          class="text-link"
          :aria-expanded="showAll"
          aria-controls="ask-questions"
          @click="showAll = !showAll"
        >
          {{ showAll ? t('ask.hide_questions') : t('ask.more_questions', { count: questions.length }) }}
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6" /></svg>
        </button>
      </div>
    </div>

    <div v-show="showAll" id="ask-questions" class="questions">
      <button
        v-for="item in questions"
        :key="item.id"
        type="button"
        class="question"
        :aria-current="item.id === current.id ? 'true' : undefined"
        :disabled="askLoading"
        @click="selectQuestion(item.index)"
      >
        {{ t(item.questionKey) }}
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { ragPipeline } from '@/data/ragDemo'
import { useRagDemoSimulation } from '@/composables/useRagDemoSimulation'

const { t } = useI18n()
const {
  askLoading, askChunks, pipeStep, ask,
  questions, current, isExample, suggestions, displayAnswer, announcement
} = useRagDemoSimulation()
const showAll = ref(false)
const questionRef = ref<HTMLElement>()

async function selectQuestion(index: number) {
  showAll.value = false
  void ask(index)
  // Restore focus after the list collapses, before the simulated typing begins.
  await nextTick()
  const heading = questionRef.value
  if (!heading) return
  heading.focus({ preventScroll: true })
  heading.scrollIntoView({ behavior: 'instant', block: 'start' })
}
</script>

<style lang="scss" scoped>
.ask {
  overflow-wrap: anywhere;
}

.ask__status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.ask__layout, .questions {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: $space-24 clamp(32px, 5vw, 64px);

  @media (max-width: $mobile) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.conversation__question {
  width: fit-content;
  margin-left: auto;
  padding: $space-12 $space-16;
  border-radius: 16px 16px 4px 16px;
  background: rgba($primary, 0.14);
  color: $secondary;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5;
  scroll-margin-top: $space-24;
}

.conversation__author {
  display: flex;
  align-items: center;
  gap: $space-12;
  flex-wrap: wrap;
  margin-block: $space-16 $space-8;
  font-weight: 600;

  img {
    border-radius: 50%;
    background: $elevated;
    border: 1px solid $border-strong;
  }

  .eyebrow {
    font-weight: 400;
  }
}

.conversation__answer {
  line-height: 1.65;
  color: rgba($secondary, 0.9);
}

.method {
  margin-top: 4px;
  font-size: $type-meta;
  line-height: 1.6;
  color: $muted;

  summary {
    cursor: pointer;

    &::-webkit-details-marker {
      display: none;
    }
  }

  p {
    font-size: inherit;
  }
}

.method__steps {
  display: flex;
  flex-wrap: wrap;
  gap: $space-8;
  padding-block: $space-12;
  font-family: $mono;

  li + li::before {
    content: '→ ';
    color: $muted;
  }

  .active {
    color: $primary;
  }
}

.method__excerpt {
  padding-block: $space-12;
  border-top: 1px solid $border;
}

.method__source {
  font-family: $mono;
  color: $secondary;
  margin-bottom: 4px;
}

.suggestions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: $space-8;

  h3 {
    margin-bottom: $space-8;
    font-family: $font-display;
    font-size: 1.25rem;
    letter-spacing: -0.02em;
  }
}

.question {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: $space-12;
  min-height: 48px;
  padding: $space-12 $space-16;
  font-size: 0.9375rem;
  line-height: 1.5;
  text-align: left;
  border: 1px solid $border-strong;
  border-radius: 10px;
  background: $surface;
  transition: background-color $transition-fast, border-color $transition-fast;

  &:hover:enabled, &[aria-current] {
    background: rgba($primary, 0.1);
    border-color: rgba($primary, 0.6);
  }

  &:disabled {
    color: $muted;
    cursor: wait;
  }
}

.questions {
  margin-top: $space-16;
  gap: $space-8;

  @media (width > $mobile) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

svg {
  width: 1.1em;
  height: 1.1em;
  flex-shrink: 0;
  fill: none;
  stroke: $primary;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

details[open] summary svg, [aria-expanded="true"] svg {
  transform: rotate(180deg);
}
</style>
