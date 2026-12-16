import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createI18n } from 'vue-i18n'

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
})

try {
  const { default: Hero } = await vite.ssrLoadModule('/src/components/sections/HeroSection.vue')
  const { profile } = await vite.ssrLoadModule('/src/data/profile.ts')
  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    const app = createSSRApp(Hero)
    app.use(createI18n({ legacy: false, locale, messages: { [locale]: copy } }))
    const html = await renderToString(app)
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(html.includes(profile.nameShort))
    assert.ok(html.includes(profile.avatar))
    for (const text of [copy.hero.role, copy.hero.status, copy.hero.bio, copy.location, copy.hero.cv_cta, copy.hero.projects_cta, copy.hero.ask_cta]) {
      assert.ok(html.includes(text), 'Missing hero text: ' + text)
    }
    for (const { name, level } of copy.about.languages) {
      assert.ok(html.includes(name) && html.includes(level))
    }
    const controls = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"|<button\b/g)].map(match => match[1] ?? 'button')
    assert.deepEqual(controls, ['#projects', 'button', '#ask', profile.social.github, profile.social.linkedin])
  }
  console.log('Hero checked: localized introduction, portrait, languages and action order.')
} finally {
  await vite.close()
}
