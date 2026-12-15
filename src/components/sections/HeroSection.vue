<template>
  <section id="hero" ref="heroRef" class="section hero" aria-labelledby="hero-title">
    <h1 id="hero-title" class="hero__name">{{ profile.nameShort }}</h1>
    <div class="portrait">
      <img :src="profile.avatar" :alt="profile.name" width="1042" height="1042" fetchpriority="high" />
      <div ref="orbitRef" class="portrait__orbit" aria-hidden="true">
        <svg viewBox="0 0 440 440" fill="none" stroke="currentColor">
          <path opacity=".3" d="M160 158C50 196-15 253 7 280s113 22 193 2M274 125c105-15 159-4 162 22 4 28-66 77-163 116" />
          <path opacity=".18" stroke-dasharray="2 7" d="M42 240a185 185 0 1 1 363-49" />
          <g fill="currentColor" stroke="none">
            <circle cx="27" cy="291" r="3" />
            <circle cx="396" cy="199" r="3.5" />
            <circle cx="89" cy="102" r="2.5" />
            <path d="M373 76q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10M66 219q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7" />
          </g>
        </svg>
      </div>
    </div>
    <p class="hero__role">{{ t('hero.role') }}</p>
    <p class="hero__status">{{ t('hero.status') }}</p>
    <div class="hero__body">
      <p class="hero__bio">{{ t('hero.bio') }}</p>
      <div class="hero__cta">
        <a href="#projects" class="btn btn--primary">
          {{ t('hero.projects_cta') }}
          <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
            <path d="M12 4v16m-7-7 7 7 7-7" />
          </svg>
        </a>
        <button type="button" class="btn btn--ghost" :aria-label="t('download_cv')" @click="downloadCv">
          <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
          </svg>
          {{ t('hero.cv_cta') }}
        </button>
      </div>
      <div class="hero__links">
        <a href="#ask" class="text-link">
          <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
            <path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8l-6 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3Z" />
            <path d="M8 11h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.5" />
          </svg>
          {{ t('hero.ask_cta') }}
        </a>
        <a :href="profile.social.github" target="_blank" rel="noopener noreferrer" class="text-link">
          <GithubIcon /> GitHub
        </a>
        <a :href="profile.social.linkedin" target="_blank" rel="noopener noreferrer" class="text-link">
          <LinkedinIcon /> LinkedIn
        </a>
      </div>
      <div class="hero__meta">
        <span>
          <svg viewBox="0 0 24 24" class="icon" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {{ t('location') }}
        </span>
        <dl :aria-label="t('about.languages_title')">
          <div v-for="language in languages" :key="language.name">
            <dt>{{ language.name }}</dt>
            <dd>{{ language.level }}</dd>
          </div>
        </dl>
      </div>
    </div>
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
const orbitRef = ref<HTMLElement>()
useHeroMotion(heroRef, orbitRef)

const languages = computed(() => tm('about.languages') as Array<{ name: string; level: string }>)
</script>

<style lang="scss" scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  grid-template-areas:
    'status portrait'
    'name portrait'
    'role portrait'
    'body portrait';
  column-gap: $space-24;
  align-items: center;
}

.hero__name {
  grid-area: name;
  font: 800 $type-name/1.04 $font-display;
  letter-spacing: -0.035em;

  &::after {
    content: '';
    display: inline-block;
    width: 0.135em;
    aspect-ratio: 1;
    border-radius: 50%;
    margin-left: 0.06em;
    background: $primary;
  }
}

.hero__role {
  grid-area: role;
  color: $primary;
  font: 600 clamp(1.125rem, 2.15vw, 1.625rem)/1.25 $font-display;
  letter-spacing: -0.025em;
  text-wrap: balance;
  margin-top: $space-12;
}

.hero__status {
  grid-area: status;
  display: flex;
  align-items: center;
  gap: 10px;
  color: $muted;
  font-size: $type-meta;
  line-height: 1.5;
  margin-bottom: $space-24;

  &::before {
    content: '';
    flex: 0 0 8px;
    height: 8px;
    margin-left: 3px;
    border-radius: 50%;
    background: $positive;
    box-shadow: 0 0 0 3px rgba($positive, 0.14);
  }
}

.hero__body {
  grid-area: body;
  min-width: 0;
  overflow-wrap: anywhere;
}

.hero__bio {
  max-width: 51ch;
  text-wrap: balance;
  margin-block: 20px $space-32;
  color: $muted;
  line-height: 1.65;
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

.hero__cta,
.hero__links,
.hero__meta,
.hero__meta dl {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: $space-12;
}

.hero__cta .btn {
  min-height: 48px;
  font-weight: 600;
  padding-inline: $space-24;
}

.hero__links {
  gap: 0 $space-24;
  margin-block: $space-12 $space-16;

  a[target] {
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
}

.hero__meta {
  gap: $space-8 $space-24;
  color: $muted;
  font-size: $type-meta;
  line-height: 1.4;

  span, dl div {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  dd {
    text-transform: lowercase;
    color: $secondary;
  }
}

.portrait {
  grid-area: portrait;
  position: relative;
  aspect-ratio: 1;
  width: 100%;

  &::before {
    content: '';
    position: absolute;
    inset: -6%;
    background: radial-gradient(ellipse, rgba($primary, 0.35), rgba($primary, 0.07) 48%, transparent 70%);
  }

  img {
    width: 100%;
    height: auto;
    mask-image: radial-gradient(ellipse 50% 55% at 50% 44%, black 58%, rgba(black, 0.35) 80%, transparent 100%),
      linear-gradient(black 62%, rgba(black, 0.12) 92%, transparent);
    mask-composite: intersect;
  }
}

.portrait__orbit {
  position: absolute;
  inset: -3%;
  color: $primary;
  transform: translate(var(--orb-x, 0), var(--orb-y, 0));
  transition: transform $transition-slow;

  path:first-child {
    mask-image: linear-gradient(90deg, black 15%, transparent 34% 66%, black 85%);
  }

  g {
    filter: drop-shadow(0 0 5px $primary);
  }
}

@media (max-width: 720px) {
  .hero {
    grid-template-columns: minmax(0, 1fr) clamp(64px, 20vw, 88px);
    grid-template-areas:
      'name portrait'
      'role role'
      'status status'
      'body body';
    column-gap: $space-12;
    padding-block: $space-32;
  }

  .hero__name {
    font-size: clamp(2rem, 10.25vw, 3.5rem);
  }

  .hero__role {
    font-size: clamp(1.25rem, 5.6vw, 1.5rem);
    margin-top: $space-8;
  }

  .hero__status {
    margin: $space-12 0 0;
  }

  .hero__bio {
    margin-block: $space-16 $space-24;
  }

  .hero__cta .btn {
    padding-inline: $space-16;
  }

  .hero__links {
    gap: 0 $space-16;
    margin-bottom: $space-8;

    a {
      gap: 5px;
    }
  }

  .portrait__orbit {
    display: none;
  }
}

@media (max-width: 374px) {
  .hero__links {
    column-gap: $space-12;

    svg {
      display: none;
    }
  }
}
</style>
