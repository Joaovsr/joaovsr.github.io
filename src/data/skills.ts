import type { IProject } from '@/interfaces/project'
import type { ISkill } from '@/interfaces/skill'
import ReactLogo from '@/components/icons/skills/ReactLogo.vue'
import VueLogo from '@/components/icons/skills/VueLogo.vue'
import AngularLogo from '@/components/icons/skills/AngularLogo.vue'
import TailwindLogo from '@/components/icons/skills/TailwindLogo.vue'
import TypescriptLogo from '@/components/icons/skills/TypescriptLogo.vue'
import JavascriptLogo from '@/components/icons/skills/JavascriptLogo.vue'
import NestjsLogo from '@/components/icons/skills/NestjsLogo.vue'
import NodeLogo from '@/components/icons/skills/NodeLogo.vue'
import PythonLogo from '@/components/icons/skills/PythonLogo.vue'
import DjangoLogo from '@/components/icons/skills/DjangoLogo.vue'
import FastApiLogo from '@/components/icons/skills/FastApiLogo.vue'
import GraphQlLogo from '@/components/icons/skills/GraphQlLogo.vue'
import MongoDbLogo from '@/components/icons/skills/MongoDbLogo.vue'
import RedisLogo from '@/components/icons/skills/RedisLogo.vue'
import RabbitMqLogo from '@/components/icons/skills/RabbitMqLogo.vue'
import JavaLogo from '@/components/icons/skills/JavaLogo.vue'
import PhpLogo from '@/components/icons/skills/PhpLogo.vue'
import PostgresLogo from '@/components/icons/skills/PostgresLogo.vue'
import FlutterLogo from '@/components/icons/skills/FlutterLogo.vue'
import DartLogo from '@/components/icons/skills/DartLogo.vue'
import DockerLogo from '@/components/icons/skills/DockerLogo.vue'
import KubernetesLogo from '@/components/icons/skills/KubernetesLogo.vue'
import TerraformLogo from '@/components/icons/skills/TerraformLogo.vue'
import NginxLogo from '@/components/icons/skills/NginxLogo.vue'
import GitLogo from '@/components/icons/skills/GitLogo.vue'
import LinuxLogo from '@/components/icons/skills/LinuxLogo.vue'
import AzureLogo from '@/components/icons/skills/AzureLogo.vue'
import LangChainLogo from '@/components/icons/skills/LangChainLogo.vue'
import LangGraphLogo from '@/components/icons/skills/LangGraphLogo.vue'
import TensorFlowLogo from '@/components/icons/skills/TensorFlowLogo.vue'
import OpenAiLogo from '@/components/icons/skills/OpenAiLogo.vue'
import PandasLogo from '@/components/icons/skills/PandasLogo.vue'
import NumPyLogo from '@/components/icons/skills/NumPyLogo.vue'
import DatabricksLogo from '@/components/icons/skills/DatabricksLogo.vue'
import PowerBiLogo from '@/components/icons/skills/PowerBiLogo.vue'
import MetabaseLogo from '@/components/icons/skills/MetabaseLogo.vue'
import PlotlyLogo from '@/components/icons/skills/PlotlyLogo.vue'
import SeleniumLogo from '@/components/icons/skills/SeleniumLogo.vue'
import {
  SparklesIcon,
  RagIcon,
  AgentIcon,
  ToolIcon,
  ShieldIcon,
  EvalIcon,
  DatabaseIcon,
  ApiIcon,
  SocketIcon,
  PipelineIcon,
  ChartIcon,
  BellIcon,
  MobileUiIcon,
  LayersIcon,
  DeployIcon
} from '@/components/icons/skills/ConceptIcons'

