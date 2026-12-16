<template>
  <dialog
    ref="dialog"
    class="cmd-dialog"
    :aria-label="t('command.button')"
    @close="onClose"
    @keydown.esc.prevent="closePalette"
    @click="closeBackdrop"
  >
    <div class="cmd">
      <div class="cmd__search">
        <svg class="cmd__icon" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <circle cx="9" cy="9" r="6" />
          <path d="M13.5 13.5L17 17" stroke-linecap="round" />
        </svg>
        <input
          ref="inputRef"
          v-model="query"
          type="search"
          role="combobox"
          :aria-label="t('command.placeholder')"
          aria-expanded="true"
          aria-controls="command-items"
          :aria-activedescendant="orderedFlat[activeIndex]?.id"
          class="cmd__input"
          :placeholder="t('command.placeholder')"
          autocomplete="off"
          @keydown="onInputKeydown"
        />
        <kbd class="cmd__kbd">ESC</kbd>
      </div>

      <div id="command-items" class="cmd__list" role="listbox" :aria-label="t('command.button')">
        <template v-if="flatItems.length">
          <template v-for="group in groupedItems" :key="group.id">
            <div class="cmd__group">{{ group.label }}</div>
            <button
              v-for="item in group.items"
              :id="item.id"
              :key="item.id"
              type="button"
              role="option"
              tabindex="-1"
              class="cmd__item"
              :class="{ active: activeIndex === item.flatIndex }"
              :aria-selected="activeIndex === item.flatIndex"
              @mousemove="activeIndex = item.flatIndex"
              @click="runItem(item)"
            >
              <span class="cmd__item-main">
                <span class="cmd__item-title">{{ item.title }}</span>
                <span v-if="item.subtitle" class="cmd__item-sub">{{ item.subtitle }}</span>
              </span>
              <span v-if="item.meta" class="cmd__item-meta">{{ item.meta }}</span>
            </button>
          </template>
        </template>
        <p v-else class="cmd__empty">{{ t('command.empty') }}</p>
      </div>

      <p class="cmd__feedback" role="status">{{ copyFeedback ? t(copyFeedback) : '' }}</p>
      <footer class="cmd__footer">
        <span><kbd>↑↓</kbd> {{ t('command.hint_nav') }}</span>
        <span><kbd>↵</kbd> {{ t('command.hint_select') }}</span>
        <span><kbd>esc</kbd> {{ t('command.hint_close') }}</span>
      </footer>
    </div>
  </dialog>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { NAV_SECTIONS } from '@/data/navigation'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { useCvPdf } from '@/composables/useCvPdf'
import { toggleLocale } from '@/plugins/i18n'
import type { IProject } from '@/interfaces/project'

interface CommandItem {
  id: string
  group: 'actions' | 'sections' | 'projects'
  title: string
  subtitle?: string
  meta?: string
  keywords: string
  run: () => void
}

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'toggle'): void
  (e: 'select-project', project: IProject): void
}>()

const { t } = useI18n()
const router = useRouter()
const { downloadCv } = useCvPdf()
const dialog = ref<HTMLDialogElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
const query = ref('')
const activeIndex = ref(0)
const copyFeedback = ref('')
let copyTimer: number | undefined

let pendingProject: IProject | null = null

function clearCopyFeedback() {
  window.clearTimeout(copyTimer)
  copyFeedback.value = ''
}

async function copyEmailAction() {
  clearCopyFeedback()
  const search = query.value
  try {
    await navigator.clipboard.writeText(profile.email)
    if (!dialog.value?.open || query.value !== search) return
    copyFeedback.value = 'command.action_email_copied'
    copyTimer = window.setTimeout(clearCopyFeedback, 1800)
  } catch {
    if (!dialog.value?.open || query.value !== search) return
    copyFeedback.value = 'contact.copy_failed'
    const address = dialog.value.querySelector('#act-email .cmd__item-sub')
    if (address) window.getSelection()?.selectAllChildren(address)
  }
}

