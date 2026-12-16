import type { IProject } from '@/interfaces/project'

type ProjectTopic = 'ai' | 'fullstack' | 'mobile_data'
type CatalogProject = IProject & { topics: ProjectTopic[] }

export const projects: CatalogProject[] = [
  {
    slug: 'fictor360_ai',
    topics: ['ai', 'fullstack'],
    title: 'Fictor360 AI — Agente Conversacional com Power BI',
    technologies: ['LangChain', 'Azure OpenAI', 'TypeScript', 'Power BI MCP', 'DAX', 'WebSocket'],
    status: 'private',
    images: ['/projects/fictor360ai.webp']
  },
  {
    slug: 'hr_platform',
    topics: ['ai', 'fullstack'],
    title: 'Plataforma de Gestão de Pessoas com IA',
    technologies: ['NestJS', 'React', 'PostgreSQL', 'pgvector', 'Azure OpenAI', 'Azure AD', 'Bull', 'Microsoft Teams', 'Kubernetes'],
    status: 'private',
    cover: '/projects/hr-platform-2.webp',
    images: ['/projects/hr-platform.webp', '/projects/hr-platform-2.webp']
  },
  {
    slug: 'arcade_ai',
    topics: ['ai', 'fullstack'],
    title: 'Arcade AI',
    technologies: ['React', 'TypeScript', 'OpenAI', 'LM Studio', 'HTML5 Canvas', 'Vite', 'Web Audio API'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/tetris',
    cover: '/projects/arcade-breakout-ai.webp',
    images: [
      '/projects/arcade-ai.webp',
      '/projects/tetris-ai.webp',
      '/projects/arcade-snake-ai.webp',
      '/projects/arcade-breakout-ai.webp'
    ]
  },
  {
    slug: 'agente_financeiro',
    topics: ['ai'],
    title: 'Agente Financeiro',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Telegram', 'OpenAI'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/agente-financeiro'
  },
  {
    slug: 'super_app',
    topics: ['fullstack', 'mobile_data'],
    title: 'InCubo — Super-App Fictor Alimentos',
    technologies: ['Flutter', 'NestJS', 'React', 'TypeScript', 'Kubernetes', 'RabbitMQ', 'Azure AD'],
    status: 'private',
    images: ['/projects/super-app-mobile.webp']
  },
  {
    slug: 'yt_signals',
    topics: ['ai', 'fullstack'],
    title: 'YT Signals',
    technologies: ['React', 'TypeScript', 'Node.js', 'OpenAI', 'YouTube API', 'Chrome Extension'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/yt-signals',
    images: ['/projects/yt-signals.webp']
  },
  {
    slug: 'ask_about_me',
    topics: ['ai'],
    title: 'Ask About Me',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'OpenAI', 'SQLAlchemy'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/ask-about-me'
  },
  {
    slug: 'theo_glpi',
    topics: ['ai'],
    title: 'Theo GLPI',
    technologies: ['Node.js', 'JavaScript', 'OpenAI', 'Microsoft Teams', 'GLPI', 'Adaptive Cards'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/theo-glpi'
  },
  {
    slug: 'candidate_portal',
    topics: ['ai', 'fullstack'],
    title: 'Portal do Candidato — Fictor Alimentos',
    technologies: ['NestJS', 'React', 'Vite', 'PostgreSQL', 'OAuth2', 'Azure OpenAI', 'Webhooks HMAC'],
    status: 'private',
    images: ['/projects/candidate-portal.webp', '/projects/candidate-portal-2.webp']
  },
  {
    slug: 'fictor360_pbi',
    topics: ['fullstack', 'mobile_data'],
    title: 'Fictor360 — Power BI Embedded',
    technologies: ['Power BI Embedded', 'NestJS', 'TypeScript', 'Azure AD', 'RLS', 'API'],
    status: 'private',
    images: ['/projects/fictor360.webp']
  },
  {
    slug: 'data_pipeline',
    topics: ['mobile_data'],
    title: 'Pipeline de Dados BI',
    technologies: ['Python', 'Pandas', 'Metabase', 'Power BI', 'SQL'],
    status: 'private',
    images: ['/projects/data-pipeline.webp']
  },
  {
    slug: 'filmoteca_tmdb',
    topics: ['mobile_data'],
    title: 'Filmoteca TMDB',
    technologies: ['Kotlin', 'Jetpack Compose', 'Room', 'Retrofit', 'Paging 3', 'Koin'],
    status: 'public',
    repoUrl: 'https://github.com/Joaovsr/fimoteca-tmbd',
    images: ['/projects/filmoteca-tmdb.webp']
  }
]

const featuredSlugs = ['fictor360_ai', 'arcade_ai', 'hr_platform', 'super_app']
export const featuredProjects = featuredSlugs
  .map(slug => projects.find(project => project.slug === slug))
  .filter((project): project is CatalogProject => Boolean(project))

const all = [...featuredProjects, ...projects.filter(project => !featuredSlugs.includes(project.slug))]

export const projectCatalog = {
  all,
  ai: all.filter(project => project.topics.includes('ai')),
  fullstack: all.filter(project => project.topics.includes('fullstack')),
  mobile_data: all.filter(project => project.topics.includes('mobile_data')),
  public: all.filter(project => project.status === 'public')
}
