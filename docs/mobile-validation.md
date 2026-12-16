# Validação mobile

## Revisão local da v2 · 16 de dezembro de 2026

Base visual em `486decc`. Aplicação integrada em `d7c40c7` na branch `portfolio-v2`. Em cópia limpa dessa revisão, passaram `npm ci`, os 11 testes de `npm test`, `vue-tsc -p tsconfig.app.json --noEmit` e `npm run build` com Node 20.20.2 e npm 10.9.11. A revisão seguiu o [roteiro de QA](portfolio-v2-qa.md).

### Comparação visual e medidas

Chromium 145 em macOS 26.6.2, português, zoom de 100%, fontes carregadas, no topo sem âncora e com seções recolhidas. Medidas em pixels CSS. A coluna Experiência indica a distância desde o início do documento.

| Tela e versão | Página | Projetos | Experiência | Especialidades | Excesso horizontal |
| --- | ---: | ---: | ---: | ---: | ---: |
| 390 × 844 · base | 17.261 | 6.661 | 9.764 | 2.309 | 0 |
| 390 × 844 · v2 | 7.267 | 1.922 | 2.504 | 829 | 0 |
| 1440 × 900 · base | 10.773 | 3.771 | 6.070 | 1.182 | 0 |
| 1440 × 900 · v2 | 4.761 | 978 | 1.603 | 495 | 0 |

Todas as medidas ficaram dentro das metas. A altura total caiu 58% no celular e 56% no desktop. Nas capturas da base, a apresentação ocupava toda a primeira tela. Na v2, o título de Projetos e o início da capa do Fictor360 AI aparecem nos dois tamanhos. Em 390 px, o retrato ao lado do nome e o resumo curto deixam espaço para o currículo e as redes sociais.

### Verificações

- **Telas e idiomas.** Playwright com Chromium 145 e WebKit 26.0 em português e inglês, com movimento reduzido. Sem excesso horizontal em 320 × 568, 360 × 740, 390 × 844, 720 × 450, 768 × 1024, 844 × 390, 1024 × 768, 1100 × 800, 1366 × 768 e 1440 × 900. Em Chromium com zoom de 200%, a área útil passou a 720 × 406 e o menu levou ao título de Contato após o fim da rolagem.
- **Navegação.** Nos dois motores, em 390 e 1440 px, o percurso passou pelo resultado do Fictor360 AI, pela experiência na Fictor, por InCubo e pelo contato. O vínculo continuou aberto ao fechar o projeto. No Chromium, voltar, avançar e recarregar `#education` e `#now` funcionaram. Em 1440 × 1400, Formação e Contato mantêm o destaque correspondente ao destino focado mesmo quando a rolagem já chegou ao fim.
- **Catálogo e busca.** Confirmados quatro destaques, cinco filtros, troca de imagem com descrição específica, busca de Theo GLPI com o catálogo recolhido e devolução do foco após Escape. Os 12 diálogos abriram em 320, 390, 844 e 1440 px sem estouro horizontal, com as imagens decodificadas. Nos dois tamanhos de referência, a abertura requisitou as quatro capas e deixou o jsPDF para o clique.
- **Teclado e acessibilidade.** Em 390 e 1440 px, Tab percorreu cabeçalho e sete seções com contorno de foco e sem erros no console. O teste de diálogo verificou Tab, Shift+Tab e Escape. Os controles visíveis na abertura atingiram pelo menos 44 × 44 px em 320, 390, 768 e 1440 px. O axe-core 4.14.1 não apontou violações nas regras WCAG A e AA executadas na página inicial, na busca e no detalhe do Arcade AI em 390 e 1440 px.
- **Perguntas e especialidades.** Testadas a última pergunta, uma relacionada e a troca de idioma durante a resposta, além da versão com movimento reduzido. Na lista completa, JavaScript mostrou Theo GLPI junto à seleção. Abrir e fechar o detalhe preservou o filtro e limpar devolveu o foco. Java permaneceu como texto.
- **Formação, contato e currículo.** Enter e Espaço abriram e recolheram as certificações. A cópia funcionou com permissão e o endereço ficou selecionado quando a permissão foi negada. Os links sociais abriram os endereços esperados com respostas externas simuladas. PDFKit extraiu texto idêntico por idioma dos downloads pelo topo e pelo contato. Em português e inglês, o PDF passou de três para duas páginas. A primeira termina após os três vínculos mais recentes. A segunda inclui os dois anteriores, especialidades, formação com foco do MBA, certificações e idiomas.
- **Exploração complementar.** Bombadil por 60 segundos em 390 × 844 e 1440 × 900. As duas execuções terminaram com código 0 e sem violações reportadas. Houve avisos de tempo excedido em `Runtime.evaluate` ao aguardar a estabilização da página perto do fim.

### Limites e publicação

Telas e toque emulados. Safari e aparelhos físicos não foram testados. Os resultados automatizados cobrem os estados descritos. As revisões abaixo desta seção são históricas.

