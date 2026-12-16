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
  const { default: Education } = await vite.ssrLoadModule('/src/components/sections/EducationSection.vue')
  const { default: Contact } = await vite.ssrLoadModule('/src/components/sections/ContactSection.vue')
  const { education, certifications } = await vite.ssrLoadModule('/src/data/education.ts')
  const { profile } = await vite.ssrLoadModule('/src/data/profile.ts')
  assert.equal(education.length, 3)
  assert.equal(certifications.length, 8)

  for (const locale of ['pt-BR', 'en-US']) {
    const copy = JSON.parse(readFileSync(new URL('../src/locales/' + locale + '.json', import.meta.url)))
    const render = component => renderToString(createSSRApp(component).use(
      createI18n({ legacy: false, locale, messages: { [locale]: copy } })
    ))
    const html = await render(Education)
    assert.match(html, /id="education"/)
    assert.equal(html.split(copy.education.ongoing).length, 2)
    assert.ok(html.includes(copy.education.usp.focus))
    const [initial, more] = html.split('<details')
    assert.doesNotMatch(more, /^[^>]*\bopen\b/)
    const rows = initial.match(/<li\b.*?<\/li>/gs)
    assert.equal(rows.length, 6)
    assert.ok(rows[0].includes(copy.education.usp.degree))
    for (const [i, { slug, institution }] of education.entries()) {
      assert.ok(rows[i].includes(copy.education[slug].degree) && rows[i].includes(institution))
    }
    assert.equal(more.match(/<li\b/g).length, 5)
    for (const [i, { title, issuer }] of certifications.entries()) {
      const group = i < 3 ? initial : more
      assert.ok(group.includes(title) && group.includes(issuer))
    }

    const contact = await render(Contact)
    const links = [...contact.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(links, ['mailto:' + profile.email, profile.social.github, profile.social.linkedin])
    assert.ok(contact.includes('>' + profile.email + '</a>') && contact.includes(copy.location))
    const buttons = contact.match(/<button\b.*?<\/button>/gs)
    assert.equal(buttons.length, 2)
    assert.ok(buttons[0].includes(copy.contact.copy_label) && buttons[1].includes(copy.download_cv))
    assert.match(contact, /role="status"/)
  }
  console.log('Education, certification disclosure and independent contact actions checked in PT and EN.')
} finally {
  await vite.close()
}
