import { computed } from 'vue'
import type { jsPDF } from 'jspdf'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/plugins/i18n'
import { profile } from '@/data/profile'
import { experiences } from '@/data/experience'
import { education, certifications } from '@/data/education'
import { skillCatalog } from '@/data/skills'
import { formatDate } from '@/utils/portfolio'

const ACCENT = [31, 85, 158] as const
const TEXT = [30, 32, 42] as const
const MUTED = [100, 105, 120] as const
const RULE = [220, 222, 232] as const

const PAGE_W = 210
const PAGE_H = 297
const MARGIN = 16
const CONTENT_W = PAGE_W - MARGIN * 2

interface Cursor {
  doc: jsPDF
  y: number
}

function setFont(doc: jsPDF, size: number, weight: 'normal' | 'bold' = 'normal') {
  doc.setFont('helvetica', weight)
  doc.setFontSize(size)
}

function setColor(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setTextColor(rgb[0], rgb[1], rgb[2])
}

function ensurePage(c: Cursor, needed: number) {
  if (c.y + needed > PAGE_H - MARGIN) {
    c.doc.addPage()
    c.y = MARGIN
  }
}

function rule(c: Cursor) {
  c.doc.setDrawColor(RULE[0], RULE[1], RULE[2])
  c.doc.setLineWidth(0.2)
  c.doc.line(MARGIN, c.y, PAGE_W - MARGIN, c.y)
  c.y += 4
}

function sectionTitle(c: Cursor, title: string) {
  ensurePage(c, 12)
  c.y += 2
  setFont(c.doc, 10, 'bold')
  setColor(c.doc, ACCENT)
  c.doc.text(title.toUpperCase(), MARGIN, c.y)
  c.y += 1.5
  c.doc.setDrawColor(ACCENT[0], ACCENT[1], ACCENT[2])
  c.doc.setLineWidth(0.6)
  c.doc.line(MARGIN, c.y, MARGIN + 14, c.y)
  c.y += 5
}

function paragraph(c: Cursor, text: string, opts?: { size?: number; lineHeight?: number; color?: readonly [number, number, number]; weight?: 'normal' | 'bold' }) {
  const size = opts?.size ?? 9.5
  const lh = opts?.lineHeight ?? 4.6
  const weight = opts?.weight ?? 'normal'
  const color = opts?.color ?? TEXT
  setFont(c.doc, size, weight)
  setColor(c.doc, color)
  const lines = c.doc.splitTextToSize(text, CONTENT_W) as string[]
  for (const line of lines) {
    if (!line) {
      c.y += 1
      continue
    }
    ensurePage(c, lh)
    c.doc.text(line, MARGIN, c.y)
    c.y += lh
  }
}

function keyValueLine(c: Cursor, key: string, value: string, opts?: { size?: number }) {
  const size = opts?.size ?? 9.5
  ensurePage(c, 5)
  setFont(c.doc, size, 'bold')
  setColor(c.doc, TEXT)
  c.doc.text(key, MARGIN, c.y)
  const keyW = c.doc.getTextWidth(key)
  setFont(c.doc, size, 'normal')
  setColor(c.doc, MUTED)
  c.doc.text(value, MARGIN + keyW + 2, c.y)
  c.y += 5
}

function chips(c: Cursor, items: string[]) {
  ensurePage(c, 6)
  setFont(c.doc, 8, 'normal')
  setColor(c.doc, MUTED)
  const text = items.join('  ·  ')
  const lines = c.doc.splitTextToSize(text, CONTENT_W) as string[]
  for (const line of lines) {
    ensurePage(c, 4)
    c.doc.text(line, MARGIN, c.y)
    c.y += 4
  }
  c.y += 1
}