A publicação continua pendente. João precisa confirmar cargo, disponibilidade, estágio dos projetos, resultados, métricas e autorização das mídias privadas nos dois idiomas. As máscaras em CSS cobrem apenas a exibição. Os WebPs e originais PNG/JPEG em `public/` continuam acessíveis por URL no build e exigem revisão e saneamento antes da publicação.

O último commit publicado não foi verificado. Após a aprovação, registrar essa referência, abrir o PR de lançamento para `main`, acompanhar o workflow de Pages e conferir navegação, imagens e PDFs na URL pública. Se houver regressão impeditiva, reverter o PR e verificar a republicação.

## Revisão com Bombadil — 16 de novembro de 2026

Melhorias: contraste dos textos de apoio, ações antes da decoração no topo, botões com largura total no celular e cards com descrições maiores e selos separados dos títulos. O vetor decorativo fica oculto no mobile.

Na composição mobile final, a foto tem entre 80 e 140 px, cantos arredondados e aparece ao lado do nome. Localização e idiomas ficam abaixo da descrição, antes das ações. A composição foi inspecionada em 320 e 390 px e o desktop em 1440 px; o build passou.

Validação inicial das melhorias no build de produção com Bombadil 0.7.10:

| Viewport | Execução | Estados | Violações |
| --- | --- | --- | --- |
| 320 × 740 | 30 segundos | 179 | 0 |
| 1440 × 1000 | 30 segundos | 74 | 0 |
| 390 × 844 | 45 segundos, incluindo cliques em `summary` | 633 | 0 |

A especificação em `tests/ui.bombadil.ts` mantém as propriedades padrão e verifica estouro horizontal da página e dos modais. A última execução incluiu 252 cliques em controles expansíveis, além de navegação, idiomas, perguntas e projetos. São explorações aleatórias, sem garantia de cobrir todos os caminhos.

Após a composição final com a foto ao lado do nome, uma nova execução de 15 segundos em 320 × 740 percorreu 181 estados sem violações. Trace: `/private/tmp/portfolio-bombadil-name-portrait`.

O topo foi inspecionado visualmente em 320, 390 e 844 px, incluindo movimento reduzido; capturas do Bombadil também foram revisadas para cards, menu e modais. Testes existentes, build e `git diff --check` passaram. O lint não executou: o ESLint 9 instalado não encontrou `eslint.config.*`.

Resultados locais: `/private/tmp/portfolio-bombadil-320-after`, `/private/tmp/portfolio-bombadil-desktop-after` e `/private/tmp/portfolio-bombadil-disclosures-after`. Os comandos para repetir estão no README. Sem validação em aparelho físico ou Safari e sem publicação.

## Revisão anterior

Data: 26 de outubro de 2026.

Validação responsiva feita com o Playwright do Browser, em Chrome, na prévia local. Os tamanhos abaixo são os viewports configurados no navegador.

| Viewport | Conferência |
| --- | --- |
| 320 × 740 | Navegação e contato em português e inglês, seis modais de projeto, imagens, rolagem interna, fechamento e ausência de rolagem horizontal. |
| 360 × 800 | Largura da página, menu mobile, imagens e cena WebGL. |
| 390 × 844 | Largura da página, menu mobile, imagens e cena WebGL. |
| 430 × 932 | Composição do topo, cena 3D, tecnologias e navegação para experiência. |
| 844 × 390 | Orientação horizontal, cabeçalho sem sobreposição, conteúdo sem rolagem horizontal. |

## Correções feitas

- O menu de links em uma única linha cortava o último item em 320 px. Foi substituído, no mobile, por um menu nativo com `details`, mantendo a navegação desktop.
- Os links do menu agora têm pelo menos 44 px de altura. O menu fecha ao escolher uma seção; Escape fecha e devolve o foco ao acionador.
- A altura reservada ao cabeçalho e a posição de chegada das âncoras foram ajustadas para manter os títulos visíveis.
- O e-mail do contato ultrapassava a largura da tela. A fonte agora se adapta ao viewport, com quebra de segurança para telas ainda menores.
- Os botões principais, os de contato, o retorno ao topo pelo nome e o fechamento dos projetos têm altura mínima de 44 px.

## Fluxos conferidos

- Abertura e fechamento do menu e navegação pelas cinco seções.
- Português e inglês no menu e nas áreas revisadas.
- Leitura do Sobre, retrato e informações pessoais em tela estreita.
- Renderização da esfera 3D e pausa dos efeitos quando o topo sai da área visível.
- Abertura e fechamento dos seis projetos sem estouro horizontal.
- Rolagem interna de um projeto, carregamento da imagem e acesso contínuo ao botão de fechar.
- Fechamento por Escape e liberação da rolagem da página após fechar o modal.
- Lista de tecnologias disponível no mobile, onde o grafo é ocultado.
- Links de contato e endereço `mailto:` preservados; nenhuma mensagem foi enviada.

## Limites

- A validação foi feita em viewports de celular no Chrome de desktop. Aparelho físico, Safari/iOS, gestos reais de toque e consumo de GPU/bateria não foram medidos.
- As preferências de movimento reduzido e a rejeição de eventos de toque no controle da esfera são cobertas pelos testes de lógica existentes.
- Não houve publicação do site.