export const skills: ISkill[] = [
  // AI (priority 1)
  { id: 1, name: 'Generative AI', category: 'ai', icon: SparklesIcon },
  { id: 2, name: 'RAG', category: 'ai', icon: RagIcon, relatedTo: ['LangChain', 'LangGraph', 'pgvector', 'Vector Databases', 'Azure OpenAI'] },
  { id: 3, name: 'LangChain', category: 'ai', icon: LangChainLogo },
  { id: 4, name: 'LangGraph', category: 'ai', icon: LangGraphLogo, relatedTo: ['Agents', 'Tool Calling'] },
  { id: 5, name: 'Agents', category: 'ai', icon: AgentIcon, relatedTo: ['Guardrails', 'Tool Calling'] },
  { id: 6, name: 'Tool Calling', category: 'ai', icon: ToolIcon },
  { id: 7, name: 'Prompt Engineering', category: 'ai', icon: OpenAiLogo },
  { id: 8, name: 'Guardrails', category: 'ai', icon: ShieldIcon },
  { id: 9, name: 'Evals', category: 'ai', icon: EvalIcon, relatedTo: ['Ragas', 'LLM as Judge', 'Faithfulness', 'Langfuse'] },
  { id: 10, name: 'LLM as Judge', category: 'ai' },
  { id: 11, name: 'Faithfulness', category: 'ai' },
  { id: 12, name: 'Ragas', category: 'ai' },
  { id: 13, name: 'Langfuse', category: 'ai', icon: EvalIcon },
  { id: 14, name: 'Vector Databases', category: 'ai', icon: DatabaseIcon },
  { id: 15, name: 'pgvector', category: 'ai', icon: PostgresLogo, relatedTo: ['Vector Databases'] },
  { id: 16, name: 'Azure OpenAI', category: 'ai', icon: AzureLogo },
  { id: 19, name: 'TensorFlow', category: 'ai', icon: TensorFlowLogo },

  // Backend (priority 2)
  { id: 20, name: 'Node.js', category: 'backend', icon: NodeLogo },
  { id: 21, name: 'NestJS', category: 'backend', icon: NestjsLogo },
  { id: 22, name: 'Python', category: 'backend', icon: PythonLogo, relatedTo: ['Pandas', 'NumPy', 'Django', 'FastAPI', 'TensorFlow', 'Selenium', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { id: 23, name: 'TypeScript', category: 'backend', icon: TypescriptLogo, relatedTo: ['Node.js', 'NestJS', 'Vue', 'React', 'Angular', 'JavaScript (ES6+)'] },
  { id: 24, name: 'Django', category: 'backend', icon: DjangoLogo },
  { id: 25, name: 'FastAPI', category: 'backend', icon: FastApiLogo },
  { id: 26, name: 'APIs REST', category: 'backend', icon: ApiIcon },
  { id: 27, name: 'GraphQL', category: 'backend', icon: GraphQlLogo },
  { id: 28, name: 'WebSockets', category: 'backend', icon: SocketIcon },
  { id: 29, name: 'MongoDB', category: 'backend', icon: MongoDbLogo },
  { id: 30, name: 'Redis', category: 'backend', icon: RedisLogo },
  { id: 31, name: 'RabbitMQ', category: 'backend', icon: RabbitMqLogo },
  { id: 32, name: 'Modular Architecture', category: 'backend', relatedTo: ['Clean Architecture', 'Design Patterns'] },
  { id: 33, name: 'Clean Architecture', category: 'backend', relatedTo: ['Clean Code', 'MVC', 'Design Patterns'] },
  { id: 34, name: 'Clean Code', category: 'backend' },
  { id: 35, name: 'Design Patterns', category: 'backend' },
  { id: 36, name: 'MVC', category: 'backend' },
  { id: 37, name: 'OOP', category: 'backend' },
  { id: 38, name: 'Security', category: 'backend', icon: ShieldIcon },
  { id: 39, name: 'Java', category: 'backend', icon: JavaLogo },
  { id: 40, name: 'PHP', category: 'backend', icon: PhpLogo },

  // Data
  { id: 41, name: 'Pandas', category: 'data', icon: PandasLogo },
  { id: 42, name: 'NumPy', category: 'data', icon: NumPyLogo },
  { id: 43, name: 'ETL / ELT', category: 'data', icon: PipelineIcon },
  { id: 44, name: 'Databricks', category: 'data', icon: DatabricksLogo },
  { id: 45, name: 'Power BI', category: 'data', icon: PowerBiLogo, relatedTo: ['Metabase', 'SQL'] },
  { id: 46, name: 'Metabase', category: 'data', icon: MetabaseLogo, relatedTo: ['SQL'] },
  { id: 47, name: 'SQL', category: 'data', icon: DatabaseIcon },
  { id: 48, name: 'Plotly', category: 'data', icon: PlotlyLogo },
  { id: 49, name: 'Seaborn', category: 'data', icon: ChartIcon },
  { id: 50, name: 'Matplotlib', category: 'data', icon: ChartIcon },
  { id: 51, name: 'Selenium', category: 'data', icon: SeleniumLogo },

  // DevOps
  { id: 53, name: 'Docker', category: 'devops', icon: DockerLogo, relatedTo: ['Kubernetes', 'NGINX'] },
  { id: 54, name: 'Kubernetes', category: 'devops', icon: KubernetesLogo, relatedTo: ['Terraform', 'Azure DevOps'] },
  { id: 55, name: 'Git / CI-CD', category: 'devops', icon: GitLogo, relatedTo: ['Automated Deployment'] },
  { id: 56, name: 'Azure DevOps', category: 'devops', icon: AzureLogo, relatedTo: ['Azure OpenAI', 'Git / CI-CD'] },
  { id: 57, name: 'Terraform', category: 'devops', icon: TerraformLogo },
  { id: 58, name: 'NGINX', category: 'devops', icon: NginxLogo, relatedTo: ['Linux / Bash'] },
  { id: 59, name: 'Automated Deployment', category: 'devops', icon: DeployIcon },
  { id: 60, name: 'Linux / Bash', category: 'devops', icon: LinuxLogo },

  // Mobile
  { id: 61, name: 'Flutter', category: 'mobile', icon: FlutterLogo, relatedTo: ['Dart', 'Push Notifications', 'Mobile UI/UX'] },
  { id: 62, name: 'Dart', category: 'mobile', icon: DartLogo },
  { id: 63, name: 'Push Notifications', category: 'mobile', icon: BellIcon },
  { id: 64, name: 'Mobile UI/UX', category: 'mobile', icon: MobileUiIcon, relatedTo: ['Design Systems', 'Push Notifications'] },

  // Frontend
  { id: 65, name: 'React', category: 'frontend', icon: ReactLogo, relatedTo: ['State Management', 'Tailwind CSS'] },
  { id: 66, name: 'Vue', category: 'frontend', icon: VueLogo, relatedTo: ['State Management', 'Tailwind CSS'] },
  { id: 67, name: 'Angular', category: 'frontend', icon: AngularLogo, relatedTo: ['State Management', 'Tailwind CSS'] },
  { id: 68, name: 'JavaScript (ES6+)', category: 'frontend', icon: JavascriptLogo },
  { id: 69, name: 'Tailwind CSS', category: 'frontend', icon: TailwindLogo },
  { id: 70, name: 'Design Systems', category: 'frontend', icon: LayersIcon },
  { id: 71, name: 'State Management', category: 'frontend', icon: LayersIcon }
]

const CATEGORY_ORDER: ISkill['category'][] = ['ai', 'backend', 'data', 'devops', 'mobile', 'frontend']

function buildByCategory(): Record<ISkill['category'], ISkill[]> {
  const out = { ai: [], backend: [], data: [], devops: [], mobile: [], frontend: [] } as Record<ISkill['category'], ISkill[]>
  for (const s of skills) out[s.category].push(s)
  return out
}

export const skillCatalog = {
  all: skills,
  byCategory: buildByCategory(),
  categories: CATEGORY_ORDER
}

// Presentation only. The CV and the expanded catalog keep the categories above.
export const featuredSkillGroups = [
  { key: 'ai', ids: [2, 3, 4, 16] },
  { key: 'backend', ids: [22, 25, 21, 23] },
  { key: 'interfaces', ids: [65, 61, 66] },
  { key: 'infrastructure', ids: [54, 47, 53] }
]

const technologyNames: Record<string, string[]> = {
  'JavaScript (ES6+)': ['JavaScript'],
  WebSockets: ['WebSocket'],
  'Power BI': ['Power BI Embedded', 'Power BI MCP'],
  SQL: ['PostgreSQL'],
  'Vector Databases': ['pgvector']
}

// Additional relationships documented in the project descriptions and solutions.
// An AI provider, vector store or framework alone doesn't establish a specific use.
const confirmedSkills: Record<string, string[]> = {
  fictor360_ai: ['Generative AI', 'Agents', 'LangGraph', 'Prompt Engineering'],
  hr_platform: ['RAG', 'Security'],
  arcade_ai: ['Generative AI', 'Agents'],
  agente_financeiro: ['Generative AI', 'Agents', 'Tool Calling', 'Security'],
  super_app: ['Power BI', 'Azure DevOps', 'Push Notifications', 'Security'],
  yt_signals: ['Generative AI'],
  ask_about_me: ['Generative AI', 'RAG', 'Evals'],
  theo_glpi: ['Generative AI', 'Agents'],
  candidate_portal: ['Security'],
  fictor360_pbi: ['Security'],
  data_pipeline: ['ETL / ELT']
}

export function projectsForSkill(name: string, projects: IProject[]) {
  const names = [name, ...(technologyNames[name] ?? [])].map(label => label.toLowerCase())
  return projects.filter(project =>
    project.technologies.some(tech => names.includes(tech.trim().toLowerCase())) ||
    confirmedSkills[project.slug]?.includes(name)
  )
}