export function useCvPdf() {
  const { t, te, tm, locale } = useI18n()
  const currentLocale = computed(() => locale.value as Locale)
  const languages = computed(() => tm('about.languages') as Array<{ name: string; level: string }>)

  async function downloadCv() {
    const { default: JsPdfCtor } = await import('jspdf')
    const doc = new JsPdfCtor({ unit: 'mm', format: 'a4', orientation: 'portrait' })
    const c: Cursor = { doc, y: MARGIN }

    // ─── Header ───────────────────────────────────────────────────────
    setFont(doc, 22, 'bold')
    setColor(doc, TEXT)
    doc.text(profile.name.toUpperCase(), MARGIN, c.y + 6)
    c.y += 11

    setFont(doc, 11, 'normal')
    setColor(doc, ACCENT)
    doc.text(`${t('role')} · ${t('role_sub')}`, MARGIN, c.y)
    c.y += 6

    setFont(doc, 8.5, 'normal')
    setColor(doc, MUTED)
    const githubLabel = profile.social.github.replace(/^https?:\/\//, '')
    const linkedinLabel = profile.social.linkedin.replace(/^https?:\/\//, '').replace(/\/$/, '')
    const contactLine1 = `${t('location')}  ·  ${profile.email}`
    const contactLine2 = `${githubLabel}  ·  ${linkedinLabel}`
    doc.text(contactLine1, MARGIN, c.y)
    c.y += 4
    doc.text(contactLine2, MARGIN, c.y)
    c.y += 5
    rule(c)

    // ─── Summary ───────────────────────────────────────────────────────
    sectionTitle(c, currentLocale.value === 'pt-BR' ? 'Resumo' : 'Summary')
    paragraph(c, t('about.text'))
    c.y += 1
    paragraph(c, t('about.text2'))

    // ─── Experience ────────────────────────────────────────────────────
    sectionTitle(c, t('experience.title'))
    for (const exp of experiences) {
      ensurePage(c, 24)

      // Period (right) + role (left)
      const period = `${formatDate(exp.startDate, currentLocale.value)} - ${exp.finishDate ? formatDate(exp.finishDate, currentLocale.value) : t('experience.present')}`
      setFont(doc, 10, 'bold')
      setColor(doc, TEXT)
      doc.text(t(`experience.${exp.slug}.role`), MARGIN, c.y)
      setFont(doc, 8.5, 'normal')
      setColor(doc, MUTED)
      const periodW = doc.getTextWidth(period)
      doc.text(period, PAGE_W - MARGIN - periodW, c.y)
      c.y += 4.5

      // Company
      setFont(doc, 9, 'normal')
      setColor(doc, ACCENT)
      doc.text(exp.companyKey ? t(exp.companyKey) : exp.company, MARGIN, c.y)
      c.y += 5
      if (exp.location || exp.workMode) {
        const location = [exp.location, exp.workMode ? t(`experience.${exp.workMode}`) : ''].filter(Boolean).join(' · ')
        paragraph(c, location, { size: 8, lineHeight: 4, color: MUTED })
        c.y += 1
      }

      // Description
      paragraph(c, t(`experience.${exp.slug}.description`), { size: 9, lineHeight: 4.2 })

      // Skills
      if (exp.skills.length) {
        chips(c, exp.skills.map(skill => {
          const key = 'experience.skill_names.' + skill
          return te(key) ? t(key) : skill
        }))
      }
      c.y += 2
    }

    // ─── Skills ────────────────────────────────────────────────────────
    sectionTitle(c, t('skills.title'))
    for (const cat of skillCatalog.categories) {
      const list = skillCatalog.byCategory[cat]
      if (!list.length) continue
      const value = list.map(s => s.name).join('  ·  ')
      ensurePage(c, 6)
      setFont(doc, 9, 'bold')
      setColor(doc, TEXT)
      const label = `${t(`skills.categories.${cat}`)}:`
      doc.text(label, MARGIN, c.y)
      const labelW = doc.getTextWidth(label)
      setFont(doc, 9, 'normal')
      setColor(doc, MUTED)
      const wrapped = doc.splitTextToSize(value, CONTENT_W - labelW - 2) as string[]
      doc.text(wrapped[0], MARGIN + labelW + 2, c.y)
      c.y += 4.5
      for (let i = 1; i < wrapped.length; i++) {
        ensurePage(c, 4.5)
        doc.text(wrapped[i], MARGIN + labelW + 2, c.y)
        c.y += 4.5
      }
      c.y += 1
    }

    // ─── Education ─────────────────────────────────────────────────────
    sectionTitle(c, t('education.title'))
    for (const edu of education) {
      ensurePage(c, 18)
      paragraph(c, t(`education.${edu.slug}.degree`), { size: 10, weight: 'bold', lineHeight: 4.5 })
      const period = `${formatDate(edu.startDate, currentLocale.value)} - ${edu.finishDate ? formatDate(edu.finishDate, currentLocale.value) : t('education.ongoing')}`
      setFont(doc, 9, 'normal')
      setColor(doc, MUTED)
      doc.text(edu.institution, MARGIN, c.y)
      setFont(doc, 8.5, 'normal')
      const periodW = doc.getTextWidth(period)
      doc.text(period, PAGE_W - MARGIN - periodW, c.y)
      c.y += 6
      const focusKey = `education.${edu.slug}.focus`
      if (te(focusKey)) {
        paragraph(c, t(focusKey), { size: 9, lineHeight: 4.2 })
        c.y += 2
      }
    }

    // ─── Certifications ────────────────────────────────────────────────
    sectionTitle(c, t('education.certifications_title'))
    for (const cert of certifications) {
      ensurePage(c, 5)
      setFont(doc, 9, 'bold')
      setColor(doc, TEXT)
      doc.text('•', MARGIN, c.y)
      doc.text(cert.title, MARGIN + 4, c.y)
      const titleW = doc.getTextWidth(cert.title)
      setFont(doc, 8.5, 'normal')
      setColor(doc, MUTED)
      doc.text(`— ${cert.issuer}`, MARGIN + 4 + titleW + 2, c.y)
      c.y += 4.5
    }

    // ─── Languages ─────────────────────────────────────────────────────
    sectionTitle(c, t('about.languages_title'))
    for (const lang of languages.value) {
      keyValueLine(c, lang.name, ` · ${lang.level}`)
    }

    // ─── Footer ────────────────────────────────────────────────────────
    const totalPages = doc.getNumberOfPages()
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i)
      setFont(doc, 7.5, 'normal')
      setColor(doc, MUTED)
      const footerText = `${currentLocale.value === 'pt-BR' ? 'Gerado pelo portfolio' : 'Generated from portfolio'} · joaovsr.github.io  ·  ${i} / ${totalPages}`
      doc.text(footerText, PAGE_W / 2, PAGE_H - 8, { align: 'center' })
    }

    const slug = profile.name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-')
    const filename = `${slug}-CV-${currentLocale.value === 'pt-BR' ? 'PT' : 'EN'}.pdf`
    doc.save(filename)
  }

  return { downloadCv }
}
