<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="contact__heading">
      <h2 id="contact-title" class="section__title">{{ t('contact.title') }}</h2>
      <svg class="orbit" viewBox="0 0 128 58" fill="none" stroke="currentColor" aria-hidden="true">
        <ellipse cx="64" cy="29" rx="64" ry="14" transform="rotate(-18 64 29)" opacity=".55" />
        <g fill="currentColor" stroke="none">
          <circle cx="18" cy="34" r="3" />
          <circle cx="109" cy="25" r="2" />
          <path d="M64 16q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13" />
        </g>
      </svg>
    </div>
    <p class="section__sub">{{ t('contact.subtitle') }}</p>

    <div class="contact__email-row">
      <a ref="email" :href="`mailto:${profile.email}`" class="contact__email">{{ profile.email }}</a>
      <button type="button" class="btn btn--ghost" @click="copyEmail">
        <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
        </svg>
        {{ t('contact.copy_label') }}
      </button>
    </div>
    <p class="contact__feedback" role="status">{{ feedback ? t(feedback) : '' }}</p>

    <div class="contact__links">
      <a :href="profile.social.github" target="_blank" rel="noopener noreferrer" class="text-link">
        <GithubIcon /> GitHub
      </a>
      <a :href="profile.social.linkedin" target="_blank" rel="noopener noreferrer" class="text-link">
        <LinkedinIcon /> LinkedIn
      </a>
      <button type="button" class="text-link" @click="downloadCv">
        <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
        </svg>
        {{ t('download_cv') }}
      </button>
    </div>

    <footer class="footer">
      <span>© {{ year }} {{ profile.name }} · {{ t('location') }}</span>
      <span>{{ t('contact.footer') }}</span>
    </footer>
  </section>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { useCvPdf } from '@/composables/useCvPdf'
import GithubIcon from '@/components/icons/Github.vue'
import LinkedinIcon from '@/components/icons/Linkedin.vue'

const { t } = useI18n()
const { downloadCv } = useCvPdf()
const year = new Date().getFullYear()
const email = ref<HTMLAnchorElement>()
const feedback = ref('')

async function copyEmail() {
  feedback.value = ''
  try {
    await navigator.clipboard.writeText(profile.email)
    feedback.value = 'contact.copied'
  } catch {
    feedback.value = 'contact.copy_failed'
    if (email.value) window.getSelection()?.selectAllChildren(email.value)
  }
}
</script>

<style lang="scss" scoped>
.contact {
  padding-bottom: $space-32;
  overflow-wrap: anywhere;
}

.contact__heading, .contact__email-row, .contact__links, .footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: $space-8 $space-24;
}

.contact__heading {
  margin-bottom: $space-12;
  gap: $space-8;
}

.orbit {
  width: clamp(48px, 14vw, 100px);
  color: $primary;

  g {
    filter: drop-shadow(0 0 5px $primary);
  }
}

.contact__email-row {
  margin-top: $space-24;
}

.contact__email {
  display: flex;
  align-items: center;
  min-height: 44px;
  max-width: 100%;
  font: 700 clamp(1.125rem, 5.8vw, 2.25rem)/1.3 $font-display;
  letter-spacing: -0.025em;
  user-select: text;
  color: $primary;
  text-decoration: underline 1px rgba($primary, 0.5);
  text-underline-offset: 0.18em;

  &:hover {
    color: $glow;
  }
}

.icon {
  width: 1.2em;
  height: 1.2em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.contact__feedback {
  font-size: $type-meta;
  color: $muted;
  line-height: 1.5;
  min-height: 1.5em;
  margin-top: $space-8;
}

.contact__links a {
  color: $secondary;

  &:hover {
    color: $glow;
  }

  svg {
    width: 1.35em;
    height: 1.35em;
    fill: currentColor;
  }
}

.footer {
  margin-top: $space-48;
  padding-top: $space-24;
  border-top: 1px solid $border;
  justify-content: space-between;
  font-size: $type-meta;
  line-height: 1.5;
  color: $muted;
}
</style>
