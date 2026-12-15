import { computed, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ragQuestions } from '@/data/ragDemo'

const questions = ragQuestions.map((item, index) => ({ ...item, index }))
const example = questions.find(item => item.id === 'q21')!

export function useRagDemoSimulation() {
  const { t, locale } = useI18n()
  const askIndex = ref<number | null>(null)
  const askLoading = ref(false)
  const askAnswer = ref('')
  const pipeStep = ref(0)

  // The example is a translated fallback, never a simulated request.
  const isExample = computed(() => askIndex.value === null)
  const current = computed(() => askIndex.value === null ? example : questions[askIndex.value])
  const suggestions = computed(() => current.value.relatedIds.slice(0, 3)
    .map(id => questions.find(item => item.id === id)!))
  const displayAnswer = computed(() => isExample.value ? t(example.answerKey) : askAnswer.value)
  const announcement = computed(() => {
    if (isExample.value) return ''
    return askLoading.value ? t('ask.loading') : askAnswer.value
  })
  const askChunks = computed(() => {
    if (!isExample.value && pipeStep.value < 4) return []
    return current.value.chunks.map(chunk => ({
      src: chunk.src, score: chunk.score, text: t(chunk.textKey)
    }))
  })

  let timer: ReturnType<typeof setTimeout> | undefined
  let finishDelay: ((completed: boolean) => void) | undefined

  const delay = (ms: number) => new Promise<boolean>(resolve => {
    finishDelay = resolve
    timer = setTimeout(() => {
      timer = undefined
      finishDelay = undefined
      resolve(true)
    }, ms)
  })

  function reset() {
    clearTimeout(timer)
    timer = undefined
    finishDelay?.(false)
    finishDelay = undefined
    askIndex.value = null
    askLoading.value = false
    askAnswer.value = ''
    pipeStep.value = 0
  }

  async function ask(index: number) {
    const item = ragQuestions[index]
    if (askLoading.value || !item) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const answer = t(item.answerKey)
    askIndex.value = index
    askLoading.value = true
    askAnswer.value = ''
    pipeStep.value = 0

    for (let step = 1; step <= 4; step++) {
      pipeStep.value = step
      if (!reducedMotion.matches && !await delay(180)) return
    }
    pipeStep.value = 5
    for (let length = 4; length < answer.length && !reducedMotion.matches; length += 4) {
      askAnswer.value = answer.slice(0, length)
      if (!await delay(18)) return
    }
    askAnswer.value = answer
    askLoading.value = false
  }

  watch(locale, reset)
  onUnmounted(reset)
  return {
    askIndex, askLoading, askChunks, askAnswer, pipeStep, ask,
    questions, current, isExample, suggestions, displayAnswer, announcement
  }
}
