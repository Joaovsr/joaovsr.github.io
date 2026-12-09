<template>
  <section id="hero" ref="heroRef" class="section hero" :class="{ 'hero--paused': !motionActive }" aria-labelledby="hero-title">
    <div class="hero__left">
      <div class="hero__status">
        <span class="hero__status-dot" aria-hidden="true"></span>
        <span>{{ t('about.open_to') }}</span>
      </div>

      <h1 id="hero-title" class="hero__name">
        {{ profile.nameShort }}
      </h1>

      <p class="hero__role">{{ t('hero.role') }}</p>

      <p class="hero__bio">{{ t('tagline') }}</p>

      <div class="hero__cta">
        <a href="#projects" class="btn btn--primary">
          {{ t('hero.projects_cta') }}
        </a>
        <button type="button" class="btn btn--ghost" @click="downloadCv">
          {{ t('download_cv') }}
        </button>
        <a href="#ask" class="text-link hero__ask-link">
          {{ t('hero.ask_cta') }}
        </a>
      </div>

      <dl class="hero__facts">
        <div class="hero__fact">
          <dt>{{ t('hero.current_label') }}</dt>
          <dd>{{ t('hero.current_value') }}</dd>
        </div>
        <div class="hero__fact">
          <dt>{{ t('hero.education_label') }}</dt>
          <dd>{{ t('hero.education_value') }}</dd>
        </div>
      </dl>
    </div>

    <aside class="hero__right">
      <figure ref="portraitRef" class="portrait-card">
        <div class="portrait-card__media">
          <img
            class="portrait-card__img"
            :src="profile.avatar"
            :alt="profile.name"
            width="1042"
            height="1042"
            fetchpriority="high"
          />
        </div>
        <figcaption class="portrait-card__meta">
          <p class="portrait-card__location">{{ t('location') }}</p>
          <dl class="portrait-card__languages" :aria-label="t('about.languages_title')">
            <div v-for="language in languages" :key="language.name">
              <dt>{{ language.name }}</dt>
              <dd>{{ language.level }}</dd>
            </div>
          </dl>
        </figcaption>
      </figure>

      <div class="hero__social">
        <a :href="profile.social.github" target="_blank" rel="noopener noreferrer" class="hero__social-link">
          <GithubIcon /> GitHub <span aria-hidden="true">↗</span>
        </a>
        <a :href="profile.social.linkedin" target="_blank" rel="noopener noreferrer" class="hero__social-link">
          <LinkedinIcon /> LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </aside>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { profile } from '@/data/profile'
import { useCvPdf } from '@/composables/useCvPdf'
import { useHeroMotion } from '@/composables/useHeroMotion'
import GithubIcon from '@/components/icons/Github.vue'
import LinkedinIcon from '@/components/icons/Linkedin.vue'

const { t, tm } = useI18n()
const { downloadCv } = useCvPdf()
const heroRef = ref<HTMLElement>()
const portraitRef = ref<HTMLElement>()
const { active: motionActive } = useHeroMotion(heroRef, portraitRef)

const languages = computed(() => tm('about.languages') as Array<{ name: string; level: string }>)
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(300px, 360px);
  gap: 64px;
  align-items: center;
  padding-top: 68px;
  padding-bottom: 84px;
  min-height: calc(100svh - 72px);

  @media (max-width: $tablet) {
    grid-template-columns: minmax(0, 1fr) 290px;
    gap: 36px;
    min-height: auto;
  }
}

.hero--paused :deep(*) {
  animation-play-state: paused !important;
}

@media (prefers-reduced-motion: no-preference) {
  .hero__left > * {
    animation: hero-fade 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .hero__left > :nth-child(2) { animation-delay: 0.05s; }
  .hero__left > :nth-child(3) { animation-delay: 0.1s; }
  .hero__left > :nth-child(4) { animation-delay: 0.15s; }
  .hero__left > :nth-child(5) { animation-delay: 0.2s; }
  .hero__left > :nth-child(6) { animation-delay: 0.25s; }
  .hero__right { animation: hero-fade 0.65s 0.14s cubic-bezier(0.22, 1, 0.36, 1) both; }
}

@keyframes hero-fade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  color: $muted;
  margin-bottom: 20px;
}

