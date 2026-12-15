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
  const { experiences } = await vite.ssrLoadModule('/src/data/experience.ts')
  const { projects } = await vite.ssrLoadModule('/src/data/projects.ts')
  const { default: Experience } = await vite.ssrLoadModule('/src/components/sections/ExperienceSection.vue')
  assert.deepEqual(experiences.map(job => job.slug), ['self_employed', 'fictor', 'atalaia_dev', 'atalaia_it', 'inss'])
  assert.equal(experiences[0].finishDate, undefined)
  assert.deepEqual(experiences[1].projectSlugs, ['hr_platform', 'super_app'])
  for (const [index, job] of experiences.entries()) {
    if (index) assert.ok(job.finishDate <= experiences[index - 1].startDate)
    for (const slug of job.projectSlugs ?? []) assert.ok(projects.some(project => project.slug === slug))
  }

  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    assert.notEqual(copy.experience.atalaia_it.role, copy.experience.atalaia_dev.role)
    const app = createSSRApp(Experience)
    app.use(createI18n({ legacy: false, locale, messages: { [locale]: copy } }))
    const html = (await renderToString(app)).replaceAll('&#39;', "'").replaceAll('&amp;', '&')
    const rows = html.match(/<article\b.*?<\/article>/gs)
    assert.equal(rows.length, experiences.length)
    assert.doesNotMatch(html, /40\s*%/)
    for (const [index, job] of experiences.entries()) {
      const entry = copy.experience[job.slug]
      const [intro, details] = rows[index].split('<details')
      assert.ok(entry.summary?.trim() && entry.summary.length < entry.description.length)
      for (const part of entry.role.split(' · ')) assert.ok(intro.includes(part))
      assert.ok(intro.includes(entry.company ?? job.company) && intro.includes(entry.summary))
      assert.doesNotMatch(details, /^[^>]*\bopen\b/)
      for (const paragraph of entry.description.split('\n\n')) assert.ok(details.includes(paragraph))
      for (const skill of job.skills) assert.ok(details.includes(copy.experience.skill_names[skill] ?? skill))
      assert.equal(details.match(/<li\b/g)?.length, job.skills.length)
      assert.equal(details.match(/aria-haspopup="dialog"/g)?.length ?? 0, job.projectSlugs?.length ?? 0)
      for (const slug of job.projectSlugs ?? []) assert.ok(details.includes(copy.projects[slug].name))
    }
  }
  console.log('Experience checked in PT and EN for chronology, summaries, full details and project links.')
} finally {
  await vite.close()
}