const allItems = computed<CommandItem[]>(() => {
  const actions: CommandItem[] = [
    {
      id: 'act-cv',
      group: 'actions',
      title: t('command.action_cv'),
      meta: 'PDF',
      keywords: 'cv curriculo resume pdf download baixar',
      run: () => {
        closePalette()
        void downloadCv()
      }
    },
    {
      id: 'act-email',
      group: 'actions',
      title: t('command.action_email'),
      subtitle: profile.email,
      keywords: 'email contato mail copiar copy',
      run: () => {
        void copyEmailAction()
      }
    },
    {
      id: 'act-lang',
      group: 'actions',
      title: t('command.action_lang'),
      meta: 'PT / EN',
      keywords: 'idioma language portugues english pt en',
      run: () => {
        toggleLocale()
        closePalette()
      }
    },
    {
      id: 'act-github',
      group: 'actions',
      title: t('command.action_github'),
      meta: '↗',
      keywords: 'github codigo repositorios open source',
      run: () => {
        closePalette()
        window.open(profile.social.github, '_blank', 'noopener,noreferrer')
      }
    },
    {
      id: 'act-linkedin',
      group: 'actions',
      title: t('command.action_linkedin'),
      meta: '↗',
      keywords: 'linkedin perfil rede social',
      run: () => {
        closePalette()
        window.open(profile.social.linkedin, '_blank', 'noopener,noreferrer')
      }
    }
  ]

  const sections: CommandItem[] = NAV_SECTIONS.map(id => ({
    id: `sec-${id}`,
    group: 'sections',
    title: t(`nav.${id}`),
    meta: `#${id}`,
    keywords: `${id} ${t(`nav.${id}`)}`,
    run: () => {
      closePalette()
      void router.push({ hash: `#${id}` })
    }
  }))

  const projectItems: CommandItem[] = projects.map(proj => ({
    id: `proj-${proj.slug}`,
    group: 'projects',
    title: t(`projects.${proj.slug}.name`),
    subtitle: proj.technologies.slice(0, 4).join(' · '),
    meta: proj.status === 'public' ? 'GitHub' : undefined,
    keywords: `${proj.slug} ${proj.title} ${t(`projects.${proj.slug}.name`)} ${t(`projects.${proj.slug}.category`)} ${proj.technologies.join(' ')}`,
    run: () => {
      pendingProject = proj
      closePalette()
    }
  }))

  return [...actions, ...sections, ...projectItems]
})

const flatItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  const filtered = q
    ? allItems.value.filter(
        item =>
          item.title.toLowerCase().includes(q) ||
          (item.subtitle?.toLowerCase().includes(q) ?? false) ||
          item.keywords.toLowerCase().includes(q)
      )
    : allItems.value

  return filtered.map((item, flatIndex) => ({ ...item, flatIndex }))
})

const groupedItems = computed(() => {
  const order: Array<{ id: CommandItem['group']; label: string }> = [
    { id: 'projects', label: t('command.group_projects') },
    { id: 'actions', label: t('command.group_actions') },
    { id: 'sections', label: t('command.group_sections') }
  ]

  // When query is empty, show actions first, then sections, then projects.
  const ordered = query.value.trim()
    ? order
    : [
        { id: 'actions' as const, label: t('command.group_actions') },
        { id: 'sections' as const, label: t('command.group_sections') },
        { id: 'projects' as const, label: t('command.group_projects') }
      ]

  const result: Array<{ id: string; label: string; items: Array<CommandItem & { flatIndex: number }> }> = []
  let idx = 0
  for (const g of ordered) {
    const groupList = flatItems.value
      .filter(i => i.group === g.id)
      .map(i => ({ ...i, flatIndex: idx++ }))
    if (groupList.length) result.push({ id: g.id, label: g.label, items: groupList })
  }
  return result
})

const orderedFlat = computed(() => groupedItems.value.flatMap(g => g.items))

watch(query, () => {
  clearCopyFeedback()
  activeIndex.value = 0
  dialog.value?.querySelector('.cmd__list')?.scrollTo(0, 0)
})

watch(
  () => props.open,
  async isOpen => {
    if (isOpen) {
      query.value = ''
      activeIndex.value = 0
      dialog.value?.showModal()
      dialog.value?.querySelector('.cmd__list')?.scrollTo(0, 0)
      document.body.style.overflow = 'hidden'
      await nextTick()
      inputRef.value?.focus()
    } else if (dialog.value?.open) {
      dialog.value.close()
    }
  },
  { flush: 'post' }
)

function closePalette() {
  if (dialog.value?.open) dialog.value.close()
  else emit('close')
}