.hero__status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: $positive;
  box-shadow: 0 0 0 3px rgba($positive, 0.16);
}

.hero__name {
  font-family: $font-display;
  font-size: clamp(46px, 6.8vw, 76px);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.04em;
  color: $secondary;
  margin-bottom: 14px;
}

.hero__role {
  font-family: $font-display;
  font-size: clamp(18px, 2.2vw, 23px);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: $primary;
  margin-bottom: 22px;
}

.hero__role-sep {
  color: $dim;
  margin: 0 4px;
}

.hero__bio {
  font-size: clamp(16px, 1.35vw, 18px);
  color: $muted;
  line-height: 1.72;
  max-width: 56ch;
  margin-bottom: 30px;
}

.hero__cta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 16px;
}

.hero__ask-link {
  padding: 0 6px;
  color: $muted;

  &:hover {
    color: $secondary;
  }
}

.hero__facts {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid $border;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 32px;
  max-width: 560px;
}

.hero__fact dt {
  font-size: 12px;
  color: $dim;
  margin-bottom: 4px;
}

.hero__fact dd {
  font-size: 14px;
  font-weight: 500;
  color: $secondary;
  line-height: 1.45;
}

.hero__right {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.portrait-card {
  background: $surface;
  border: 1px solid $border;
  border-radius: 16px;
  overflow: hidden;
  transform: translate3d(var(--orb-x, 0px), var(--orb-y, 0px), 0);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color $transition-base;

  &:hover {
    border-color: $border-strong;
  }
}

.portrait-card__media {
  position: relative;
  aspect-ratio: 1 / 1;
  background: #0d1020;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 18%;
    background: linear-gradient(to top, rgba($surface, 0.85), transparent);
    pointer-events: none;
  }
}

.portrait-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.portrait-card__meta {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.portrait-card__location {
  font-size: 13.5px;
  font-weight: 500;
  color: $secondary;
}

.portrait-card__languages {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  font-size: 12.5px;

  div {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
  }

  dt {
    color: $dim;
  }

  dd {
    color: $accent;
    font-weight: 500;
  }
}

.hero__social {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.hero__social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid $border;
  background: rgba($surface, 0.75);
  font-size: 13px;
  font-weight: 500;
  color: $muted;
  transition: border-color $transition-fast, color $transition-fast, background-color $transition-fast;

  &:hover {
    border-color: $border-strong;
    color: $secondary;
    background: $elevated;
  }

  :deep(svg) {
    width: 15px;
    height: 15px;
    fill: currentColor;
  }
}

@media (max-width: $mobile) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
    gap: 28px;
    padding-top: 28px;
    padding-bottom: 52px;
  }

  .hero__right {
    order: -1;
    gap: 12px;
  }

  .portrait-card {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    align-items: center;
    border-radius: 14px;
    padding: 12px;
    gap: 14px;
    transform: none;
  }

  .portrait-card__media {
    width: 88px;
    height: 88px;
    border-radius: 12px;

    &::after {
      display: none;
    }
  }

  .portrait-card__meta {
    padding: 0;
    gap: 6px;
  }

  .hero__social {
    display: none;
  }

  .hero__status {
    margin-bottom: 12px;
  }

  .hero__name {
    font-size: clamp(36px, 10vw, 48px);
    margin-bottom: 10px;
  }

  .hero__role {
    font-size: 17px;
    margin-bottom: 16px;
  }

  .hero__bio {
    margin-bottom: 22px;
  }

  .hero__cta {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .hero__ask-link {
    justify-content: center;
    border: 1px solid $border;
    border-radius: 8px;
    color: $secondary;
  }

  .hero__facts {
    margin-top: 28px;
    padding-top: 20px;
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
