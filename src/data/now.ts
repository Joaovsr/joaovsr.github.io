export interface INowItem {
  id: 'building' | 'studying' | 'open_lab'
  projectSlugs?: string[]
}

export const nowItems: INowItem[] = [
  { id: 'building' },
  { id: 'studying' },
  { id: 'open_lab', projectSlugs: ['arcade_ai', 'ask_about_me', 'theo_glpi', 'agente_financeiro'] }
]
