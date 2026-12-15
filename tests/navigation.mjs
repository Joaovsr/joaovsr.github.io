import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

const read = path => readFileSync(new URL('../src/' + path, import.meta.url), 'utf8')
async function loadData(name) {
  const { outputText } = ts.transpileModule(read('data/' + name + '.ts'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 }
  })
  return import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'))
}

const { NAV_SECTIONS } = await loadData('navigation')
const { projects } = await loadData('projects')
assert.deepEqual(NAV_SECTIONS, ['hero', 'projects', 'experience', 'ask', 'skills', 'education', 'contact'])
assert.equal(projects.length, 12, 'Search must include the complete catalog')
for (const slug of ['arcade_ai', 'ask_about_me', 'theo_glpi', 'agente_financeiro']) {
  const project = projects.find(p => p.slug === slug)
  assert.equal(project?.status, 'public', 'Missing public project from Now: ' + slug)
}
for (const lang of ['pt-BR', 'en-US']) {
  const locale = JSON.parse(read('locales/' + lang + '.json'))
  assert.deepEqual(Object.keys(locale.nav).sort(), [...NAV_SECTIONS].sort())
  for (const id of NAV_SECTIONS) assert.ok(locale.nav[id]?.trim(), 'Missing navigation label: ' + id)
  if (lang === 'pt-BR') assert.equal(locale.nav.skills, 'Especialidades')
}
console.log('Navigation checked: seven destinations, localized labels and public projects from Now.')
