# Portfólio v2 · Plano de desenvolvimento

Proposta de 15/12/2026 para a equipe de João Vinicius Rodrigues. Base da avaliação visual em `main`, commit `486decc`. As tarefas abaixo estão abertas. As metas de layout são propostas para validação.

**Objetivo.** Quem chega ao site deve entender o que João desenvolve, ver um produto em funcionamento ou em uma captura real, identificar sua contribuição e encontrar o currículo ou contato. A leitura rápida deve funcionar mesmo para quem nunca abrir a busca, os filtros ou a demonstração de IA.

**Primeira entrega demonstrável.** Em 390 × 844 e 1440 × 900, percorrer apresentação → Fictor360 AI → resultado → fechar → experiência na Fictor → contato. Testar também a busca de um projeto fora dos destaques. Esse percurso valida a direção visual e a navegação antes de repetir o padrão nos outros projetos.

## 1. Distribuição do trabalho

Cada linha pode virar uma tarefa no quadro da equipe. A coluna de dependências indica o que precisa estar integrado para concluir a tarefa. É possível começar o desenho, a redação e os testes desde já.

| ID e entrega | Responsável sugerido | Depende de | Prioridade |
| --- | --- | --- | --- |
| [V2-01 · Base visual e contratos](#v2-01) | Integração e design | — | P0 |
| [V2-02 · Navegação, ordem e migração de Agora](#v2-02) | Integração | 01 | P0 |
| [V2-03 · Apresentação e retrato](#v2-03) | Interface A | 01 | P0 |
| [V2-04 · Destaques, capas e catálogo](#v2-04) | Interface B e design | 01 | P0 |
| [V2-05 · Detalhes de projeto](#v2-05) | Interface C | 01, contrato de 04 | P0 |
| [V2-06 · Experiência profissional](#v2-06) | Trajetória | 01, evento de 02 | P0 |
| [V2-07 · Pergunte sobre mim](#v2-07) | Interação | 01 | P1 |
| [V2-08 · Especialidades e projetos relacionados](#v2-08) | Catálogo técnico | 01 | P1 |
| [V2-09 · Formação, contato e currículo](#v2-09) | Trajetória | 01 | P1 |
| [V2-10 · Integração, revisão e publicação](#v2-10) | QA e integração | 02 a 09 para concluir | P0 |

**P0** forma o primeiro percurso completo. **P1** completa a v2 antes da publicação. Uma integração real com o serviço Ask About Me fica para uma entrega posterior.

### Como começar em paralelo

1. **Integração** cria uma branch de trabalho sugerida `portfolio-v2` a partir da base acordada. Cada frente parte dela em uma branch como `v2/04-projetos`, com diretório de trabalho separado se houver várias sessões na mesma máquina. Direcionar os PRs para a branch de trabalho. O [fluxo de deploy](../.github/workflows/deploy.yml) publica pushes na `main`.
2. **Design e conteúdo** preparam o recorte do Fictor360 AI, o texto do topo em dois idiomas e a seleção de resultados comprováveis. **QA** registra a referência nas duas resoluções principais usando o [roteiro de validação](portfolio-v2-qa.md).
3. **Integração** entrega um PR pequeno com variáveis, interfaces e eventos da seção 3. Depois, 02 a 09 podem seguir em paralelo. Para uma equipe de quatro pessoas, agrupar 01/02/10, 03/07, 04/05 e 06/08/09. Distribuir a revisão entre frentes.
4. **Revisão intermediária** após 02–06. Conferir o percurso principal com um projeto privado, um público e um sem imagens. Ajustar proporções e textos antes de finalizar todas as capas.
5. **Revisão final** após 07–09. Executar 10 na versão integrada e registrar as evidências no PR de publicação.

### Donos dos arquivos compartilhados

| Área | Quem integra | Regra para os outros PRs |
| --- | --- | --- |
| `src/views/HomeView.vue`, `TopBar.vue`, `CommandPalette.vue`, roteador e estilos globais | 01/02 | Solicitar mudanças de contrato no PR de integração. Manter estilos específicos na seção. |
| `src/interfaces/` e contratos de eventos | 01 | Introduzir campos opcionais antes de usar os novos dados. |
| `src/data/projects.ts`, capas e ordem de exibição | 04 | 05 e 08 leem os dados. Relacionamentos profissionais pertencem a 06. |
| `src/locales/pt-BR.json` e `en-US.json` | Cada frente nas próprias chaves | 02 cuida de `nav` e `command`, 03 de `hero`, 04 de `projects`, 05 de `projectDetail`, 06 de `experience`, 07 de `ask`, 08 de `skills`, 09 de `education` e `contact`. Evitar reformatar o arquivo inteiro. |
| Testes e documentação | Cada frente cobre seu comportamento. 10 integra a suíte | Separar testes por funcionalidade. Coordenar mudanças em `package.json`, `tests/content.mjs` e no README com 10. |

## 2. Metas e composição

Referência medida no Chromium local, português, zoom de 100%, página recém-aberta e seções recolhidas. As medidas incluem o espaçamento das seções. A altura total inclui o cabeçalho.

| Medida | Atual 1440 × 900 | Meta desktop | Atual 390 × 844 | Meta celular |
| --- | ---: | ---: | ---: | ---: |
| Altura da página | 10.773 px | ≤ 6.500 px | 17.261 px | ≤ 10.400 px |
| Altura de Projetos | 3.771 px | ≤ 1.700 px | 6.661 px | ≤ 2.600 px |
| Início da seção Experiência, desde o topo | 6.070 px | ≤ 2.500 px | 9.764 px | ≤ 3.500 px |
| Altura de Especialidades | 1.182 px | ≤ 700 px | 2.309 px | ≤ 1.100 px |
| Projetos na abertura do catálogo | 12 | 4 | 12 | 4 |
| Competências expostas inicialmente | 68 | 12 a 16 | 68 | 12 a 16 |

A meta de redução é de aproximadamente 40%. Medir novamente após integrar as seções. Se algum limite for ultrapassado, revisar repetição, hierarquia e espaçamento. Preservar a leitura, o acesso ao conteúdo integral e a ampliação de texto. Não impor uma altura fixa à página nem cortar texto para cumprir a meta.

### Estrutura da página

| Ordem e destino | Desktop | Celular |
| --- | --- | --- |
| 1. `#hero` | Texto e ações à esquerda, retrato à direita | Retrato junto ao nome, resumo, ações, redes e metadados |
| 2. `#projects` | Um destaque horizontal e três prévias menores | Quatro projetos empilhados, seguidos do catálogo expansível |
| 3. `#experience` | Datas e empresas em coluna lateral, entregas à direita | Cargo, empresa, período e entrega em sequência |
| 4. `#ask` | Conversa curta e perguntas sugeridas | Resposta próxima à escolha e sugestões abaixo |
| 5. `#skills` | Quatro grupos de especialidades | Grupos compactos com resultados no local da seleção |
| 6. `#education` | Formação e certificações em colunas | Formação primeiro, certificações recolhíveis |
| 7. `#contact` | Convite, e-mail e ações em bloco aberto | Ação de contato destacada e links com quebra natural |

## 3. Especificações por tarefa

<a id="v2-01"></a>
### Task 1 · V2-01 · Base visual e contratos

**Arquivos.** [Variáveis](../src/assets/styles/scss/_variables.scss), [estilos compartilhados](../src/assets/styles/scss/_shared.scss), [movimento das seções](../src/composables/useScrollReveal.ts), [projeto](../src/interfaces/project.ts) e [experiência](../src/interfaces/experience.ts).

- [ ] Preservar Metropolis para títulos, Inter para leitura e JetBrains Mono para datas ou metadados curtos. Usar o azul `#6ea8fe` em links, foco e seleção, dourado `#d9a05b` para um destaque ocasional e verde `#5cc98f` para disponibilidade. Manter o fundo `#0b0d12`, texto `#edf0f5` e cor secundária `#9aa3b2`. Reservar o cinza mais escuro para decoração quando faltar contraste.
- [ ] Adotar como ponto de partida largura externa máxima de 1.180 px, margens internas de 20/32/48 px e espaçamentos de 8, 12, 16, 24, 32, 48 e 64 px. Em 320 px, permitir 16 px nas laterais. Compartilhar o mesmo eixo de alinhamento entre cabeçalho, títulos e conteúdo.
- [ ] Começar com 36–76 px para o nome, 28–40 px para títulos de seção, 16–18 px para texto corrido e 13–14 px para informação auxiliar. Implementar tamanhos fluidos em unidades relativas. Evitar linhas órfãs no topo, medidas de leitura acima de 70 caracteres e texto essencial em etiquetas minúsculas.
- [ ] Manter cartões para projetos e superfícies interativas. Usar títulos, alinhamento, espaço e divisórias simples em experiência, formação e contato. Remover molduras sobrepostas. Repetir um detalhe autoral discreto do retrato, como o traço orbital azul, na abertura e no encerramento.
- [ ] Planejar interação breve de 150–250 ms e entrada única de até 400 ms. Nenhum efeito pode manter o texto invisível, deslocar conteúdo em leitura ou exigir ponteiro. Respeitar movimento reduzido inclusive nos saltos da busca. Evitar reintroduzir a cena 3D e partículas nesta entrega.
- [ ] Adicionar, se utilizados, `IProject.cover?: string` e `IExperience.projectSlugs?: string[]`. A capa é independente de `images`, que mantém as imagens completas. Novas descrições ficam nas traduções. Respeitar as [convenções de dados](../CONTEXT.md).
- [ ] Manter `HomeView` como dono único do projeto selecionado e de um único `ProjectModal`. Preservar `select(IProject)` em Projetos e `select-project(IProject)` em Especialidades e Busca. Experiência usará `select-project`. Resolver o slug antes de emitir. Um fechamento limpa a seleção.

**Aceite.** As seções existentes continuam funcionando com os campos opcionais ausentes. Os controles têm foco visível, alvo de toque de pelo menos 44 × 44 px nas ações e contraste de texto de pelo menos 4,5:1, ou 3:1 em títulos grandes. O layout se adapta entre 320 e 1440 px e continua utilizável com zoom de 200%.

<a id="v2-02"></a>
### Task 2 · V2-02 · Navegação, ordem e migração de Agora

**Arquivos.** [HomeView](../src/views/HomeView.vue), [TopBar](../src/components/TopBar.vue), [CommandPalette](../src/components/CommandPalette.vue), [roteador](../src/router/index.ts), [NowSection](../src/components/sections/NowSection.vue) e [dados de Agora](../src/data/now.ts).

- [ ] Implementar a ordem da seção 2. Centralizar a lista de destinos compartilhada pelo menu e pela busca. Adicionar `id="education"` em acordo com 09. Usar “Especialidades” em português e manter o identificador `skills`. Recolher o menu antes de os links colidirem com marca, busca ou idioma.
- [ ] Migrar a atuação atual para 03 e 06, o MBA em andamento para 09 e os atalhos de projetos abertos para o catálogo de 04. Conferir Arcade AI, Ask About Me, Theo GLPI e Agente Financeiro pelo slug. Remover a seção autônoma e sua entrada na busca após a migração. Direcionar links antigos `#now` a `#experience`.
- [ ] Rever o retorno incondicional ao topo do roteador ao carregar URLs com fragmento. Tratar acesso direto, recarga, voltar e avançar. Compensar a altura real da barra fixa nas âncoras. Manter o link de pular para o conteúdo, a seção ativa, o menu móvel e a preferência de idioma.
- [ ] Garantir que a busca encontre os 12 projetos mesmo com o catálogo fechado. Ao abrir o detalhe pela busca, fechar a busca primeiro e prever retorno de foco ao acionador ao sair.

**Aceite.** Os sete destinos aparecem na ordem correta, sem seções vazias ou comandos sem destino. Testar navegação por mouse, toque, teclado, atalho da busca e URL direta. O título de destino fica visível abaixo da barra. A troca de idioma preserva o contexto.

<a id="v2-03"></a>
### Task 3 · V2-03 · Apresentação e retrato

**Arquivos.** [HeroSection](../src/components/sections/HeroSection.vue), [perfil](../src/data/profile.ts), [movimento do topo](../src/composables/useHeroMotion.ts) e `hero.*`.

- [ ] Priorizar nome, atuação, resumo e disponibilidade para trabalho remoto. Proposta de chamada para revisão editorial — **Desenvolvedor full stack e engenheiro de IA**. Resumo sugerido — “Crio aplicações web e mobile e agentes de IA que ajudam equipes a consultar dados e automatizar processos.” Adaptar a versão inglesa ao espaço disponível. Levar a lista de ferramentas para 08.
- [ ] Desktop em duas colunas flexíveis, aproximadamente 60/40. Usar o retrato existente sem a moldura de ficha. Integrar a arte ao fundo com luz suave e preservar o rosto. Remover a altura mínima de tela inteira. Manter o nome como único `h1`.
- [ ] Em telas estreitas, colocar retrato de 64–88 px junto ao nome, seguido de disponibilidade, resumo e ações. Usar “Ver projetos” como ação principal e “Currículo” como secundária. Alinhar na mesma linha quando couberem. Abaixo, oferecer “Pergunte sobre mim”, GitHub e LinkedIn como links. Localização e níveis de idioma vêm depois.
- [ ] Em tablet, permitir ações em linha e limitar a largura de leitura. Ajustar a composição quando o conteúdo exigir, inclusive em torno de 768 e 1024 px. Preservar a ordem de foco. Reservar a proporção do retrato durante o carregamento.

**Aceite.** Em 320 × 568 a ação principal inteira fica visível sem rolar. Em 390 × 844 as duas ações e as redes estão acessíveis na primeira tela. Em 1440 × 900 aparece pelo menos o título de Projetos. Conferir em 1366 × 768 que a apresentação continua equilibrada. Nenhuma tecnologia isolada na última linha da descrição.

<a id="v2-04"></a>
### Task 4 · V2-04 · Destaques, capas e catálogo

**Arquivos.** [ProjectsSection](../src/components/sections/ProjectsSection.vue), [dados dos projetos](../src/data/projects.ts), [imagens](../public/projects/) e `projects.*`.

- [ ] Definir uma única lista ordenada de destaques. Derivar dela o principal, os três secundários e o restante do catálogo. Hoje a seleção está repetida em `FEATURED_SLUGS`, `leadProject` e `featuredVisualProjects`.
- [ ] Exibir no primeiro bloco capa, nome, benefício em uma frase, selo textual de público/privado e até três tecnologias. Manter “Ver projeto” e oferecer GitHub somente com `repoUrl`. Tornar capa ou título um acesso evidente ao detalhe, sem links aninhados nem vários focos redundantes.
- [ ] Usar composição horizontal no principal e grade de três colunas nos demais quando houver espaço. Em tablet, ajustar por largura útil, evitando um terceiro item estreito ou isolado. Em celular, usar uma coluna com mídia proporcional e ações visíveis. Alinhar rodapés sem cortar títulos.
- [ ] Preparar capas WebP no mesmo padrão, com proporção de referência 16:9, detalhe relevante legível em 350 px e texto alternativo em ambos os idiomas. Reservar dimensões e adiar imagens fora da tela. Usar somente materiais autorizados e conferir dados pessoais e internos antes de publicar.

| Ordem e slug | O que a capa deve comunicar | Direção de conteúdo |
| --- | --- | --- |
| 1. `fictor360_ai` | Ampliar a interação com o agente em `fictor360ai.webp`. Evitar que a ilustração da reunião domine. | Consultar dados do Power BI em português e receber gráficos sem escrever DAX. |
| 2. `arcade_ai` | Selecionar uma tela real com jogo e decisões do agente simultâneos. | Comparar o modo manual com a execução de um agente em tempo real. |
| 3. `hr_platform` | Examinar as duas imagens. Priorizar o fluxo de recrutamento se estiver disponível. | Acompanhar aprovações, candidatos e análise de currículos. |
| 4. `super_app` | Compor o retrato de tela do InCubo sem cortar a interface do aplicativo. | Reunir reservas, comunicados e indicadores em um só aplicativo. |

Se a captura disponível não mostrar a função descrita, usar um detalhe real com legenda fiel ou solicitar outra captura. Reservar as telas completas para a galeria. A ausência de capa dedicada admite a primeira imagem do projeto e, na ausência de ambas, uma prévia tipográfica.

**Estados do catálogo**

| Estado | Conteúdo e comportamento |
| --- | --- |
| Inicial | Quatro destaques e botão “Ver todos os projetos (12)”. Calcular o total com os dados. |
| Expandido | Substituir a seleção por uma lista compacta dos 12, sem duplicação. Manter o título da seção estável, levar o foco ao início dos filtros e oferecer “Mostrar destaques”. |
| Filtrado | Preservar Todos, IA e Agentes, Full Stack, Mobile e Dados e Código aberto. Usar botões com seleção anunciada, contagem derivada e opção de limpar. Um projeto pode pertencer a vários filtros. |
| Retorno do detalhe | Preservar filtro, posição e foco no projeto de origem. Ao recolher o catálogo, limpar filtros e restituir o foco ao controle equivalente. |

**Aceite.** Com a base atual, os totais por filtro são 12, 8, 7, 4 e 6, respectivamente. Conferir os quatro destaques na ordem da tabela, os oito restantes, o acesso pela busca e a ausência de links privados. Nenhum cartão exige passar o mouse para revelar sua ação principal.

<a id="v2-05"></a>
### Task 5 · V2-05 · Detalhes de projeto

**Arquivo.** [ProjectModal](../src/components/ProjectModal.vue). Reusar `projects.<slug>.*`. Reservar `projectDetail.*` para novos controles.

- [ ] Organizar a leitura em nome e resumo → imagem principal → resultado → problema → solução e decisões técnicas → tecnologias. Oferecer o repositório junto ao título quando disponível. Evitar repetir o resumo no corpo.
- [ ] Quando houver várias imagens, apresentar a primeira com seletor de miniaturas e acesso à ampliação por teclado e toque. Usar a galeria original, sem repetir a capa. Omitir toda a área de mídia se não houver imagens.
- [ ] Dar destaque tipográfico ao resultado e retirar as caixas internas repetidas. Exibir uma evidência quantitativa apenas quando houver origem, período e autorização confirmados. Caso contrário, descrever o que o usuário passou a conseguir fazer.
- [ ] Manter `dialog` modal nativo, título acessível, botão Fechar sempre alcançável, Escape, rolagem interna e restauração do foco. Abrir cada novo projeto no topo e na primeira imagem. Liberar a rolagem do documento ao fechar ou desmontar.

**Aceite.** Fictor360 AI apresenta imagem antes do texto longo. Arcade AI permite alternar as quatro imagens. Ask About Me funciona sem imagem. Abrir e fechar cada caso pelo catálogo e pela busca, mais um caso a partir de experiência e outro de especialidades. Em 320 × 568 e 844 × 390, título e fechamento permanecem acessíveis.

<a id="v2-06"></a>
### Task 6 · V2-06 · Experiência profissional

**Arquivos.** [ExperienceSection](../src/components/sections/ExperienceSection.vue), [experiências](../src/data/experience.ts) e `experience.<slug>.*`.

- [ ] Mostrar os cinco vínculos em ordem cronológica inversa. Destacar cargo, empresa e uma entrega relevante por vínculo. Manter datas legíveis em segundo plano. Diferenciar os dois cargos da Atalaia para evidenciar a progressão. Usar logotipos autorizados quando disponíveis ou a própria identificação textual.
- [ ] Criar `summary` curto em ambos os idiomas. Conservar `description` integral, consumida pelo currículo. “Ver detalhes” expande responsabilidades e tecnologias sem esconder os outros cargos. Preferir listas simples com divisórias.
- [ ] Incorporar o trabalho atual com agentes conversacionais e documentos jurídicos na entrada de autônomo. Vincular Fictor a `hr_platform` e `super_app` por `projectSlugs`. Incluir outras relações apenas quando a origem estiver confirmada. Abrir o mesmo diálogo de projeto usado no catálogo.
- [ ] Antes de transformar a redução de cerca de 40% citada em InCubo em destaque, confirmar como foi medida. Sem comprovação, dar destaque à centralização das operações.

**Aceite.** Na leitura inicial, é possível entender a trajetória e o trabalho atual sem expandir os textos. Abrir uma experiência, inspecionar um projeto e fechar preserva a experiência aberta e o foco no link. O PDF continua contendo os textos completos.

<a id="v2-07"></a>
### Task 7 · V2-07 · Pergunte sobre mim

**Arquivos.** [RagDemoSection](../src/components/sections/RagDemoSection.vue), [perguntas](../src/data/ragDemo.ts), [simulação](../src/composables/useRagDemoSimulation.ts) e [testes de RAG](../tests/rag-demo.mjs).

- [ ] Substituir o painel vazio por uma pergunta e resposta de exemplo já preenchidas, usando `q21` e o retrato de João. Identificar o exemplo e informar de forma visível que as respostas são preparadas e as similaridades, ilustrativas.
- [ ] Oferecer três sugestões relevantes por vez e acesso a todas as 26 perguntas. Organizar resposta e sugestões como conversa curta. Manter só a resposta atual para controlar a altura. Etapas, trechos e similaridade ficam em “Como funciona”.
- [ ] Cobrir exemplo inicial, pergunta em andamento, resposta pronta, pergunta relacionada e troca de idioma. Ao selecionar uma pergunta, manter o início da resposta visível, inclusive após recolher a lista. Anunciar o estado e a resposta concluída sem ler letra por letra.
- [ ] Cancelar execução anterior ao trocar o idioma ou sair da seção por desmontagem. Com movimento reduzido, exibir o resultado imediatamente. Preservar os testes da simulação. Não chamar serviços externos nesta versão.

**Aceite.** É possível escolher uma das últimas perguntas, encadear uma relacionada e trocar o idioma durante a simulação sem misturar respostas. O exemplo não inicia animação automática. A interface explica seus limites sem exigir abertura de detalhes técnicos.

**Evolução posterior.** Avaliar o backend Ask About Me em uma tarefa separada com contrato da API, fontes, indisponibilidade, privacidade, limites de uso e custos. Habilitar entrada livre somente com o serviço operacional. A v2 independe desse serviço.

<a id="v2-08"></a>
### Task 8 · V2-08 · Especialidades e projetos relacionados

**Arquivos.** [SkillsGraphSection](../src/components/sections/SkillsGraphSection.vue), [catálogo técnico](../src/data/skills.ts) e `skills.*`. O componente ativo na página é `SkillsGraphSection`.

- [ ] Criar uma seleção de exibição por IDs sem modificar a lista completa nem as categorias usadas pelo PDF. Proposta inicial de 14 competências na tabela abaixo. Deixar as demais acessíveis em “Todas as tecnologias”.
- [ ] Revisar as associações por correspondência parcial. Separar termos parecidos como Java e JavaScript. Registrar aliases equivalentes e relacionamentos confirmados. Usar um serviço de IA por si só não comprova uso de RAG.
- [ ] Oferecer filtro apenas nas competências com projetos relacionados. Mostrar quantidade e estado selecionado. As demais aparecem como texto sem aparência de botão. Eliminar as duas instruções redundantes do estado inicial.
- [ ] Inserir a região de resultados junto à seleção, imediatamente após a linha ativada ou em um painel adjacente visível. Não enviar o visitante ao início da seção. Ao abrir um projeto e voltar, preservar o grupo, a habilidade e o foco. Oferecer limpeza de seleção.

| Grupo de apresentação | Competências sugeridas |
| --- | --- |
| IA | RAG, LangChain, LangGraph, Azure OpenAI |
| Backend | Python, FastAPI, NestJS, TypeScript |
| Interfaces | React, Flutter, Vue |
| Infraestrutura e dados | AWS, Docker, SQL |

SQL já consta de `skills.ts`. PostgreSQL aparece nos projetos e pode ser avaliado como nova entrada do catálogo e do currículo em outra revisão.

**Aceite.** Há de 12 a 16 especialidades iniciais. O catálogo integral continua acessível. Em 390 × 844, selecionar JavaScript (ES6+) no fim da lista mostra o título dos resultados e o primeiro projeto na tela, sem rolar manualmente. Testar ainda Java, Flutter e uma competência sem vínculo. A contagem inicial de 27 competências com projetos associados entre as 68 cadastradas pode mudar após a correção dos dados.

<a id="v2-09"></a>
### Task 9 · V2-09 · Formação, contato e currículo

**Arquivos.** [EducationSection](../src/components/sections/EducationSection.vue), [ContactSection](../src/components/sections/ContactSection.vue), [formação](../src/data/education.ts) e [gerador do currículo](../src/composables/useCvPdf.ts).

- [ ] Manter três formações e oito certificações disponíveis. Exibir o MBA da USP em primeiro lugar, com “Em andamento” uma única vez. Apresentar a formação em lista e destacar até três certificados, com expansão para os demais. Atribuir a âncora `education`.
- [ ] Substituir o cartão de encerramento por um convite direto, com e-mail como ação principal, botão de copiar e confirmação acessível. Se a cópia falhar, manter o endereço selecionável e o link de e-mail. GitHub, LinkedIn e currículo ficam como alternativas.
- [ ] Manter localização, e-mail e redes vinculados ao perfil central. Preservar a geração de PDF sob demanda e o conteúdo completo nos dois idiomas. Verificar textos compartilhados de `about`, `experience`, `skills` e `education` antes de encurtá-los.

**Aceite.** Em 320 px o e-mail não sai da tela. Copiar e-mail, abrir os destinos sociais e gerar o PDF são ações independentes. Os currículos em português e inglês mantêm todas as experiências, categorias técnicas, formações, certificações e idiomas.

<a id="v2-10"></a>
### Task 10 · V2-10 · Integração, revisão e publicação

- [ ] Aplicar o [roteiro de validação e evidências](portfolio-v2-qa.md) após o primeiro percurso integrado e antes do lançamento. Registrar comportamento real, inclusive as metas de altura excedidas e a justificativa de eventuais exceções.
- [ ] Revisar texto com João. Confirmar posição profissional, disponibilidade, maturidade dos projetos, métricas e autorização das mídias privadas. Verificar os dois idiomas e o currículo.
- [ ] Atualizar o [README](../README.md) com a interface entregue, contagens reais e comandos de validação. Registrar a revisão em [validação mobile](mobile-validation.md). Preservar o [histórico anterior](portfolio-evolution.md), identificando as decisões substituídas.
- [ ] Integrar em PR único de lançamento para `main` após revisão. Registrar o último commit publicado e a referência da versão integrada. Acompanhar o workflow de Pages e verificar a URL publicada, navegação, imagens e PDF. Se houver regressão impeditiva, reverter o PR de lançamento e conferir a republicação.

**Aceite.** As nove tarefas funcionais estão integradas. Testes e build passam. Nenhum destino sem ação, conteúdo inacessível, imagem quebrada, dado confidencial exposto ou bloqueio por teclado permanece aberto. A revisão inclui a comparação visual com a base.

## 4. Limites da entrega

Manter Vue 3, TypeScript, SCSS, vue-i18n, geração local do currículo e publicação estática. A proposta preserva a identidade escura e o retrato atual. A curadoria inicial, os tamanhos e os textos sugeridos são decisões de partida para a equipe validar no primeiro percurso. O lançamento não exige trocar o framework, criar um CMS, alterar repositórios de projetos ou implantar um backend.
