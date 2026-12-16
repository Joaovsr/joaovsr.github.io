import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createI18n } from 'vue-i18n'

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }
})

try {
  const { projects, featuredProjects, projectCatalog } = await vite.ssrLoadModule('/src/data/projects.ts')
  const slugs = list => list.map(project => project.slug)
  assert.deepEqual(slugs(featuredProjects), ['fictor360_ai', 'arcade_ai', 'hr_platform', 'super_app'])
  assert.deepEqual(projectCatalog.all.slice(0, 4), featuredProjects)
  assert.equal(projectCatalog.all.slice(4).length, 8)
  assert.deepEqual(slugs(projectCatalog.all).sort(), slugs(projects).sort())
  for (const [filter, count] of Object.entries({ all: 12, ai: 8, fullstack: 7, mobile_data: 4, public: 6 })) {
    const list = projectCatalog[filter]
    assert.equal(new Set(slugs(list)).size, count, 'Distinct projects for ' + filter)
    assert.equal(list.length, count)
    assert.ok(list.every(project => projects.includes(project)))
  }
  assert.deepEqual(projectCatalog.public, projectCatalog.all.filter(project => project.repoUrl))
  assert.ok(projects.every(project => project.status !== 'private' || !project.repoUrl))
  assert.ok(projectCatalog.ai.includes(featuredProjects[0]) && projectCatalog.fullstack.includes(featuredProjects[0]))

  const { default: Projects } = await vite.ssrLoadModule('/src/components/sections/ProjectsSection.vue')
  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    const app = createSSRApp(Projects)
    app.use(createI18n({ legacy: false, locale, messages: { [locale]: copy } }))
    const html = await renderToString(app)
    const cards = html.match(/<article\b.*?<\/article>/gs)
    assert.equal(cards.length, 4)
    for (const [index, project] of featuredProjects.entries()) {
      const card = cards[index]
      const cover = project.cover ?? project.images[0]
      assert.match(cover, /\.webp$/)
      assert.ok(existsSync(new URL('../public' + cover, import.meta.url)))
      assert.ok(card.includes('src="' + cover + '"'))
      const text = copy.projects[project.slug]
      assert.ok(text.cover_alt?.trim() && card.includes('alt="' + text.cover_alt + '"'))
      assert.ok(card.includes(text.name) && card.includes(text.summary))
      assert.equal(card.match(/<button\b/g)?.length, 1)
      assert.equal(card.includes('<a '), Boolean(project.repoUrl))
    }
  }
  console.log('Projects checked: featured order, catalog membership, filters, covers, labels and links.')
} finally {
  await vite.close()
}
