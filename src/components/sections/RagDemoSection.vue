<template>
  <section id="ask" class="section ask" aria-labelledby="ask-title">
    <div class="section__head">
      <h2 id="ask-title" class="section__title">{{ t('ask.title') }}</h2>
      <p class="section__sub">{{ t('ask.sub') }}</p>
    </div>

    <div class="ask__layout" :aria-busy="askLoading">
      <p class="ask__status" role="status">{{ askLoading ? t('ask.loading') : askAnswer }}</p>

      <div class="ask__sidebar">
        <div class="ask__list">
          <button
            v-for="q in questions.slice(0, 6)"
            :key="q.id"
            class="ask__item"
            type="button"
            :class="{ active: askIndex === q.index }"
            :aria-pressed="askIndex === q.index"
            :disabled="askLoading"
            @click="ask(q.index)"
          >
            <span>{{ q.q }}</span>
            <span class="ask__item-indicator" aria-hidden="true">→</span>
          </button>
        </div>

        <details ref="moreQuestions" class="ask__more">
          <summary>
            <span>{{ t('ask.more_questions') }}</span>
            <span class="ask__more-count">{{ questions.length - 6 }}</span>
            <span class="ask__more-plus" aria-hidden="true">+</span>
          </summary>
          <div class="ask__more-list">
            <button
              v-for="q in questions.slice(6)"
              :key="q.id"
              class="ask__more-chip"
              type="button"
              :class="{ active: askIndex === q.index }"
              :aria-pressed="askIndex === q.index"
              :disabled="askLoading"
              @click="askMore(q.index)"
            >
              {{ q.q }}
            </button>
          </div>
        </details>
      </div>

      <div class="ask__stage">
        <div class="pipeline" aria-hidden="true">
          <template v-for="(node, idx) in pipelineNodes" :key="node.id">
            <span class="pipe-step" :class="{ active: pipeStep >= idx + 1 }">
              <span class="pipe-step__dot"></span>
              {{ node.label }}
            </span>
            <span v-if="idx < pipelineNodes.length - 1" class="pipe-sep">/</span>
          </template>
        </div>

        <div
          v-if="askAnswer"
          ref="answerRef"
          class="answer"
          tabindex="-1"
          role="region"
          aria-labelledby="ask-selected-question"
          :aria-hidden="askLoading"
        >
          <div class="answer__head">
            <img class="answer__avatar" :src="profile.avatar" :alt="profile.nameShort" width="32" height="32" />
            <div class="answer__who">
              <span class="answer__name">{{ profile.nameShort }}</span>
              <span class="answer__model">{{ t('ask.answer_label') }}</span>
            </div>
            <span v-if="askLoading" class="answer__typing" aria-hidden="true">•••</span>
          </div>

          <h3 v-if="askIndex !== null" id="ask-selected-question" class="answer__question">
            {{ questions[askIndex].q }}
          </h3>

          <p class="answer__txt">
            {{ askAnswer }}<span v-if="askLoading" class="cursor" aria-hidden="true">▌</span>
          </p>

          <div v-if="!askLoading && relatedQuestions.length" class="ask__related">
            <h4 class="ask__related-title">{{ t('ask.related_questions') }}</h4>
            <div class="ask__related-list">
              <button
                v-for="q in relatedQuestions"
                :key="q.id"
                class="ask__related-chip"
                type="button"
                @click="askRelated(q.index)"
              >
                {{ q.q }}
              </button>
            </div>
          </div>

          <details v-if="askChunks.length" class="chunks">
            <summary class="chunks__head">
              <span class="chunks__toggle" aria-hidden="true">›</span>
              <span>{{ t('ask.retrieved') }}</span>
              <span class="chunks__count">{{ askChunks.length }} {{ t('ask.chunks') }}</span>
            </summary>
            <div v-for="(c, i) in askChunks" :key="i" class="chunk">
              <div class="chunk__meta">
                <span class="chunk__src">{{ c.src }}</span>
                <span class="chunk__score" :title="t('ask.similarity_label')">sim {{ c.score }}</span>
              </div>
              <p class="chunk__txt">{{ c.text }}</p>
            </div>
          </details>
        </div>

        <div v-else class="ask__empty">
          <img class="ask__empty-avatar" :src="profile.avatar" :alt="profile.nameShort" width="44" height="44" />
          <h3 class="ask__empty-title">{{ t('ask.prompt_title') }}</h3>
          <p class="ask__empty-body">{{ t('ask.prompt_body') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { ragPipeline, ragQuestions } from '@/data/ragDemo'
import { useRagDemoSimulation } from '@/composables/useRagDemoSimulation'

const { t } = useI18n()
const { askIndex, askLoading, askChunks, askAnswer, pipeStep, ask } = useRagDemoSimulation()
const moreQuestions = ref<HTMLDetailsElement>()
const answerRef = ref<HTMLElement>()

function askMore(index: number) {
  moreQuestions.value?.removeAttribute('open')
  moreQuestions.value?.querySelector('summary')?.focus()
  void ask(index)
}

async function askRelated(index: number) {
  await ask(index)
  answerRef.value?.focus({ preventScroll: true })
}

const pipelineNodes = computed(() =>
  ragPipeline.map(n => ({ id: n.id, icon: n.icon, label: t(n.labelKey) }))
)

const questions = computed(() =>
  ragQuestions.map((q, index) => ({ id: q.id, index, q: t(q.questionKey) }))
)

const relatedQuestions = computed(() => {
  const selected = askIndex.value === null ? undefined : ragQuestions[askIndex.value]
  return questions.value.filter(q => selected?.relatedIds.includes(q.id))
})
</script>

<style lang="scss" scoped>
.ask__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.18fr);
  gap: 28px;
  align-items: start;

  @media (max-width: $tablet) {
    grid-template-columns: 1fr;
    gap: 22px;
  }
}

