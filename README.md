# joaovsr.is-a.dev

Portfólio de João Vinicius Rodrigues em português e inglês. A versão 2 está em revisão local na branch `portfolio-v2`.

## Desenvolvimento

Use Node.js 20, como no [workflow do GitHub Pages](.github/workflows/deploy.yml).

```sh
npm ci
npm run dev
```

## Interface

- **Apresentação** reúne atuação, retrato, redes, localização e idiomas. As ações principais levam aos projetos e ao currículo.
- **Projetos** abre com Fictor360 AI, Arcade AI, Gestão de pessoas e InCubo. O catálogo completo tem 12 projetos, seis públicos com GitHub e seis privados. Os filtros mostram Todos (12), IA e Agentes (8), Full Stack (7), Mobile e Dados (4) ou Código aberto (6). Um projeto pode pertencer a mais de um grupo.
- **Experiência** apresenta cinco cargos com detalhes expansíveis e links para os projetos da Fictor. A antiga âncora `#now` leva a `#experience`.
- **Pergunte sobre mim** mostra um exemplo e três sugestões. A simulação local de RAG usa 26 perguntas com respostas preparadas. Trocar o idioma cancela a resposta em andamento e recupera o exemplo traduzido.
- **Especialidades** destaca 14 tecnologias em quatro grupos. A lista completa tem 68 itens, dos quais 30 permitem consultar projetos relacionados.
- **Formação** apresenta três cursos e oito certificações, três delas visíveis de início.
- **Contato** oferece e-mail, cópia do endereço, redes e currículo. O PDF é gerado sob demanda no idioma atual.

Abra a busca pelo cabeçalho ou com Ctrl+K ou Cmd+K. Ela encontra os 12 projetos mesmo com o catálogo recolhido e também oferece navegação e ações rápidas.

## Verificação

```sh
npm test
npm run build
git diff --check
npm run preview -- --host 127.0.0.1
```

`npm test` executa os 11 arquivos `tests/*.mjs`, incluindo traduções, dados, componentes, simulação de RAG e testes de movimento e da cena Three.js anterior. O build verifica o aplicativo com `vue-tsc` e `tsconfig.app.json` e gera `dist/` com Vite.

### Navegador opcional

Com a prévia ativa, use outro terminal e um ambiente virtual Python 3. Ajuste a URL à porta indicada pelo Vite.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser.py http://127.0.0.1:4173/
```

O teste percorre filtros, galeria, busca por Theo GLPI e foco dos diálogos em 390 × 844 e 1440 × 900. Também alterna entre Formação e Contato numa tela alta em que os dois destinos podem ter a mesma posição de rolagem.

Com o CLI do Bombadil instalado, é possível explorar outros estados da interface.

```sh
bombadil browser test http://127.0.0.1:4173 tests/ui.bombadil.ts --headless --width 390 --height 844 --time-limit 60s --exit-on-violation --output-path "/tmp/portfolio-ui-390-$(date +%s)"
```

Para desktop, use `--width 1440 --height 900` e outro diretório de saída. A especificação confere estouro horizontal da página e dos diálogos e inclui cliques nos controles expansíveis. Consulte o [roteiro de QA](docs/portfolio-v2-qa.md) e os [resultados da revisão local](docs/mobile-validation.md).

## Conteúdo e publicação

Os dados ficam em `src/data/` e as traduções em `src/locales/`. Mantenha `image_alt` na ordem de `images`, com uma descrição por captura em cada idioma. Para uma capa com outro recorte, preencha `cover_alt`. Projetos públicos usam `status: 'public'` e `repoUrl`.

**Antes da publicação**, revisar com João o cargo, a disponibilidade, as afirmações sobre entregas, as métricas e as permissões de uso das imagens. O Vite copia todo o conteúdo de `public/`, inclusive WebPs e originais PNG/JPEG. Máscaras visuais deixam os arquivos acessíveis por URL. É preciso verificar e sanear todas as cópias de mídia privada antes de integrar na `main`, que aciona o deploy.

Veja o [plano da v2](docs/portfolio-v2.md) e o [histórico de decisões](docs/portfolio-evolution.md).

## Stack

Vue 3 · TypeScript · Vite · SCSS · vue-router · vue-i18n · jsPDF
