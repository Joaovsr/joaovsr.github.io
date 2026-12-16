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
  const { projects } = await vite.ssrLoadModule('/src/data/projects.ts')
  const { default: ProjectModal } = await vite.ssrLoadModule('/src/components/ProjectModal.vue')
  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    for (const project of projects) {
      const app = createSSRApp(ProjectModal, { project })
      app.use(createI18n({ legacy: false, locale, messages: { [locale]: copy } }))
      const html = (await renderToString(app)).replaceAll("&#39;", "'")
      const text = copy.projects[project.slug]
      assert.match(html, /<dialog .*?aria-labelledby="project-title"/)
      assert.equal(html.match(/<h2 id="project-title"[^>]*>(.*?)<\/h2>/)?.[1], text.name)
      assert.equal(html.split(text.summary).length, 2)
      assert.doesNotMatch(html, /href="\/projects\/|40%|[Mm]ais de dez|[Mm]ore than ten/)
      const links = Array.from(html.matchAll(/href="([^"]+)"/g), match => match[1])
      assert.deepEqual(links, project.repoUrl ? [project.repoUrl] : [])

      const images = project.images ?? []
      const sources = Array.from(html.matchAll(/<img src="([^"]+)"/g), match => match[1])
      assert.deepEqual(sources, images.length > 1 ? [images[0], ...images] : images)
      if (images.length) assert.ok(html.includes('alt="' + text.image_alt[0] + '"'))
      if (images.length > 1) {
        for (const [index, description] of text.image_alt.entries()) {
          const label = copy.projectDetail.show.replace('{number}', index + 1)
            .replace('{count}', images.length).replace('{description}', description)
          assert.ok(html.includes('aria-label="' + label + '"'))
        }
      }
      assert.equal(html.includes(copy.projects.screenshots_label), images.length > 0)
      assert.equal(html.match(/aria-pressed="true"/g)?.length ?? 0, images.length > 1 ? 1 : 0)
      const order = [text.name, text.summary, ...images, text.result, text.problem, text.solution, copy.projects.tech_label]
      let previous = -1
      for (const value of order) {
        const index = html.indexOf(value, previous + 1)
        assert.ok(index > previous, project.slug + ' missing or misplaced ' + value)
        previous = index
      }
    }
  }
  console.log('Project details checked in PT and EN for order, original galleries, outcomes and links.')
} finally {
  await vite.close()
}