.ask__sidebar {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ask__list {
  display: flex;
  flex-direction: column;
  border: 1px solid $border;
  border-radius: 14px;
  background: $surface;
  overflow: hidden;
}

.ask__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  min-height: 52px;
  padding: 14px 18px;
  text-align: left;
  font-size: 14px;
  line-height: 1.45;
  color: $muted;
  border-bottom: 1px solid $border;
  transition: background-color $transition-fast, color $transition-fast;

  &:last-child {
    border-bottom: 0;
  }

  &:hover:not(:disabled) {
    background: rgba($elevated, 0.7);
    color: $secondary;
  }

  &.active {
    background: rgba($primary, 0.1);
    color: $secondary;
    font-weight: 500;

    .ask__item-indicator {
      opacity: 1;
      color: $primary;
      transform: translateX(2px);
    }
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
}

.ask__item-indicator {
  flex-shrink: 0;
  font-size: 14px;
  color: $dim;
  opacity: 0.5;
  transition: opacity $transition-fast, transform $transition-fast, color $transition-fast;
}

.ask__more {
  border: 1px solid $border;
  border-radius: 12px;
  background: rgba($surface, 0.7);
  padding: 0 16px;
}

.ask__more summary {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  font-size: 13.5px;
  font-weight: 500;
  color: $secondary;
  cursor: pointer;
  list-style: none;
}

.ask__more summary::-webkit-details-marker {
  display: none;
}

.ask__more-count {
  font-family: $mono;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 5px;
  background: $elevated;
  color: $muted;
}

.ask__more-plus {
  margin-left: auto;
  font-size: 18px;
  color: $primary;
  transition: transform $transition-fast;
}

.ask__more[open] .ask__more-plus {
  transform: rotate(45deg);
}

.ask__more-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px 0 16px;
}

.ask__more-chip {
  min-height: 38px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid $border;
  background: rgba($bg, 0.5);
  font-size: 12.5px;
  line-height: 1.4;
  color: $muted;
  text-align: left;
  transition: border-color $transition-fast, color $transition-fast, background-color $transition-fast;

  &:hover:not(:disabled) {
    border-color: $border-strong;
    color: $secondary;
    background: $elevated;
  }

  &.active {
    border-color: rgba($primary, 0.5);
    color: $primary;
    background: rgba($primary, 0.09);
  }
}

.ask__stage {
  background: $surface;
  border: 1px solid $border;
  border-radius: 16px;
  padding: 26px 28px;
  min-height: 340px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: $mobile) {
    padding: 20px 18px;
    min-height: auto;
  }
}

.pipeline {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-bottom: 16px;
  border-bottom: 1px solid $border;
  font-family: $mono;
  font-size: 11px;
  color: $dim;
}

.pipe-step {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: color $transition-fast;

  &.active {
    color: $primary;

    .pipe-step__dot {
      background: $primary;
    }
  }
}

.pipe-step__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: $dim;
  transition: background-color $transition-fast;
}

.pipe-sep {
  color: rgba($dim, 0.5);
}

.answer {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.answer__head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.answer__avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid $border-strong;
}

.answer__who {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.answer__name {
  font-size: 13.5px;
  font-weight: 600;
  color: $secondary;
}

.answer__model {
  font-family: $mono;
  font-size: 11px;
  color: $dim;
}

.answer__typing {
  margin-left: auto;
  font-family: $mono;
  font-size: 12px;
  color: $primary;
  animation: pulse 1s infinite;
}

.answer__question {
  font-family: $font-display;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.35;
  color: $secondary;
}

.answer__txt {
  font-size: 15px;
  line-height: 1.75;
  color: rgba($secondary, 0.88);
}

.ask__related {
  padding-top: 16px;
  border-top: 1px solid $border;
}

.ask__related-title {
  font-size: 12.5px;
  font-weight: 500;
  color: $dim;
  margin-bottom: 10px;
}

.ask__related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ask__related-chip {
  min-height: 38px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid $border;
  background: rgba($bg, 0.45);
  font-size: 12.5px;
  color: $secondary;
  text-align: left;
  transition: border-color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: rgba($primary, 0.5);
    background: rgba($primary, 0.08);
  }
}

.chunks {
  border: 1px solid $border;
  border-radius: 10px;
  padding: 0 14px;
  background: rgba($bg, 0.45);
}

.chunks__head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  font-family: $mono;
  font-size: 11.5px;
  color: $muted;
  cursor: pointer;
  list-style: none;
}

.chunks__head::-webkit-details-marker {
  display: none;
}

.chunks__toggle {
  color: $primary;
  transition: transform $transition-fast;
}

.chunks[open] .chunks__toggle {
  transform: rotate(90deg);
}

.chunks__count {
  margin-left: auto;
  color: $accent;
}

.chunk {
  padding: 12px 0;
  border-top: 1px solid $border;
}

.chunk__meta {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
  font-family: $mono;
  font-size: 10.5px;
}

.chunk__src {
  color: $primary;
  overflow-wrap: anywhere;
}

.chunk__score {
  color: $accent;
}

.chunk__txt {
  font-size: 13px;
  line-height: 1.6;
  color: $muted;
}

.ask__empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 12px;
  padding: 20px 0;
}

.ask__empty-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid $border-strong;
}

.ask__empty-title {
  font-family: $font-display;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $secondary;
}

.ask__empty-body {
  font-size: 14.5px;
  line-height: 1.65;
  color: $muted;
  max-width: 48ch;
}

.ask__status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