function onClose() {
  clearCopyFeedback()
  document.body.style.overflow = ''
  emit('close')
  // Native close restores focus to the launcher before the detail takes over.
  if (pendingProject) {
    emit('select-project', pendingProject)
    pendingProject = null
  }
}

function closeBackdrop(event: MouseEvent) {
  if (!dialog.value || event.target !== dialog.value) return
  const bounds = dialog.value.getBoundingClientRect()
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) {
    closePalette()
  }
}

function runItem(item: CommandItem) {
  item.run()
}

function onInputKeydown(event: KeyboardEvent) {
  const total = orderedFlat.value.length
  if (!total) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % total
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + total) % total
  } else if (event.key === 'Enter') {
    event.preventDefault()
    const current = orderedFlat.value[activeIndex.value]
    if (current) runItem(current)
    return
  } else {
    return
  }
  document.getElementById(orderedFlat.value[activeIndex.value].id)?.scrollIntoView({ block: 'nearest' })
}

function onGlobalKeydown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (!props.open && document.querySelector('dialog[open]')) return
    if (document.activeElement === document.body || document.activeElement?.matches('main, main > section, .top__mobile-nav a')) {
      document.querySelector<HTMLButtonElement>('.cmd-trigger')?.focus({ preventScroll: true })
    }
    emit('toggle')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onUnmounted(() => {
  clearCopyFeedback()
  window.removeEventListener('keydown', onGlobalKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped lang="scss">
.cmd-dialog {
  width: min(600px, calc(100% - 28px));
  margin: min(10dvh, 110px) auto auto;
  max-height: 85dvh;
  padding: 0;
  border: 1px solid $border-strong;
  border-radius: 16px;
  background: $surface;
  color: $secondary;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.72);
  overflow: hidden;
}

.cmd-dialog::backdrop {
  background: rgba(6, 8, 13, 0.76);
  backdrop-filter: blur(6px);
}

.cmd {
  display: flex;
  flex-direction: column;
  max-height: calc(85dvh - 2px);
}

.cmd__search {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: $space-8 $space-16;
  border-bottom: 1px solid $border;
}

.cmd__icon {
  color: $dim;
  flex-shrink: 0;
}

.cmd__input {
  flex: 1;
  min-width: 0;
  border: 0;
  min-height: 44px;
  background: transparent;
  color: $secondary;
  font-family: $font;
  font-size: 1rem;

  &::placeholder {
    color: $dim;
  }
}

.cmd__kbd {
  font-family: $mono;
  font-size: $type-meta;
  color: $dim;
  padding: 3px 7px;
  border-radius: 5px;
  border: 1px solid $border;
  background: $elevated;
}

.cmd__list {
  max-height: min(56dvh, 420px);
  overscroll-behavior: contain;
  overflow-y: auto;
  padding: 8px;
}

.cmd__group {
  padding: 10px 10px 6px;
  font-family: $mono;
  font-size: $type-meta;
  color: $dim;
}

.cmd__item {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 12px;
  border-radius: 9px;
  text-align: left;
  color: $muted;
  transition: background-color $transition-fast, color $transition-fast;

  &.active {
    background: rgba($primary, 0.14);
    color: $secondary;
  }
}

.cmd__item-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cmd__item-title {
  font-size: 14px;
  font-weight: 500;
  color: $secondary;
}

.cmd__item-sub {
  font-size: $type-meta;
  color: $dim;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#act-email .cmd__item-sub {
  user-select: text;
  white-space: normal;
  overflow-wrap: anywhere;
}

.cmd__feedback:not(:empty) {
  padding: $space-8 $space-16;
  color: $muted;
  font-size: $type-meta;
}

.cmd__item-meta {
  flex-shrink: 0;
  font-family: $mono;
  font-size: $type-meta;
  color: $primary;
}

.cmd__empty {
  padding: 32px 16px;
  text-align: center;
  font-size: 14px;
  color: $muted;
}

.cmd__footer {
  display: flex;
  align-items: center;
  gap: $space-8 $space-16;
  flex-wrap: wrap;
  padding: 10px $space-16;
  border-top: 1px solid $border;
  background: rgba($bg, 0.5);
  font-size: $type-meta;
  color: $dim;

  kbd {
    font-family: $mono;
    font-size: $type-meta;
    padding: 2px 5px;
    border-radius: 4px;
    border: 1px solid $border;
    background: $elevated;
    color: $muted;
    margin-right: 4px;
  }
}
</style>
