# Portfólio v2 · Roteiro de validação

Usar junto ao [plano de desenvolvimento](portfolio-v2.md). As caixas abaixo representam verificações pendentes. Executar a parte relevante em cada PR e repetir o roteiro completo na versão integrada. Registrar o navegador, o sistema, a revisão testada e as limitações da execução.

## 1. Preparação

Na raiz da cópia de trabalho, usar a versão de Node do [workflow](../.github/workflows/deploy.yml) para reproduzir a integração. Executar `npm ci` na preparação da cópia ou quando o lockfile mudar.

```sh
npm ci
npm test
npm run build
git diff --check
npm run preview -- --host 127.0.0.1
```

Usar a URL impressa pelo Vite. A publicação atual executa o build. A equipe deve conferir `npm test` no PR. A suíte cobre dados, traduções, componentes e comportamento local. Execute também o [teste de navegador](../README.md#navegador-opcional) com a prévia ativa. A [revisão local da v2](mobile-validation.md) registra a cobertura e os limites observados.

## 2. Telas e medições

| Dimensões em pixels CSS | Verificação principal |
| --- | --- |
| 320 × 568 e 360 × 740 | Primeiro botão, nome, menu, e-mail e fechamento de diálogo |
| 390 × 844 | Percurso completo, altura inicial, botões e resultados por toque |
| 768 × 1024 e 844 × 390 | Transição tablet, orientação horizontal, ações e rolagem de diálogo |
| 1024 × 768 e 1100 × 800 | Colisões no cabeçalho, quebra de colunas e títulos longos |
| 1366 × 768 e 1440 × 900 | Equilíbrio da abertura, entrada dos projetos, percurso completo e altura |

- [ ] Medir no Chromium com o site em português, zoom de 100%, no topo, sem fragmento na URL, com filtros, detalhes e expansões fechados. Recarregar em cada tamanho e aguardar o fim das animações. Comparar a mesma condição na base e no PR.
- [ ] Executar o trecho abaixo no console da prévia para obter medidas em pixels. A posição de Experiência é absoluta desde o início do documento. Se uma seção obrigatória estiver ausente, investigar o erro.
- [ ] Repetir o percurso em inglês, com movimento reduzido e com zoom de 200%. Aplicar as metas de altura apenas à condição de referência. Repetir os fluxos principais no Safari e em aparelho de toque se disponíveis. Identificar claramente o que foi apenas emulado.

```js
(async () => {
  await document.fonts.ready
  const root = document.documentElement
  const bounds = id => document.getElementById(id).getBoundingClientRect()
  console.table({
    largura: root.clientWidth,
    altura: root.clientHeight,
    pagina: root.scrollHeight,
    projetos: Math.round(bounds('projects').height),
    inicioExperiencia: Math.round(bounds('experience').top + window.scrollY),
    especialidades: Math.round(bounds('skills').height),
    excessoHorizontal: root.scrollWidth - root.clientWidth
  })
})()
```

| Dimensão | Página | Projetos | Início de Experiência | Especialidades | Excesso horizontal |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 × 900 · referência | 10.773 | 3.771 | 6.070 | 1.182 | 0 |
| 1440 × 900 · meta | ≤ 6.500 | ≤ 1.700 | ≤ 2.500 | ≤ 700 | 0 |
| 390 × 844 · referência | 17.261 | 6.661 | 9.764 | 2.309 | 0 |
| 390 × 844 · meta | ≤ 10.400 | ≤ 2.600 | ≤ 3.500 | ≤ 1.100 | 0 |

## 3. Percursos de aceite

| Tarefa | Ação | Resultado esperado |
| --- | --- | --- |
| 01 e 03 | Abrir a página sem interagir | Nome, atuação e ação principal visíveis. Em 1440 × 900 o título de Projetos aparece. Em 390 × 844 as redes também ficam na abertura. |
| 02 | Usar “Ver projetos”, menu, menu móvel, voltar e avançar. Recarregar `/#education` e `/#now`. | Destino visível e item ativo coerente. A âncora antiga chega a Experiência. Escape fecha o menu e retorna o foco. |
| 02 e 04 | Com catálogo fechado, usar Ctrl ou Cmd + K, procurar Theo GLPI, abrir e fechar | Um diálogo por vez. Projeto encontrado e foco recuperado. Catálogo permanece fechado. |
| 04 | Ver os quatro destaques, expandir, percorrer os cinco filtros e recolher | Totais corretos, sem duplicação. A lista atualiza, o estado é anunciado e a seleção inicial é restaurada. |
| 05 | Abrir Fictor360 AI, Arcade AI e Ask About Me. Alternar mídia, rolar e fechar por botão e Escape | Uma imagem, várias imagens e ausência de imagens funcionam. Posição anterior é preservada. Próximo diálogo começa no topo. |
| 06 | Expandir Fictor, abrir InCubo e voltar | O detalhe do vínculo permanece aberto. Os dois cargos na Atalaia continuam distintos. |
| 07 | Escolher a última pergunta, seguir uma relacionada, alternar o idioma durante a resposta | A resposta permanece localizável, sem idiomas misturados. As sugestões continuam utilizáveis. A simulação está identificada. |
| 08 | No fim da lista integral, selecionar JavaScript (ES6+), abrir um projeto e voltar. Depois limpar | Resultado e primeiro projeto visíveis sem rolar de volta. Java não herda projetos por coincidência de nome. Itens sem vínculo não parecem filtros. |
| 09 | Expandir certificações, copiar e-mail com e sem permissão, acessar links e baixar o currículo pelos dois pontos de entrada | E-mail selecionável, retorno visível da ação e arquivos no idioma escolhido. Comparar o PDF com a base, inclusive quebras de página. |
| 10 | Percorrer toda a página com Tab e Shift+Tab. Usar Enter, Espaço e Escape conforme o controle | Foco sempre perceptível, ordem lógica, nenhum controle inacessível. Tab fica no diálogo aberto e volta à página ao fechar. |

### Cobertura a acrescentar durante o desenvolvimento

- [ ] **04 e 06** — validar quatro slugs distintos e existentes, integridade dos vínculos, grupos de filtros, caminhos das capas e traduções em [content.mjs](../tests/content.mjs) ou testes separados.
- [ ] **07** — cobrir exemplo inicial, resposta relacionada, cancelamento, troca de idioma e movimento reduzido, preservando [rag-demo.mjs](../tests/rag-demo.mjs).
- [ ] **08** — testar aliases, correspondência exata, Java versus JavaScript, seleção vazia e ausência de duplicatas. Validar a posição dos resultados no navegador.
- [ ] **10** — verificar imagens sem distorção nem salto de layout, contraste, textos alternativos, foco e ausência de falhas no console. Confirmar que a abertura não carrega todas as galerias ou gera o PDF antecipadamente.

Se o Bombadil estiver instalado, rodar a especificação [ui.bombadil.ts](../tests/ui.bombadil.ts) em outro terminal com a prévia ativa. Ajustar a porta se preciso. Repetir em 1440 × 900 com outro diretório de saída. Esta exploração cobre estouro horizontal da página e de diálogos, além de controles expansíveis. Os percursos acima continuam necessários.

```sh
bombadil browser test http://127.0.0.1:4173 tests/ui.bombadil.ts --headless --width 390 --height 844 --time-limit 60s --exit-on-violation --output-path "/tmp/portfolio-v2-390-$(date +%s)"
```

## 4. Modelo para o PR

Copiar o bloco e preencher com evidências da revisão. Não anexar material privado sem autorização.

```md
### Entrega V2-__
- Revisão de referência e commit testado
- Mudanças observáveis e dependências
- Capturas antes/depois em 390 × 844 e 1440 × 900
- Percursos executados, navegador, dispositivo e idioma
- Resultados de npm test, npm run build e git diff --check
- Limitações, desvios das metas e motivo

| Tela | Página | Projetos | Início de Experiência | Especialidades | Excesso horizontal |
| --- | --- | --- | --- | --- | --- |
| 390 × 844 | | | | | |
| 1440 × 900 | | | | | |

- [ ] Revisão de outra frente
- [ ] Conteúdo PT e EN revisado
- [ ] Layout, teclado e movimento reduzido verificados
- [ ] Dados pessoais, capturas e métricas conferidos quando aplicável
```
