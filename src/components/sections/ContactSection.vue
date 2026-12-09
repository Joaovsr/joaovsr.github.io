<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="contact__card">
      <h2 id="contact-title" class="section__title contact__title">{{ t('contact.title') }}</h2>
      <p class="contact__sub">{{ t('contact.subtitle') }}</p>

      <div class="contact__email-row">
        <a :href="`mailto:${profile.email}`" class="contact__email">{{ profile.email }}</a>
        <button type="button" class="contact__copy" @click="copyEmail">
          {{ copied ? t('contact.copied') : t('contact.copy_label') }}
        </button>
      </div>

      <div class="contact__row">
        <a :href="profile.social.github" target="_blank" rel="noopener noreferrer" class="btn btn--ghost contact__btn">
          <GithubIcon /> GitHub <span aria-hidden="true">↗</span>
        </a>
        <a :href="profile.social.linkedin" target="_blank" rel="noopener noreferrer" class="btn btn--ghost contact__btn">
          <LinkedinIcon /> LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <button type="button" class="btn btn--primary contact__btn" @click="downloadCv">
          {{ t('download_cv') }}
        </button>
      </div>
    </div>

    <footer class="footer">
      <span>{{ t('contact.footer') }}</span>
      <span class="footer__sig">© {{ year }} {{ profile.name }}</span>
    </footer>
  </section>
</template>

<script lang="ts" setup>
import { ref, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { useCvPdf } from '@/composables/useCvPdf'
import GithubIcon from '@/components/icons/Github.vue'
import LinkedinIcon from '@/components/icons/Linkedin.vue'

const { t } = useI18n()
const { downloadCv } = useCvPdf()
const year = new Date().getFullYear()
const copied = ref(false)
let copyTimer: number | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}

onUnmounted(() => {
  window.clearTimeout(copyTimer)
})
</script>

<style lang="scss" scoped>
.contact {
  padding-bottom: 56px;
}

.contact__card {
  background: $surface;
  border: 1px solid $border;
  border-radius: 18px;
  padding: 44px 48px;

  @media (max-width: $mobile) {
    padding: 28px 20px;
    border-radius: 14px;
  }
}

.contact__title {
  margin-bottom: 12px;
}

.contact__sub {
  font-size: clamp(16px, 1.8vw, 19px);
  line-height: 1.6;
  color: $muted;
  max-width: 54ch;
  margin-bottom: 28px;
}

.contact__email-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px 18px;
  margin-bottom: 28px;
}

.contact__email {
  max-width: 100%;
  overflow-wrap: anywhere;
  font-family: $font-display;
  font-size: clamp(20px, 3vw, 30px);
  font-weight: 700;
  letter-spacing: -0.025em;
  color: $secondary;
  border-bottom: 1px solid rgba($primary, 0.5);
  padding-bottom: 4px;
  transition: color $transition-fast, border-color $transition-fast;

  &:hover {
    color: $primary;
    border-color: $primary;
  }
}

.contact__copy {
  min-height: 38px;
  padding: 6px 14px;
  border-radius: 8px;
  border: 1px solid $border-strong;
  background: $elevated;
  font-size: 12.5px;
  font-weight: 500;
  color: $secondary;
  transition: border-color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: rgba($primary, 0.55);
    background: rgba($primary, 0.1);
  }
}

.contact__row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.contact__btn {
  :deep(svg) {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }
}

.footer {
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid $border;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12.5px;
  color: $dim;
  flex-wrap: wrap;
  gap: 12px;
}

.footer__sig {
  color: $muted;
}

@media (max-width: $mobile) {
  .contact__email {
    font-size: clamp(17px, 4.8vw, 22px);
  }

  .contact__row {
    display: grid;
    grid-template-columns: 1fr;
  }
}
</style>
