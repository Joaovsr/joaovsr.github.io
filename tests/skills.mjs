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
  const { skills, skillCatalog, featuredSkillGroups, projectsForSkill } = await vite.ssrLoadModule('/src/data/skills.ts')
  assert.equal(skills.length, 68)
  assert.equal(new Set(skills.map(skill => skill.id)).size, 68)
  assert.deepEqual(skillCatalog.categories, ['ai', 'backend', 'data', 'devops', 'mobile', 'frontend'])
  assert.deepEqual(skillCatalog.categories.flatMap(key => skillCatalog.byCategory[key]), skills)

  const featuredIds = featuredSkillGroups.flatMap(group => group.ids)
  assert.equal(featuredSkillGroups.length, 4)
  assert.equal(featuredIds.length, 14)
  const featured = skills.filter(skill => featuredIds.includes(skill.id))
  assert.equal(featured.length, featuredIds.length)
  const related = name => projectsForSkill(name, projects).map(project => project.slug)
  assert.deepEqual(related('Java'), [])
  assert.deepEqual(related('JavaScript (ES6+)'), ['theo_glpi'])
  assert.deepEqual(related('Flutter'), ['super_app'])
  assert.deepEqual(related('Docker'), [])
  assert.deepEqual(related('LangGraph'), ['fictor360_ai'])
  assert.deepEqual(related('WebSockets'), ['fictor360_ai'])
  assert.deepEqual(related('RAG'), ['hr_platform', 'ask_about_me'])
  assert.deepEqual(related('ETL / ELT'), ['data_pipeline'])
  assert.ok(related('SQL').includes('hr_platform'))

  const sample = [{ slug: 'example', technologies: ['OpenAI', 'Azure OpenAI', 'pgvector', 'SQLAlchemy', ' javascript '] }]
  assert.deepEqual(projectsForSkill('JavaScript (ES6+)', sample), sample)
  for (const name of ['Java', 'SQL', 'RAG', 'Agents', 'Tool Calling']) {
    assert.deepEqual(projectsForSkill(name, sample), [])
  }

  const { default: Skills } = await vite.ssrLoadModule('/src/components/sections/SkillsGraphSection.vue')
  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    const app = createSSRApp(Skills)
    app.use(createI18n({ legacy: false, locale, messages: { [locale]: copy } }))
    const html = (await renderToString(app)).replaceAll('&amp;', '&')
    assert.ok(html.includes(copy.skills.all.replace('{count}', skills.length)))
    assert.ok(!html.includes('JavaScript (ES6+)') && !html.includes('skill-results-title'))
    for (const group of featuredSkillGroups) assert.ok(html.includes(copy.skills.categories[group.key]))
    const buttons = html.match(/<button\b.*?<\/button>/gs)
    for (const { name } of featured) {
      const count = related(name).length
      assert.ok(html.includes('>' + name + '<'))
      const trigger = buttons.find(button => button.includes('>' + name + '<'))
      assert.equal(Boolean(trigger), count > 0, name)
      if (trigger) {
        assert.ok(trigger.includes('aria-pressed="false"'))
        assert.ok(trigger.includes('>' + count + '<'))
        const label = copy.skills.count.split(' | ')[count === 1 ? 0 : 1]
        assert.ok(trigger.includes(label.replace('{name}', name).replace('{count}', count)))
      }
    }
  }
  const linked = skills.filter(skill => related(skill.name).length)
  console.log(`Skills checked in PT and EN: 14 highlights, ${linked.length}/68 linked to projects.`)
} finally {
  await vite.close()
}
