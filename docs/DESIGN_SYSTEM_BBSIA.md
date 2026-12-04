# Design System BBSIA — Especificação Técnica Completa

> **Arquivo Figma fonte:** `Banco Brasileiro de Soluções de IA` ([Abrir no Figma](https://www.figma.com/design/fLGg2OgOJ4YzfcCM1jrL8A/Banco-Brasileiro-de-Solu%C3%A7%C3%B5es-de-IA?node-id=9542-40029))  
> **File Key:** `fLGg2OgOJ4YzfcCM1jrL8A`  
> **Referência documental:** Página `Documentação` (`9542:40029`, revisão `16.11.2026`), capítulos `04 - Design System` (`10058:21903`) e `06 · Componentes BBSIA e GOV.BR` (`10058:24486`), cruzados diretamente com todas as páginas de bibliotecas do arquivo (`Biblioteca GOV.BR`, `Biblioteca BBSIA`, `Banner`, `Sessões`, `Bandeiras`, `Filtro`, `Header`, `Menu`, `Botões`, `Chips`, `Ícones`, `Cards`, `Araras` e `Style guide`).  
> **Público-alvo:** Design (governança Figma), Engenharia Front-end (React + TypeScript + Tailwind CSS) e QA / Acessibilidade.

---

## Sumário

- [0. Escopo, Legenda de Maturidade e Inventário Geral](#0-escopo-legenda-de-maturidade-e-inventário-geral)
- [1. Fundamentos e Governança](#1-fundamentos-e-governança)
  - [1.1 Modelo em 4 Camadas e Fronteiras de Propriedade](#11-modelo-em-4-camadas-e-fronteiras-de-propriedade)
  - [1.2 Os 6 Princípios de Decisão](#12-os-6-princípios-de-decisão)
  - [1.3 Hierarquia de Composição (5 Níveis) e Regras](#13-hierarquia-de-composição-5-níveis-e-regras)
  - [1.4 Ciclo de Evolução (5 Etapas) e Contrato de Documentação](#14-ciclo-de-evolução-5-etapas-e-contrato-de-documentação)
- [2. Design Tokens (Light & Dark)](#2-design-tokens-light--dark)
  - [2.1 Paleta Primitiva de Referência](#21-paleta-primitiva-de-referência)
  - [2.2 Catálogo Completo de Tokens Semânticos (49 Tokens)](#22-catálogo-completo-de-tokens-semânticos-49-tokens)
  - [2.3 Elevação e Sombras](#23-elevação-e-sombras)
  - [2.4 Implementação Pronta: CSS Variables e `tailwind.config.js`](#24-implementação-pronta-css-variables-e-tailwindconfigjs)
- [3. Tipografia](#3-tipografia)
  - [3.1 Família Oficial (`Rawline`) e Escala Responsiva](#31-família-oficial-rawline-e-escala-responsiva)
  - [3.2 Exceções Tipográficas Auditadas](#32-exceções-tipográficas-auditadas)
- [4. Layout, Grid e Responsividade](#4-layout-grid-e-responsividade)
  - [4.1 Modos de Referência (Desktop 1280 px e Mobile 420 px)](#41-modos-de-referência-desktop-1280-px-e-mobile-420-px)
  - [4.2 Tabela Completa de Variáveis Responsivas (17 Itens)](#42-tabela-completa-de-variáveis-responsivas-17-itens)
  - [4.3 Comportamento Responsivo e Matriz de Validação](#43-comportamento-responsivo-e-matriz-de-validação)
- [5. Estados Globais, Scrollbar, Conteúdo e Acessibilidade](#5-estados-globais-scrollbar-conteúdo-e-acessibilidade)
  - [5.1 Estados Interativos Globais](#51-estados-interativos-globais)
  - [5.2 Scrollbar (10 Variáveis / 4 Modos)](#52-scrollbar-10-variáveis--4-modos)
  - [5.3 Variáveis de Conteúdo / Strings (18 Chaves)](#53-variáveis-de-conteúdo--strings-18-chaves)
  - [5.4 Diretrizes de Acessibilidade WCAG 2.2](#54-diretrizes-de-acessibilidade-wcag-22)
- [6. Catálogo Detalhado de Componentes](#6-catálogo-detalhado-de-componentes)
  - [6.1 Primitivas GOV.BR Adaptadas Localmente (11 Famílias)](#61-primitivas-govbr-adaptadas-localmente-11-famílias)
  - [6.2 Navegação, Cabeçalho, Sidebar e Rodapé (8 Famílias)](#62-navegação-cabeçalho-sidebar-e-rodapé-8-famílias)
  - [6.3 Botões e Links de Ação (13 Famílias + Variantes Novas)](#63-botões-e-links-de-ação-13-famílias--variantes-novas)
  - [6.4 Filtros, Dropdowns e Busca (12 Famílias)](#64-filtros-dropdowns-e-busca-12-famílias)
  - [6.5 Chips e Tags (10 Famílias + Paletas Semânticas)](#65-chips-e-tags-10-famílias--paletas-semânticas)
  - [6.6 Cards, Listagens, Tabelas e Indicadores (24 Famílias)](#66-cards-listagens-tabelas-e-indicadores-24-famílias)
  - [6.7 Banners, Seções e Fluxos de Domínio (12 Famílias)](#67-banners-seções-e-fluxos-de-domínio-12-famílias)
  - [6.8 Iconografia, Bandeiras e Ilustrações / Araras (6 Coleções)](#68-iconografia-bandeiras-e-ilustrações--araras-6-coleções)
  - [6.9 Componentes Legados, Depreciados e Estruturas Incompletas](#69-componentes-legados-depreciados-e-estruturas-incompletas)
- [7. Rastreabilidade e Evidências](#7-rastreabilidade-e-evidências)
  - [7.1 Catálogo de Referência GOV.BR V3](#71-catálogo-de-referência-govbr-v3)
  - [7.2 Comportamentos Salvos de Protótipo (8 Registros)](#72-comportamentos-salvos-de-protótipo-8-registros)
- [8. Auditoria de Qualidade, Exceções e Plano de Saneamento](#8-auditoria-de-qualidade-exceções-e-plano-de-saneamento)
  - [8.1 Contraste Medido (Light × Dark) e Falhas WCAG](#81-contraste-medido-light--dark-e-falhas-wcag)
  - [8.2 Exclusões, Duplicações e Inconsistências (10 Casos)](#82-exclusões-duplicações-e-inconsistências-10-casos)
  - [8.3 Frentes de Evolução e Critérios de Conclusão (5 Frentes)](#83-frentes-de-evolução-e-critérios-de-conclusão-5-frentes)

---

## 0. Escopo, Legenda de Maturidade e Inventário Geral

### Legenda de Status Editorial
- **`OBSERVADO`**: biblioteca GOV.BR, variáveis, medidas, cores e componentes recuperados diretamente do arquivo Figma.
- **`PROPOSTA`** / **`ORGANIZADO`**: princípios, papéis, fluxo de contribuição, níveis de composição e orientações responsivas recomendadas para o BBSIA.
- **`A VALIDAR`**: responsáveis, aprovação, publicação, breakpoints exatos no código, paridade Figma × engenharia e validação em execução real (teclado e leitor de tela).

### Critérios de Magnitude (Comparação GOV.BR V3 × BBSIA)
- **Pequena:** alteração localizada (ex.: cor de borda ou fundo de aba).
- **Média:** adaptação de controle, tipografia, dimensões ou estado.
- **Substancial:** composição nova ou mudança importante de estrutura/arquitetura. *(Magnitude não significa gravidade.)*

### Inventário das Áreas do Design System no Figma

| Área / Página | Node ID | Definições | Usos (Light / Dark) | Observações da Inspeção Direta |
| :--- | :--- | :---: | :---: | :--- |
| **Araras** | `8942:37681` | 40 imagens | — | Ilustrações de mascote (`Arara Azul de Lear`, `Mascote 1–4`, cenas por acervo). |
| **Biblioteca BBSIA** | `4257:15651` | 35 | 82 / 76 | `Section-aberta`, `Section - form` (5 etapas), `Sections-subemeter solução`, `Scrollbar`, `Dropdown` legado oculto, pranchas de paleta Light/Dark. |
| **Banner** | `8462:205530` | 6 | 7 / 7 | 4 formatos principais (`Saúde`, `Destaque`, `Compacto`, `Sobre o projeto`) + galeria de imagens temáticas por acervo. |
| **Sessões** | `8462:205531` | 21 | 36 / 34 | `Carrousel-participantes`, `Footer-BBSIA`, seções de Home, Impacto, Capacitações (incl. estado vazio), Erro, Acesso Rápido e Participação. |
| **Filtro** | `8439:192858` | 164 | 82 / 74 | `Dropdown / Field` (`182:1400`, 126 def., 30 entradas mobile com propriedades deslocadas), `Dropdown / Item`, `Menu`, `Search`, `Empty state`, `Filters / Bar`, `Action`, `Icon button`. |
| **Header** | `8439:188835` | 10 | 53 / 49 | `Bar-header` (1280×74), `Tríade - Search + chips + filtros` (1130×133), `Bar-fltros 2/3`, `Bar-Searchbar, sidebar`. |
| **Menu** | `8439:188272` | 178 | 0 / 0* | `Menu Items` modernos (10 combinações/família) + menus legados. *0 usos vinculados diretamente nas telas auditadas por camadas desanexadas ou outras definições.* |
| **Botões** | `8439:129910` | 307 | 161 / 155 | Seções `Buttons` (35 famílias/sets) e `Estados` (legados). Inclui 2 estruturas sem conteúdo (`8439:81308`, `8439:81321`). |
| **Chips** | `8439:138062` | 41 | 496 / 424 | Família de maior reuso no produto. Contém mistura tipográfica (`Rawline`, `Roboto`, `Inter`). |
| **Ícones** | `8439:134820` | 2.643 | 322 / 278 | `Icons (Line)`, `Icons (Fill)`, `Sidebar`, `Bandeiras` (270 + 1.254 independentes) e 161 gráficos multicoloridos. |
| **Cards** | `8439:140309` | 92 | 238 / 215 | Maior concentração de adaptações substanciais vs. GOV.BR. Contém duplicação de `Card-Inteligencia Artificial`. |
| **Biblioteca GOV.BR** | `182:510` | 54 famílias | Base | Cópia local GOV.BR V3 (`Group 1`, `4253:56397`), com 11 famílias adaptadas localmente + 1 definição vazia (`Icon 3385:23796`). |
| **Bandeiras** *(página)* | `8462:211358` | 0 | — | **Página vazia no Figma** (as bandeiras residem na página `Ícones`). |
| **Style guide** *(página)* | `8455:42179` | 0 | — | **Página vazia no Figma** (fundamentos consolidados em `Documentação / 04 - Design System`). |

---

## 1. Fundamentos e Governança

### 1.1 Modelo em 4 Camadas e Fronteiras de Propriedade

O Design System BBSIA conecta uma base pública compartilhada a uma camada semântica e de produto própria (`OBSERVADO` + `PROPOSTA`):

| Camada | Nome | Papel no Sistema |
| :---: | :--- | :--- |
| **01** | **Base Compartilhada (`Biblioteca GOV.BR`)** | Fundamentos e componentes públicos reutilizados como referência, com origem registrada no arquivo. |
| **02** | **Camada Semântica (`Variáveis BBSIA`)** | Papéis de cor e modos Light/Dark que traduzem a base em significados e superfícies da experiência. |
| **03** | **Expressão do Produto (`Componentes BBSIA`)** | Banners, sessões, filtros, menus, botões, chips, ícones e cards que resolvem tarefas próprias do banco. |
| **04** | **Experiência (`Padrões e páginas`)** | Combinações de componentes que estruturam catálogo, busca, detalhes, participação e demais percursos. |

**Fronteiras de Propriedade:**
- **Base GOV.BR (Reutilizar com rastreabilidade):** consultar a orientação pública e manter a origem dos componentes reconhecível. Toda adaptação local deve registrar *o que mudou*, *por que mudou* e *onde é aplicada*.
- **Extensão BBSIA (Evoluir com contexto):** manter tokens semânticos, temas e componentes específicos do banco, indicando acervos, tarefas, estados afetados e compatibilidade entre Figma e código.

### 1.2 Os 6 Princípios de Decisão

1. **Começar pela tarefa pública:** organizar navegação e conteúdo pelo que a pessoa precisa resolver, usando termos compreensíveis mesmo sem familiaridade com IA.
2. **Reutilizar antes de criar:** buscar primeiro solução na biblioteca GOV.BR e no catálogo BBSIA; criar exceção somente com registro da lacuna e do custo de manutenção.
3. **Acessibilidade como padrão:** projetar contraste, foco, teclado, leitura, zoom, conteúdo e estados como requisitos desde o início.
4. **Um sistema, dois temas:** preservar significado, contraste e hierarquia no Light e no Dark via tokens semânticos, nunca cores improvisadas.
5. **Mostrar origem e limites:** distinguir informação declarada, verificada, indisponível ou pendente; manter fonte e contexto próximos ao dado.
6. **Consistência sem rigidez:** manter padrões compartilhados e permitir variações justificadas por tarefa, conteúdo, dispositivo ou acervo — sempre com justificativa, responsável e plano de revisão.

### 1.3 Hierarquia de Composição (5 Níveis) e Regras

| Nível | Categoria | Exemplo no BBSIA | Relação | Registro Obrigatório no Handoff |
| :---: | :--- | :--- | :--- | :--- |
| **01 · Origem** | Primitivo / base | Escala de cor ou componente GOV.BR | Origem ou referência compartilhada | Fonte, licença/referência e limite de alteração. |
| **02 · Significado** | Token semântico | CTA, fundo, texto, borda por tema | Associa valor a um papel e ao modo | Nome, papel, valor Light/Dark e contraste. |
| **03 · Interface** | Componente | Botão, chip, filtro, card ou header | Combina tokens e conteúdo em peça reutilizável | Anatomia, propriedades, variantes, estados e acessibilidade. |
| **04 · Tarefa** | Padrão / template | Busca com filtros; catálogo e detalhe | Combina componentes para uma tarefa recorrente | Objetivo, regra de composição, comportamento e exceções. |
| **05 · Contexto** | Página / fluxo | Soluções, Recursos, Dados ou Modelos | Aplica padrões a conteúdo e contexto concretos | Jornada, destinos, estados e critérios de aceite. |

**Regras de Composição:** (1) *Nomeie pela função* (não por abstração rígida de átomos/moléculas); (2) *Componha por necessidade* (documente limites e alternativas); (3) *Rastreie a mudança* (origem, tokens, telas afetadas, responsável e maturidade).

### 1.4 Ciclo de Evolução (5 Etapas) e Contrato de Documentação

**Ciclo:** `01 · PROPOR` (problema e evidência) → `02 · AVALIAR` (reuso GOV.BR/BBSIA e impacto) → `03 · ESPECIFICAR` (anatomia, tokens, variantes, estados, conteúdo, responsividade) → `04 · VALIDAR` (acessibilidade, fluxo e paridade com engenharia) → `05 · PUBLICAR` (responsável, versão, compatibilidade e revisão).

> **Critério de pronto:** *"Um item só deve ser apresentado como estável quando especificação, comportamento, acessibilidade, documentação e implementação estiverem alinhados."*

**Contrato de Documentação (6 campos obrigatórios por ativo):**
1. **Propósito:** quando usar, para quem e que tarefa apoia.
2. **Configuração:** anatomia, propriedades, variantes e limites.
3. **Comportamento:** ações, foco, hover, selecionado, carregamento, vazio, erro e desabilitado.
4. **Responsividade:** reflow, conteúdo longo, zoom e comportamento em telas estreitas.
5. **Acessibilidade:** contraste, teclado, nome acessível, semântica e anúncio de estados.
6. **Manutenção:** responsável, origem, versão, dependências e histórico de mudança.

---

## 2. Design Tokens (Light & Dark)

### 2.1 Paleta Primitiva de Referência

| Primitiva | HEX | Primitiva | HEX |
| :--- | :---: | :--- | :---: |
| `blue-warm-vivid-50` | `#2670E8` | `green-50` | `#607F35` |
| `blue-warm-vivid-60` | `#155BCB` | `green-60` | `#4C6424` |
| `blue-warm-vivid-70` | `#1351B4` | `gray-cool-10` | `#DFE1E2` |
| `blue-warm-vivid-80` | `#0C326F` | `gray-cool-20` | `#C6CACE` |
| `blue-warm-vivid-90` | `#071D41` | `gray-cool-70` | `#3D4551` |
| `blue-40` | `#4F97D1` | `pure-0` | `#FFFFFF` |
| `blue-60` | `#2C608A` | `pure-100` | `#000000` |
| `yellow-vivid-20` *(variável local)* | `#FFCD07` | `gray-01` *(variável local)* | `#FCFCFC` |

### 2.2 Catálogo Completo de Tokens Semânticos (49 Tokens)

Todos os 49 tokens semânticos recuperados da tabela oficial (`10058:22304`, `OBSERVADO`):

#### Cards (3 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Card/card (pure-0 \| blue-warm-80)` | `#FFFFFF` | `#252F3E` |
| `Card/card 2 (Gray-02 \| blue-warm-70 )` | `#F8F8F8` | `#252F3E` |
| `Card/card azul claro (blue-warm-vivid-05 \| blue-warm-80)` | `#EDF5FF` | `#252F3E` |

#### Texto (11 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor | Observação |
| :--- | :---: | :---: | :--- |
| `Texto/texto azul escuro, branco (blue-warm-vivid-90 \| pure-0)` | `#071D41` | `#FFFFFF` | Texto principal |
| `Texto/texto Azul escuro, branco (blue-warm-vivid-90 \| pure-0)` | `#071D41` | `#FFFFFF` | *Duplicado em capitalização — normalizar* |
| `Texto/texto (blue-warm-vivid-70 \| blue-warm-30)` | `#1351B4` | `#98AFD2` | Títulos / links institucionais |
| `Texto/texto branco (pure-0)` | `#FFFFFF` | `#FFFFFF` | Texto sobre fundos escuros/CTA |
| `Texto/texto azul (blue-warm-vivid-50 \| blue-40)` | `#2670E8` | `#98AFD2` | Ênfase azul |
| `Texto/texto verde (green-60)` | `#4C6424` | `#EAF4DD` | Texto semântico positivo |
| `Texto/texto vermelho (red-vivid-60)` | `#B50909` | `#F3E1E4` | Texto semântico erro/alerta crítico |
| `Texto/texto amarelo (yellow-vivid-50)` | `#947100` | `#FAF3D1` | Texto semântico atenção |
| `Texto/texto tag azul (blue-warm-vivid-60 \| blue-warm-05)` | `#155BCB` | `#D4E5FF` | Rótulo de tag/chip azul |
| `Texto/texto cinza (gray-cool-40 \| gray-40)` | `#8D9297` · 75% | `#98AFD2` · 65% | **Alerta WCAG:** 2,25:1 no Light / 4,11:1 no Dark |
| `Texto/texto cinza escuro (gray-cool-70 \| blue-warm-vivid-40)` | `#3D4551` | `#ADCDFF` | Texto secundário legível |

#### Elementos de Baixo Contraste (2 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Elementos baixo contraste/Elementos baixo contraste 2 (gray cool-20 \| gray-60)` | `#C6CACE` | `#2F4668` · 80% |
| `Elementos baixo contraste/Elemento baixo contraste - sidebar (FFFFFF \| Blue-warm-80)` | `#C6CACE` · 0% | `#2F4668` |

#### Gradientes (3 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Gradiente/Gradiente home 100%` | `#FFFFFF` | `#FFFFFF` |
| `Gradiente/Gradiente home 0%` | `#FFFFFF` · 0% | `#FFFFFF` · 0% |
| `Gradiente/Escurecer mesh gradient home` | `#000000` · 0% | `#000000` · 25% |

#### Chips e Tags (9 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Chip\|Tag/chip\|tag azul escuro (blue-warm-vivid-60)` | `#155BCB` | `#155BCB` |
| `Chip\|Tag/chip\|tag azul bebê (blue-warm-vivid-10 \| blue-vivid-10)` | `#D4E5FF` | `#274863` |
| `Chip\|Tag/chip\|tag azul claro (blue-warm-vivid-05 \| blue-vivid-20)` | `#EDF5FF` | `#2C608A` · 60% |
| `Chip\|Tag/chip\|tag vermelho (red-cool-05)` | `#F3E1E4` | `#E52207` · 40% |
| `Chip\|Tag/chip\|tag amarelo (yellow-vivid-05)` | `#FAF3D1` | `#947100` · 50% |
| `Chip\|Tag/chip\|tag cinza (gray-05)` | `#F0F0F0` | `#345D96` · 20% |
| `Chip\|Tag/chip\|tag verde (green-05)` | `#EAF4DD` | `#607F35` · 50% |
| `Chip\|Tag/Chip\|tag para home` | `#FFFFFF` · 10% | `#FFFFFF` · 10% |
| `Chip\|Tag/Chip\|tag icon banner` | `#FFFFFF` | `#345D96` · 20% |

#### CTAs (5 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `CTA/CTA para botões (blue-warm-vivid-60)` | `#155BCB` | `#155BCB` |
| `CTA/CTA para textos (azul claro) (blue-warm-vivid-60)` | `#155BCB` | `#81AEFC` |
| `CTA/CTA login gov` | `#071D41` | `#2670E8` |
| `CTA/CTA submeter solução` | `#FFFFFF` | `#071D41` |
| `CTA/CTA para textos 2` | `#155BCB` | `#FFFFFF` |

#### Tipografia (3 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Tipografia/tipografia-pure (pure-0 \| blue-warm-90)` | `#FFFFFF` | `#13171F` |
| `Tipografia/tipografia-pure (pure-0 \| pure-0)` | `#FFFFFF` | `#FFFFFF` |
| `Tipografia/tipografia (blue-warm-vivid-70 \| pure-0)` | `#1351B4` | `#FFFFFF` |

#### Ícones (3 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Icon/icon pure (pure-0 \| blue-warm-90)` | `#FFFFFF` | `#FFFFFF` |
| `Icon/icon\|sidebar\|blue-warm-vivid-90` | `#071D41` | `#FFFFFF` |
| `Icon/icon (blue-warm-vivid-70 \| pure-0)` | `#1351B4` | `#FFFFFF` |

#### Fundos e Sombras (2 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Fundo/fundo (pure-0 \| blue-warm-90)` | `#FFFFFF` | `#13171F` |
| `Sombra/sombra (superficie 1)` | `#333333` · 16% | `#DCDCDC` · 5% |

#### Elementos Especiais (6 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Especiais/Header (blue-warm-vivid-50 \| blue-warm-80)` | `#1351B4` | `#0B1A4B` |
| `Especiais/Sidebar (blue-warm-vivid-50 \| blue-warm-90)` | `#F5F6F7` | `#13171F` |
| `Especiais/Footer` | `#071D41` | `#030915` |
| `Especiais/Banner` | `#EDF5FF` | `#13171F` |
| `Especiais/Banner contorno` | `#FFFFFF` · 0% | `#1351B4` |
| `Header` *(fixo)* | `#0B1A4B` | `#0B1A4B` |

#### Estados (2 tokens)
| Token / Papel (Figma) | Light · Valor | Dark · Valor |
| :--- | :---: | :---: |
| `Estados/foco/cor` | `#C2850C` | `#FFBE2E` |
| `Estados/alternancia/primeiro-plano-hover` | `#071D41` | `#FFFFFF` |

### 2.3 Elevação e Sombras

Recuperado via `get_variable_defs` no Figma (`OBSERVADO`):
- **Estilo oficial:** `⛅ Elevação (Utilizar essa)/Camada 1`
  - **Tipo:** `DROP_SHADOW`
  - **Offset:** `x: 0`, `y: 1px`
  - **Blur (radius):** `6px`
  - **Spread:** `0`
  - **Cor Light:** `rgba(51, 51, 51, 0.16)` (`#33333329`)
  - **Cor Dark:** `rgba(220, 220, 220, 0.05)` (`#DCDCDC` a 5%)

### 2.4 Implementação Pronta: CSS Variables e `tailwind.config.js`

Bloco pronto para integrar em `src/index.css` e `tailwind.config.js` do projeto React + Tailwind BBSIA (`PROPOSTA` derivada fielmente dos 49 tokens observados):

```css
/* src/index.css — Tokens Semânticos BBSIA (Light / Dark) */
:root {
  /* Fundos e superfícies */
  --bbsia-bg: #FFFFFF;
  --bbsia-card: #FFFFFF;
  --bbsia-card-subtle: #F8F8F8;
  --bbsia-card-blue: #EDF5FF;

  /* Texto */
  --bbsia-text-primary: #071D41;
  --bbsia-text-brand: #1351B4;
  --bbsia-text-inverse: #FFFFFF;
  --bbsia-text-accent: #2670E8;
  --bbsia-text-secondary: #3D4551;
  --bbsia-text-muted: rgba(141, 146, 151, 0.75); /* Atenção WCAG: 2,25:1 sobre #FFF */
  --bbsia-text-tag-blue: #155BCB;
  --bbsia-text-success: #4C6424;
  --bbsia-text-danger: #B50909;
  --bbsia-text-warning: #947100;

  /* Bordas e baixo contraste */
  --bbsia-border-subtle: #C6CACE;
  --bbsia-border-sidebar: rgba(198, 202, 206, 0);

  /* CTAs */
  --bbsia-cta-bg: #155BCB;
  --bbsia-cta-text: #155BCB;
  --bbsia-cta-text-alt: #155BCB;
  --bbsia-cta-login-gov: #071D41;
  --bbsia-cta-submit: #FFFFFF;

  /* Chips & Tags */
  --bbsia-chip-blue-dark: #155BCB;
  --bbsia-chip-blue-baby: #D4E5FF;
  --bbsia-chip-blue-light: #EDF5FF;
  --bbsia-chip-red: #F3E1E4;
  --bbsia-chip-yellow: #FAF3D1;
  --bbsia-chip-gray: #F0F0F0;
  --bbsia-chip-green: #EAF4DD;
  --bbsia-chip-home: rgba(255, 255, 255, 0.10);
  --bbsia-chip-banner-icon: #FFFFFF;

  /* Ícones */
  --bbsia-icon-pure: #FFFFFF;
  --bbsia-icon-sidebar: #071D41;
  --bbsia-icon-brand: #1351B4;

  /* Especiais */
  --bbsia-header-bg: #1351B4;
  --bbsia-header-fixed-bg: #0B1A4B;
  --bbsia-sidebar-bg: #F5F6F7;
  --bbsia-footer-bg: #071D41;
  --bbsia-banner-bg: #EDF5FF;
  --bbsia-banner-border: rgba(255, 255, 255, 0);
  --bbsia-mesh-darken: rgba(0, 0, 0, 0);

  /* Estados e Elevação */
  --bbsia-focus-ring: #C2850C;
  --bbsia-toggle-hover-fg: #071D41;
  --bbsia-hover-opacity: 0.16;
  --bbsia-pressed-opacity: 0.45;
  --bbsia-shadow-surface-1: 0 1px 6px 0 rgba(51, 51, 51, 0.16);
}

[data-theme="dark"], .dark {
  /* Fundos e superfícies */
  --bbsia-bg: #13171F;
  --bbsia-card: #252F3E;
  --bbsia-card-subtle: #252F3E;
  --bbsia-card-blue: #252F3E;

  /* Texto */
  --bbsia-text-primary: #FFFFFF;
  --bbsia-text-brand: #98AFD2;
  --bbsia-text-inverse: #FFFFFF;
  --bbsia-text-accent: #98AFD2;
  --bbsia-text-secondary: #ADCDFF;
  --bbsia-text-muted: rgba(152, 175, 210, 0.65); /* Atenção WCAG: 4,11:1 sobre #13171F */
  --bbsia-text-tag-blue: #D4E5FF;
  --bbsia-text-success: #EAF4DD;
  --bbsia-text-danger: #F3E1E4;
  --bbsia-text-warning: #FAF3D1;

  /* Bordas e baixo contraste */
  --bbsia-border-subtle: rgba(47, 70, 104, 0.80);
  --bbsia-border-sidebar: #2F4668;

  /* CTAs */
  --bbsia-cta-bg: #155BCB;
  --bbsia-cta-text: #81AEFC;
  --bbsia-cta-text-alt: #FFFFFF;
  --bbsia-cta-login-gov: #2670E8;
  --bbsia-cta-submit: #071D41;

  /* Chips & Tags */
  --bbsia-chip-blue-dark: #155BCB;
  --bbsia-chip-blue-baby: #274863;
  --bbsia-chip-blue-light: rgba(44, 96, 138, 0.60);
  --bbsia-chip-red: rgba(229, 34, 7, 0.40);
  --bbsia-chip-yellow: rgba(148, 113, 0, 0.50);
  --bbsia-chip-gray: rgba(52, 93, 150, 0.20);
  --bbsia-chip-green: rgba(96, 127, 53, 0.50);
  --bbsia-chip-home: rgba(255, 255, 255, 0.10);
  --bbsia-chip-banner-icon: rgba(52, 93, 150, 0.20);

  /* Ícones */
  --bbsia-icon-pure: #FFFFFF;
  --bbsia-icon-sidebar: #FFFFFF;
  --bbsia-icon-brand: #FFFFFF;

  /* Especiais */
  --bbsia-header-bg: #0B1A4B;
  --bbsia-header-fixed-bg: #0B1A4B;
  --bbsia-sidebar-bg: #13171F;
  --bbsia-footer-bg: #030915;
  --bbsia-banner-bg: #13171F;
  --bbsia-banner-border: #1351B4;
  --bbsia-mesh-darken: rgba(0, 0, 0, 0.25);

  /* Estados e Elevação */
  --bbsia-focus-ring: #FFBE2E;
  --bbsia-toggle-hover-fg: #FFFFFF;
  --bbsia-hover-opacity: 0.30;
  --bbsia-pressed-opacity: 0.65;
  --bbsia-shadow-surface-1: 0 1px 6px 0 rgba(220, 220, 220, 0.05);
}
```

```js
// tailwind.config.js — Extensão semântica compatível com o projeto BBSIA
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ds: {
          bg: 'var(--bbsia-bg)',
          card: {
            DEFAULT: 'var(--bbsia-card)',
            subtle: 'var(--bbsia-card-subtle)',
            blue: 'var(--bbsia-card-blue)',
          },
          text: {
            primary: 'var(--bbsia-text-primary)',
            brand: 'var(--bbsia-text-brand)',
            inverse: 'var(--bbsia-text-inverse)',
            accent: 'var(--bbsia-text-accent)',
            secondary: 'var(--bbsia-text-secondary)',
            muted: 'var(--bbsia-text-muted)',
            'tag-blue': 'var(--bbsia-text-tag-blue)',
            success: 'var(--bbsia-text-success)',
            danger: 'var(--bbsia-text-danger)',
            warning: 'var(--bbsia-text-warning)',
          },
          border: {
            subtle: 'var(--bbsia-border-subtle)',
            sidebar: 'var(--bbsia-border-sidebar)',
            banner: 'var(--bbsia-banner-border)',
          },
          cta: {
            DEFAULT: 'var(--bbsia-cta-bg)',
            text: 'var(--bbsia-cta-text)',
            'text-alt': 'var(--bbsia-cta-text-alt)',
            'login-gov': 'var(--bbsia-cta-login-gov)',
            submit: 'var(--bbsia-cta-submit)',
          },
          chip: {
            'blue-dark': 'var(--bbsia-chip-blue-dark)',
            'blue-baby': 'var(--bbsia-chip-blue-baby)',
            'blue-light': 'var(--bbsia-chip-blue-light)',
            red: 'var(--bbsia-chip-red)',
            yellow: 'var(--bbsia-chip-yellow)',
            gray: 'var(--bbsia-chip-gray)',
            green: 'var(--bbsia-chip-green)',
            home: 'var(--bbsia-chip-home)',
            'banner-icon': 'var(--bbsia-chip-banner-icon)',
          },
          header: 'var(--bbsia-header-bg)',
          sidebar: 'var(--bbsia-sidebar-bg)',
          footer: 'var(--bbsia-footer-bg)',
          banner: 'var(--bbsia-banner-bg)',
          focus: 'var(--bbsia-focus-ring)',
        },
      },
      fontFamily: {
        rawline: ['Rawline', 'Inter', 'sans-serif'],
        sans: ['Rawline', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'ds-surface-1': 'var(--bbsia-shadow-surface-1)',
      },
    },
  },
};
```

---

## 3. Tipografia

### 3.1 Família Oficial (`Rawline`) e Escala Responsiva

- **Família oficial:** `Rawline` (`OBSERVADO`)
- **Pesos utilizados:** `Regular (400)`, `Medium (500)`, `SemiBold (600)`, `Bold (700)`, `ExtraBold (800)`.
- **Estilo de botão observado:** `Rawline SemiBold`, `14 px`, `line-height: 16 px`, `letter-spacing: 1.25 px`.

| Nível | Desktop (1280 px) | Mobile (420 px) | Entrelinha (Desktop / Mobile) |
| :--- | :---: | :---: | :---: |
| **H1** | `40 px` | `36 px` | `55 px` / `50 px` |
| **H2** | `36 px` | `32 px` | `50 px` / `44 px` |
| **H3** | `32 px` | `24 px` | `44 px` / `33 px` |
| **H4** | `24 px` | `20 px` | `33 px` / `28 px` |
| **H5** | `20 px` | `18 px` | `28 px` / `25 px` |
| **H6** | `18 px` | `16 px` | `25 px` / `20 px` |
| **P** | `16 px` | `16 px` | `20 px` / `17 px` |
| **SMALL** | `12 px` | `12 px` | `17 px` / `17 px` |

> **Nota de governança:** A auditoria identificou nomes inconsistentes nos estilos locais do Figma; normalizar somente após verificar uso e mapeamento para código (`A VALIDAR`). Títulos Hero da Home usam escala display adicional (`64 px` Bold).

### 3.2 Exceções Tipográficas Auditadas

| Fonte fora do padrão | Onde aparece | Ação recomendada |
| :--- | :--- | :--- |
| `Roboto Medium 14/20` | Chips temáticos (`4275:69410–69537`) | Migrar para `Rawline` ao consolidar biblioteca de chips. |
| `Inter SemiBold 12/16` | `Chip-link` (`4390:53586`) | Migrar para `Rawline SemiBold 12/16`. |
| `Outfit Regular 16/150%` | `Card-Campo Filtragem Noticias` (`2672:8037`) | Migrar para `Rawline Regular 16`. |
| `Source Sans 3` | `Section-acesso rápido` (`5172:110863`) | Unificar em `Rawline`. |

---

## 4. Layout, Grid e Responsividade

### 4.1 Modos de Referência (Desktop 1280 px e Mobile 420 px)

- **Desktop (`1280 px`):** padding lateral `64 px` → área útil calculada `1152 px` (`1280 - 64 - 64`). *(Observação: algumas composições legadas/Home usam padding `70 px` → área útil `1140 px`, ou largura `1128 px` / `1130 px`.)*
- **Mobile (`420 px`):** padding lateral `24 px` → área útil calculada `372 px` (`420 - 24 - 24`).
- **Importante (`A VALIDAR`):** `1280 px` e `420 px` são referências de composição dos modos Figma — o arquivo não documenta os breakpoints exatos de troca de layout no CSS.

### 4.2 Tabela Completa de Variáveis Responsivas (17 Itens)

| Grupo | Token / Propriedade | Desktop (1280 px) | Mobile (420 px) |
| :--- | :--- | :---: | :---: |
| **Sessões (8)** | `Auto-layout (Sessões)/Largura` | `1280 px` | `420 px` |
| | `Auto-layout (Sessões)/Padding lateral` | `64 px` | `24 px` |
| | `Auto-layout (Sessões)/Espaçamento entre sessões` | `24 px` | `0 px` |
| | `Auto-layout (Sessões)/Padding superior` | `40 px` | `0 px` |
| | `Auto-layout (Sessões)/Padding inferior` | `80 px` | `0 px` |
| | `Auto-layout (Sessões)/Espaçamento entre conteúdo e paginação` | `32 px` | `0 px` |
| | `Auto-layout (Sessões)/Espaçamento entre navbare tags` | `0 px` | `0 px` |
| | `Auto-layout (Sessões)/Espaçamento entre searchbar e tags` | `0 px` | `0 px` |
| **Cards (7)** | `Auto-layout (Cards)/Card orientações/largura` | `162 px` | `246 px` |
| | `Auto-layout (Cards)/Dados e links/Largura` | `267 px` | `164 px` |
| | `Auto-layout (Cards)/Paginação 2/Largura` | `520 px` | `404 px` |
| | `Auto-layout (Cards)/big number 2/largura` | `255 px` | `371 px` |
| | `Auto-layout (Cards)/solução compacto e card de desafio/Largura` | `250 px` | `372 px` |
| | `Auto-layout (Cards)/Valores/Largura` | `356 px` | `372 px` |
| | `Auto-layout (Cards)/Valores/Altura` | `284 px` | `247 px` |
| **Flags (2)** | `Desktop true` | `true` | `false` |
| | `Desktop false` | `false` | `true` |

### 4.3 Comportamento Responsivo e Matriz de Validação

- **Regras propostas (`PROPOSTA`):** (1) *Reflow antes de reduzir* (empilhar sem rolagem horizontal); (2) *Limites claros* (`fixed`/`hug`/`fill`, `min`/`max`, sem corte de texto ou ação); (3) *Preservar hierarquia* (sequência de leitura, prioridade da busca e rótulos consistentes).
- **Checkpoints de validação:**
  - `320 px` *(Reflow WCAG)*: leitura e funcionalidade sem rolagem bidimensional.
  - `420 px` *(Mobile observado)*: padding `24 px`, área útil `372 px`.
  - `768 px` *(Checkpoint intermediário proposto)*: observar transição de colunas e barra de filtros.
  - `1280 px` *(Desktop observado)*: padding `64 px`, composição de cards e limites de linha.

---

## 5. Estados Globais, Scrollbar, Conteúdo e Acessibilidade

### 5.1 Estados Interativos Globais

| Estado | Especificação Light | Especificação Dark | Regra de Comportamento |
| :--- | :---: | :---: | :--- |
| **Foco** | `#C2850C` (`Estados/foco/cor`) | `#FFBE2E` (`Estados/foco/cor`) | Foco visível para teclado; avaliar contraste sobre superfícies e contornos adjacentes. |
| **Hover** | Opacidade `16%` | Opacidade `30%` | Não depender só da cor; preservar rótulo, affordance e estabilidade de layout. |
| **Pressionado** | Opacidade `45%` | Opacidade `65%` | Feedback imediato sem deslocar conteúdo nem perder leitura. |
| **Disabled** | Disponível em botões, filtros e campos (ex.: `45%` em circulares) | Idem | Mostrar indisponibilidade sem apagar o rótulo e indicar como recuperar. |

### 5.2 Scrollbar (10 Variáveis / 4 Modos)

- **Área interativa e thumb mínimo:** `44 px` | **Largura/espessura visual:** `6 px` | **Foco:** `2 px`
- **Cores:** `#526680` (default) / `#BCC5D1` (disabled)
- **Componente Figma:** `Scrollbar` (`7606:196250`, `Biblioteca BBSIA / Filtros`) — 8 combinações de orientação/estado; Vertical `32×264 px`, Horizontal `240×32 px` (botões, trilha e thumb).

| Dimensão | Base | Desktop | Tablet | Mobile |
| :--- | :---: | :---: | :---: | :---: |
| **Thumb vertical** | `88 px` | `132 px` | `196 px` | `196 px` |
| **Thumb horizontal** | `88 px` | `943 px` | `297 px` | `55 px` |
| **Mínimo vertical** | `176 px` | `220 px` | `284 px` | `284 px` |
| **Mínimo horizontal** | `176 px` | `1031 px` | `385 px` | `143 px` |

### 5.3 Variáveis de Conteúdo / Strings (18 Chaves)

- **Coleção Light/Dark (6 chaves):** campos de conteúdo do card de solução (`número`, `título`, `descrição`, `órgão`, `desafio`, `tags`), com valores idênticos nos dois modos.
- **Coleção "Strings da página de erro" (12 chaves):** inclui código `404` e textos de erro, mas mistura também campos de card — **ponto de revisão de organização e responsabilidade**.

### 5.4 Diretrizes de Acessibilidade WCAG 2.2

- **Texto:** mínimo `4,5:1` para texto comum e `3:1` para texto grande; medir sempre o par aplicado em ambos os temas (nunca inferir conformidade pelo nome do token).
- **Controles e gráficos essenciais:** mínimo `3:1` contra o entorno; testar foco, seleção e limites em fundos reais.
- **Opacidades e sombras:** preservar transparências documentadas e validar o resultado composto sobre a superfície real.
- **Checklist obrigatório em ambos os temas (`A VALIDAR` em execução):** contraste de texto/foco/ícones, navegação completa por teclado, nome acessível (`aria-label`) para ícones funcionais isolados, área de toque mínima, zoom/reflow `320 px`, estado nunca comunicado apenas por cor, erros com instrução explícita de correção.

---

## 6. Catálogo Detalhado de Componentes

> Cada ficha segue o contrato de documentação do BBSIA: **classificação**, **localização e Node IDs**, **referência GOV.BR**, **especificações geométricas/tipográficas/cromáticas**, **variantes e estados**, **justificativa de design** e **pontos de atenção / acessibilidade**.

### 6.1 Primitivas GOV.BR Adaptadas Localmente (11 Famílias)

Localizadas em `Biblioteca GOV.BR / Group 1` (`182:510` / `4253:56397`).

| Componente | Node ID Local | Ref. GOV.BR V3 | Magnitude | Especificações e Alterações Medidas | Justificativa / Diagnóstico & Pontos de Atenção |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Input** | `182:1268` (campo `182:1395`) | `input 20:1025` (campo `228:3043`) | Pequena | Somente no estado padrão: borda interna `#888888` 100% → `#C6CACE` **0% (transparente)**, `1px inside`. Estrutura, medidas (`360×94` / campo `360×40`), raio `4 px`, gap `8 px` e fonte preservados. | *Diagnóstico técnico:* retira o contorno do estado padrão. **Atenção WCAG:** avaliar identificação visual e affordance do campo no contexto real de uso. |
| **Pagination** | `182:1956` | `pagination 75:1399` | Média | Padrão `404×40` → `396×32 px`; botão interno `40` → `32 px`; números Regular/SemiBold `16,8` → Medium `16`. Contextual `520×32 px`: auto-layout horizontal, gap `16` → `35 px`; textos `14` → `12 px`; cores preto → `#071D41` (Dark: "Exibir" passa a `#FFFFFF`), azul → `#155BCB`. | Compacta a navegação entre resultados e controla alinhamento por auto-layout. **Atenção:** texto `12 px` exige cuidado de legibilidade e contraste em setas/rótulos. |
| **Tab-item** | `182:2048` | `tab-item 78:852` | Pequena | Padrão e ativo horizontais perdem fundo branco. Ativo `#0C326F` → `#071D41`; padrão `#333333` → `#8D9297` a `75%`. Fonte e tamanho (`119×60`) preservados. | Integra abas diretamente sobre a superfície da página. **Atenção:** transparência de `75%` no padrão não pode comprometer leitura/contraste. |
| **Tab** | `182:2095` | `tab 78:888` | Média | Largura `1000×61` → `1128×61 px`; ícones ocultados; seleção inicial passa da 2ª para a 1ª aba; borda inferior vira traço cinza a `75%`. `Rawline Medium 20,16` preservada. | Composição textual para seções reais de conteúdo sem ícones de exemplo. |
| **Modal** | `182:2193` | `modal 78:1355` | Pequena | Inputs internos herdam bordas transparentes (`#C6CACE 0%`). No `option-control`, radio `163` → `169 px` de largura (`x: 34` → `31`). | Herança direta do `Input` local; mesma atenção de visibilidade de campos dentro do modal. |
| **Breadcrumb** | `182:2246` | `breadcrumb 80:983` | Substancial | Largura `496` → `1120 px` (`hug` → `fixo`), altura `40 px`; links intermediários ocultos; wrappers adicionados; separadores vazios/ausentes; azul `#1351B4` → `#155BCB`; cinzas a `75%`; duas entrelinhas de `auto` para percentual. | Alinha a trilha à largura útil da página. **Inconsistências a corrigir:** separadores ausentes e exemplo de Recursos ainda exibe rótulos de uma Solução. |
| **Wizard** | `182:2599` | `wizard 84:2483` | Média | Horizontal desktop: dois grupos internos deslocados `58,71 px` em sentidos opostos. Constraints `Scale` → `Center` em indicadores/rótulos (desktop e 2 indicadores mobile). Tamanho externo, cores e fontes preservados. | Mantém indicadores e rótulos centrados ao redimensionar em vez de escalá-los horizontalmente. |
| **Table** | `182:2721` | `table 106:767` | Pequena | `1004×376` → `1004×379 px`; rodapé `61` → `64 px`; paginação interna `29` → `32 px` (herdando paginação contextual). Corpo das células inalterado. | Acomoda a nova altura da paginação contextual no rodapé da tabela. |
| **Cookiebar** | `182:3528` | `cookiebar 174:230` | Média | Somente expandido: título `1200` → `593 px` de largura (`x: 0` → `303,5`), `Stretch` → `Center`. Mesma frase e `Rawline Light 41,8`. | Delimita e centraliza o título no painel expandido. |
| **Slider** | `182:3750` | `slider 348:2333` | Pequena | 8 variantes, 12 campos: borda `#888888 100%` → `#C6CACE 0%` (herança de `Input`). Demais medidas/fontes preservadas. | **Atenção:** avaliar identificação visual dos campos numéricos no contexto de uso. |
| **Notification-panel** | `182:3932` | `notification-panel 27:4192` | Substancial | `400×516` → `400×532 px`; abas `400×45` → `400×61 px`; ícones removidos; abas com alturas `60/60/44`; notificações descem `16 px`. **Linha interna `480 px` dentro de área recortada de `400 px`.** | **Bug geométrico confirmado:** excedente de `+80 px` além do recorte (rótulo avança `56 px` fora da viewport). Exige correção antes do handoff. |

---

### 6.2 Navegação, Cabeçalho, Sidebar e Rodapé (8 Famílias)

#### 1. `Bar-header` *(Adaptado · Substancial)*
- **Localização & IDs:** `Header / Bars` (`6266:109424`, 2 versões; estudos adicionais `9316:40264`, `9316:40288`, `9316:40319`) | **Ref. GOV.BR:** `header 118:480` (alturas 145/91/88).
- **Anatomia e Dimensões:** `1280×74 px`, padding `17 px` vertical / `40 px` horizontal, gap `10 px`. Reúne assinatura *"Banco Brasileiro de Soluções em IA"*, links principais (*Início, Soluções, Recursos, Dados, Modelos*), botão de contraste/tema (`Adjust`), CTA *"Submeter solução"* e *"Seja voluntário (a)"*.
- **Cores (Light / Dark):** Fundo `#1351B4` (`Especiais/Header`) / `#0B1A4B` (`Especiais/Header` Dark). Rótulo *"Início"* `#FCFCFC`; assinatura `#FFFFFF` (contraste **7,33:1** Light / **16,56:1** Dark).
- **Tipografia:** `Rawline` `12 px` (Medium, assinatura), `16 px` e `16,8 px`.
- **Justificativa:** Reunir identificação e entradas por assunto em uma barra compacta de `74 px` alinhada à arquitetura do BBSIA.

#### 2. `Busca lateral` (`Bar-Searchbar, sidebar`) *(Adaptado · Média)*
- **Localização & IDs:** `Header / Bars` (`4262:73802`) | **Ref. GOV.BR:** `header / button` (aproximação).
- **Dimensões:** Recolhida `40×40 px`; aberta `264×40 px`; padding `10/12 px`; gap `12 px`.
- **Justificativa:** Concilia entrada compacta na sidebar recolhida com área de digitação adequada quando expandida.

#### 3. `Bar-sidebar` *(Adaptado + Variante Nova · Substancial)*
- **Localização & IDs:** `Protótipo` (interações salvas `5739:165851` / `2397:3975`, alternando `2397:3497` ↔ `2397:3704`) | **Ref. GOV.BR:** `menu 118:100` (painel `360×800` + scrim `500×800`).
- **Dimensões e Cores:** Recolhida `72×1320 px` (trilho de ícones) / aberta `296×1320 px`, **sem scrim**; fundo `#F5F6F7` Light / `#13171F` Dark (`Especiais/Sidebar`); padding `115/16/16/16 px`.
- **Comportamento:** Coordena busca recolhível e navegação expansível integrada ao layout da página.

#### 4. `Menu Items modernos` *(Adaptado · Substancial)*
- **Localização & IDs:** `Menu` (`8439:188272`) — famílias: `Capacitação` (`5646:7725`), `Governança & Conformidade` (`5646:7956`), `Dados & Integrações` (`5646:8207`), `Comunidade & Colaboração` (`5646:7494` + 4 cópias), `Projetos & Cases` (`5646:152906` + 4 cópias), `Início`, `Soluções Reutilizáveis` | **Ref. GOV.BR:** `menu 118:100` / `item 26:633`.
- **Propriedades e Variantes (10 por família):** `State` (`Default`, `Hover`, `Pressed`, `Focus`, `Active`) × `Expansion` (`Closed`, `Open`).
- **Dimensões e Tipografia:** Largura `268–270 px`; fechado `40–41 px`; aberto `129–208 px` (conforme quantidade de subitens); trigger padding `10/12 px`; `Rawline Medium 14 px`, ícones vetoriais próprios.
- **Pontos de atenção:** 5 cópias idênticas de `Comunidade` e 5 de `Projetos` (consolidar; ver Seção 8.2). Em `Projetos`, o estado `Open` muda apenas o chevron sem exibir submenu (`40 px`).

#### 5. `Seis grupos expansíveis` *(Adaptado · Média por grupo)*
- **Localização & IDs:** `Protótipo` (ex.: `Soluções Reutilizáveis`, `5603:105637` ↔ `5603:105638`) | **Ref. GOV.BR:** `menu / item`.
- **Dimensões:** `264×40–41 px` fechados; `264×129–208 px` abertos; `Rawline Medium/Regular 14 px`; gap `8 px`. Click alterna aberto/fechado.

#### 6. `Footer-BBSIA` *(Adaptado · Substancial)*
- **Localização & IDs:** `Sessões / Sections` (`4275:68244`) | **Ref. GOV.BR:** `footer 120:410` (`1280×658,17`, 5 seções diretas).
- **Dimensões e Cores:** `1280×600,17 px` (árvore simplificada de 104 → 67 nós, estrutura única de rodapé). Fundo `#071D41` Light / `#030915` Dark (`Especiais/Footer`).

*(Famílias 7 e 8 — `Menu e seções legadas` e `Início e soluções legados` — estão documentadas na [Seção 6.9](#69-componentes-legados-depreciados-e-estruturas-incompletas).)*

---

### 6.3 Botões e Links de Ação (13 Famílias + Variantes Novas)

Localizados em `Botões / Buttons` (`8439:129910` / `8439:178691`), salvo indicação. **Ref. GOV.BR:** `button 15:17` (`121×39`, circular `40×40`, gap `8`, padding `8/24`, `Rawline SemiBold 16,8`, `#1351B4`).

| Família | Node ID(s) | Classificação | Dimensões, Tipografia e Variantes | Justificativa & Acessibilidade |
| :--- | :--- | :--- | :--- | :--- |
| **Item de navegação** | `22:209` | Adaptado · Média | `119×39 px` (foco externo `127×47 px`); 12 combinações; estado selecionado `#EDF5FF` / `#155BCB`. | Distingue permanência/localização atual na navegação de um botão de ação comum. |
| **Acessos laterais** | `369:3829`, `369:3914`, `369:4001` | Adaptado · Média | `~44×52 px`; 6 estados; vetores próprios de *Ecossistema*, *Soluções* e *Recursos*. | Associa acessos da barra lateral a símbolos das áreas do banco. |
| **Navegação, busca e ícones configuráveis** | `2397:2997`, `3385:23662` | Adaptado · Média | Recolhidos `~40×40 px`; abertos `264×40` / `41,18 px`; padding `10/12 px`; texto `14 px`. | Mesma estrutura acompanha a sidebar recolhida (ícone) e aberta (ícone + rótulo). |
| **CTA contextual** | `4287:90850` | Adaptado + **Variante Nova** · Média | **49 definições** = 7 contextos × 7 estados (inclui **`Focus`**, **`Hover + Focus`**, **`Pressed + Focus`** além dos 6 estados GOV.BR). Exemplos: `108×38`, `111×39`, `135×39`, Home `207×40 px`; raio `20 px` (pill) ou `4 px`; `Rawline 16 px`; CTA `#155BCB` + texto `#FFFFFF`. | Adequação contextual de ênfase e foco explícito de teclado combinado a hover/pressed. |
| **Botão Circular com ícone** | `5272:4433` | Adaptado · Média | Wrapper `48×48 px` contendo controle interno `40×40 px`; anel de foco `3 px`; `Disabled` com opacidade `45%`. | Wrapper reserva área externa para o foco sem deslocar o layout adjacente. **Atenção:** fornecer `aria-label` obrigatório. |
| **Preenchido e Contornos** | `8439:81290`, `8439:81334`, `8439:81359` | Adaptado · Média | `90×36 px` (somente texto) / `118×36 px` (texto + ícone); `Rawline SemiBold 14/16 px`; frame de conteúdo encapsulado. | Separa ênfase primária (preenchido `#155BCB`) e secundária (contorno) em altura `36 px` mais densa que os `39 px` oficiais. |
| **Filtro, rótulo, Sobre e mobile** | `82:364`, `4390:66086`, `5364:35334`, `8704:895` | Adaptado · Média | Acionador filtro `183×31`; rótulo `75,25×23`; Sobre `113×24` → `184×104`; menu mobile hamburger `40×40 px`. | Geometria específica conforme o painel/menu que cada acionador expande. |
| **Ações contextuais de navegação** | `8704:413`, `433`, `483`, `521`, `547`, `619` | Adaptado · Média | *Ver estados/detalhes/soluções*, *Ler mais*, *Sugerir curso*, *Baixar*: `82×24` até `312×39 px`; fontes `12–18 px`; gaps `4–24 px`. | Hierarquiza links compactos vs. CTAs amplos conforme o peso da ação no contexto. |
| **Contribuições, histórico e relacionadas** | `8704:669`, `8704:731`, `8704:787` | Adaptado · Média | Links `312×16 px`; `Rawline Regular 14/16 px` + seta `16×16 px`. | Acessos secundários sem massa visual de botão primário. |
| **Ordenação e Limpar filtros** | `8704:843`, `8704:875` | Adaptado · Média | Ordenação `130,67×37,33 px`; Limpar filtros `93×24 px`; `Rawline Regular/Bold 14 px`. | Separa reordenação de resultados da remoção completa de filtros. |
| **Compartilhar, Curtir e Acompanhar** | `8704:579`, `8704:928`, `8704:977` | Adaptado + **Variante Nova** · Média | `40×40 px` (foco externo `48×48 px`). **Curtir e Acompanhar:** booleano persistente de seleção × estados visuais = **14 combinações por família**. | Mantém estado de seleção persistente (`aria-pressed="true"`) independente do hover/pressed transitório. |
| **Grupo de ações, Grade/Lista e Paginação** | `4385:52827`, `6055:175405`, `4465:22353` | Adaptado · Substancial/Média | Grupo `136×40` (gap `8`); alternância grade/lista `52×24` (gap `4`); paginação `396×32`. | Composição coordenada de controles irmãos em barras de ferramentas. |

*(Estruturas sem conteúdo `8439:81308`, `8439:81321`, `3374:17769` e botões legados `8691:119133–119140` estão na [Seção 6.9](#69-componentes-legados-depreciados-e-estruturas-incompletas).)*

---

### 6.4 Filtros, Dropdowns e Busca (12 Famílias)

#### Componentes Novos (BBSIA)
1. **`Filters / Bar`** (`Filtro`, `7671:209179` · **Substancial**):
   - **Variantes (`Device`):** `Desktop` (`4390:56213`, `1130×44 px`, horizontal), `Tablet` (`7671:209151`, `720×166 px`), `Mobile` (`7671:209165`, `390×348 px`, empilhamento vertical). Gap `16 px`.
   - **Anatomia:** Rótulo + slot `Dropdowns` + `Actions`. Mantém todos os critérios em 3 dispositivos sem ocultar filtros.
2. **`Dropdown / Search`** (`Filtro`, `7030:187275` · **Média**):
   - `360×44 px`; padding `4/4/4/16 px`; gap `8 px`; `Rawline 14 px` + ícone separado. Busca contextual dentro de menus extensos.
3. **`Dropdown / Empty state`** (`Filtro`, `7671:203794` · **Média**):
   - `354×36 px`; `Rawline Regular 14 px`; cinza `#8D9297`. Distingue ausência de opções de um menu não carregado.
4. **`Tríade — Search + chips + filtros`** (`Header / Bars`, `6047:140401` · **Substancial**):
   - `1130×133 px` (em Recursos: `1152×133 px`), vertical, gap `11 px`. Reúne busca textual livre + chips de recorte/ativos + barra de filtros.
5. **`Barras de filtros`** (`Header / Bars`, `Bar-fltros 2` `4390:66099`, `Bar-fltros 3` `5380:106898`, `Dropdown` `7661:107951` · **Substancial**):
   - Larguras `1140 / 1128 / 1130 × 31 px`; gap `8 px`; `Rawline Bold 14 px`.
6. **`Scrollbar`** (`Biblioteca BBSIA / Filtros`, `7606:196250` · **Substancial**):
   - Especificação completa na [Seção 5.2](#52-scrollbar-10-variáveis--4-modos).

#### Componentes Adaptados do GOV.BR
7. **`Dropdown / Field`** (`Filtro`, `182:1400` · **Adaptado + Variante Nova · Substancial** | Ref.: `select 24:393`):
   - **Matriz (126 definições):** `State` (`Default`, `Hover`, `Focus`, `Open`, `Selected`, `Disabled`, `Error`) × `Size` (`Small`, `Medium`, `Large`) × `Selection type` (`Single select`, `Multi select`) × `Device` (`Desktop`, `Tablet`, `Mobile`).
   - **Dimensões:** Largura `360 px`; Desktop fechado `58 / 67 / 75 px`, aberto `418 / 427 / 435 px`, erro `81 / 90 / 98 px`; Tablet aberto `422 / 431 / 439 px`; Mobile fechado `71 / 75 / 79 px`, aberto `435 / 439 / 443 px`, erro `94 / 98 / 102 px`. `Rawline 14 px`; `Helper text` e `Error message` desacoplados.
   - **Bug crítico (`OBSERVADO`):** 30 entradas Mobile possuem propriedades trocadas (`State=Dropdown, Size=Field, Selection type=Hover, Device=Small, Propriedade 5=Single select, Propriedade 6=Mobile`). Normalizar antes de declarar 126 variantes limpas.
8. **`Dropdown / Item`** (`Filtro`, `7030:186990` · **Substancial** | Ref.: `item 26:633` `400×56/57`):
   - **23 combinações:** `Item type` (`Option`, `Group label`, `Divider`, `Empty state`) × `State` (`Default`, `Hover`, `Focus`, `Selected`, `Disabled`) × `Has icon` (`Yes`/`No`) × `Has check` (`Yes`/`No`).
   - **Dimensões:** Opção padrão `360×36 px` (Focus `37–38 px`), padding `8/16 px`, `Rawline 14 px`; `Divider` `360×17 px`; `Empty state` `75×54 px`.
9. **`Dropdown / Menu` e `Multi Select`** (`Filtro`, `7041:11924` e `7030:188408` · **Substancial/Média** | Ref.: `select 24:393`):
   - `Menu`: `354×360 px` com campo de busca e slot de opções; `Multi Select`: `360×67 px` fechado.
10. **`Filters / Action` e `Filters / Icon button`** (`Filtro`, `7671:203760` e `7671:203784` · **Média** | Ref.: `button 15:17`):
    - `Action`: `177×44 px`, `Rawline Bold 14 px`, gap `16 px`, 4 estados (`Default`, `Hover`, `Focus`, `Disabled`).
    - `Icon button`: `21,25×44 px` (Focus `25,25×44 px`). **Atenção WCAG:** largura visual `21,25 px` requer área de alvo/toque mínima expandida (`>= 24×24 px` AA / `44×44 px` recomendado).
11. **`Card-input`** (`Geral / Formulário antigo` · **Média** | Ref.: `input 20:1025`):
    - Compacto `1128×40 px` (raio `4 px`, gap `8 px`); variantes amplas `1140×100` / `1128×88 px` com combinações de busca, seta ou botão.
12. **`Bar-searchbar`** (`Geral / Home` · **Média** | Ref.: `input 20:1025` + `button 15:17`):
    - `1140×40 px` (campo `1000 px` + ação `140 px`, Home hero `545×40` + botão `207×40`); raio `9999 px` (pill) contra `4 px` oficial; placeholder `12 px`; ação `Rawline Bold 16 px`.
    - *(Controles `Tema de curso` `3498:6601` / `4995:95488` e `Idioma` `3498:6664` — fechados `360×64/68`, abertos `360×352–1152` — possuem anatomia de `select`, mesmo quando nomeados `Modal-Tema de curso` `3302:31687`.)*

---

### 6.5 Chips e Tags (10 Famílias + Paletas Semânticas)

Localizados em `Chips` (`8439:138062`) e `Geral`. **Ref. GOV.BR:** `tag 75:1228` (interativa `124×36`, status `69×24`, texto `88×31`).

#### Matriz Oficial de Paletas Semânticas de Chips (Light × Dark)
| Semântica | Light (Fundo / Texto) | Dark (Fundo / Texto) | Uso Principal |
| :--- | :---: | :---: | :--- |
| **Azul** | `#D4E5FF` / `#155BCB` | `#274863` / `#D4E5FF` | Jurisdição Brasil (`Chip-ruling`), prontidão, tags temáticas |
| **Amarelo** | `#FAF3D1` / `#947100` | `#947100` (50%) / `#FAF3D1` | Jurisdição Externo (`Chip-ruling`), prontidão parcial/atenção |
| **Verde** | `#EAF4DD` / `#4C6424` *(5,86:1)* | `#607F35` (50%) / `#EAF4DD` *(6,95:1)* | `Chip-check`, *Open Source*, prontidão alta |
| **Vermelho** | `#F3E1E4` / `#B50909` | `#E52207` (40%) / `#F3E1E4` | Descontinuado, prontidão crítica/bloqueio |
| **Cinza** | `#F0F0F0` / `#3D4551` | `#345D96` (20%) / `#ADCDFF` | Etiquetas neutras |

#### Fichas das Famílias de Chips
- **`Chip-check`** (`109:1888` · Adaptado · Média): `85×26 px`, gap `4 px`, padding `2/12 px`, `Rawline Bold 12 px`, paleta verde.
- **`Chip-tag`** (`850:1013` · Adaptado · Média): Variantes `Variant=IA` (`151×23 px`) e `Variant=language` (`64×23 px`), `Rawline SemiBold 12 px`.
- **`Chip-status`** (`412:535` · Adaptado · Média): Altura `21 px` (contra `24` oficial), `Rawline SemiBold 12 px`, glifo circular `8 px` (contra bullet `24`), padding `0/12/4/12 px`. **8 variantes (`POC`):** `POC5`, `piloto`, `MVP`, `implementação`, `Brasil - soberano`, `otimizadora`, `inovadora`, `descontinuado`.
- **`Chips temáticos`** (`4275:69410–69537` · Adaptado · Média): Altura `32 px`, state-layer, cinza `#8D9297`. 6 assuntos de capacitação. *Exceção tipográfica:* usa `Roboto Medium 14/20` (migrar para `Rawline`).
- **`Chip-link`** (`4390:53586`; estados `8691:119105` · Adaptado · Média): `76×26 px`, gap `6 px`, sem botão de remoção (age como link, não filtro removível). *Exceção tipográfica:* usa `Inter SemiBold 12/16`.
- **`Sugestões, filtro e atalho`** (`4390:56155`, `4390:65966`, `4390:56493`, `4275:64212` · Adaptado · Média): Alturas `24–32 px`; `Rawline 12` (ou `Roboto 14`). Sugestão orienta descoberta, filtro representa critério ativo, atalho inicia navegação.
- **`Grupos Home e Cases`** (`4911:18927` `612×26`, `4390:66016` `502×26`, `8701:142882` `345×24` · Substancial — composição): Linhas horizontais com gap `8 px` agrupando múltiplos chips.
- **`Button` e `Chip-filtro` estruturados** (`8707:1495` `142×36` e `8726:6272` `67×29` · Adaptado · Substancial): **8 estados (`State`):** `Enabled`, `Disabled`, `Hover`, `Focus`, `Pressed`, `Dragged`, `Activated`, `Selected`, com overlays, wrappers, indicador de foco e camadas de acessibilidade.
- **`Chip-ruling`** (`Geral / Recursos`, `6564:78242` Brasil / `6564:78244` Externo · **Variante Nova · Média**): Altura `21 px`, `Rawline SemiBold 12 px`, sem bullet/remoção; paletas azul (Brasil) e amarela (Externo).
- **`Chip-level`** (`Geral / Dados`, `6564:66720`, `66722`, `66727`, `66732` · **Variante Nova · Média**): Altura `21 px`, `Rawline SemiBold 12 px`, sem bullet; 4 níveis de prontidão (verde, amarelo, vermelho, azul).

> **Regra de Acessibilidade (Chips):** Uma etiqueta meramente informativa (`<span>`) e um chip interativo que filtra (`<button aria-pressed="...">`) compartilham vocabulário visual, mas exigem semântica HTML, foco de teclado e indicação de estado selecionado distintos.

---

### 6.6 Cards, Listagens, Tabelas e Indicadores (24 Famílias)

> **Por que grande parte dos cards foi adaptada (`OBSERVADO`):** *"Os modelos GOV.BR (`card 191:6752`, `320×510`, padding `16`, gap `0`, 3 áreas genéricas) não comportavam todas as informações necessárias ou não eram específicos o suficiente para o conteúdo do BBSIA (combinações de descrição, status, avaliação, metadados e ações)."*

#### A. Cards de Catálogo, IA, Capacitação e Modelos (`Cards`, `8439:140309`)
| Família | Node ID(s) | Classificação | Dimensões, Anatomia e Tipografia | Observações & Pontos de Atenção |
| :--- | :--- | :--- | :--- | :--- |
| **Card-Inteligencia Artificial (Card IA)** | `412:596` (cópia `9132:45148`); protótipo `8475:137537` → `8475:137574` | Adaptado + **Variante Nova** · Substancial | `374,47×244 px` (compacto) / `374,47×308 px` (com rodapé adicional de `64 px` + ícone externo `20×20`); título `18 px`; tags, status, avaliação e rodapé. | **Duplicação:** dois conjuntos idênticos em `Cards`. **Acessibilidade:** rodapé de `64 px` revelado apenas no `hover` precisa de fallback acessível por teclado e toque. |
| **Prompts** | Referência histórica do redesenho | **Novo** · Substancial | `368×292` / `368×224 px`; 4 regiões (título, descrição, tags, ações); padding `16/24 px`; gap `10 px`; raio `4 px`; `Rawline 20/12 px`; indicadores de restrição e cópia. | Hierarquia própria para avaliação e cópia de prompts. |
| **Capacitação, Educação e Modelos** | `2672:6893`, `4275:59824`, `4390:62559`, `8912:156159`, `5384:57017` | Adaptado · Substancial | `362×410`; `269,4×287`; `365,37×257`; `365,37×251`; `354×343 px`. Blocos próprios de imagem, tags, status e avaliação. | Evita tratar cursos e modelos como card genérico com texto trocado. |
| **Modelos preditivos** | `8312:215293` (`Padrão` `5384:56987`, `Variante 2` `8312:215294`) | Adaptado · Substancial | `552×163 px`; composição horizontal; padding/gap `16 px`; título `18/28 px`; tags `12 px`. | Privilegia leitura horizontal de título, descrição e tags. |
| **Soluções compactas & Coluna lateral** | `4390:53587`, `5371:99255`, `7152:103341` (`Solução` `4304:60682`, `Recursos` `7152:103805`, `Modelos` `7152:104114`) | Adaptado · Substancial | Compactos: `744×189` e `552×137 px` (Recursos). Coluna lateral: largura `360 px`, alturas `913,7` / `952` / `642,7 px`; padding `16/24 px`, gap `24 px`; perfil, avaliação, download, resumo e informações. | **Alerta WCAG (Card compacto `552×137`):** tom secundário do órgão perde contraste em ambos os temas. |
| **Solução aberta** | `7183:155258` (`Padrão` `7152:102540`, `Horizontal` `7183:155259`), `4390:53775`, `7152:134244` | Adaptado · Substancial | Cabeçalho `744×174` / `1140×131 px`; composição completa `744×1096 px`; conteúdo `744×789` (Recurso/Solução) ou `744×1077 px` (Modelos). | Separa leitura aprofundada do resumo de catálogo. |
| **Valores, Soluções, Desafios e Destaque** | `Geral / Wireframes` | Adaptado · Substancial | `356×284` (Valores), `250×291` / `250×300` (Soluções/Desafios compactos), `1140×159`, `1140×122`, `365×413 px`. Padding `8–24 px`; títulos `18/20/24 px`. | Reorganiza hierarquia conforme o papel institucional ou de catálogo. |

#### B. Cards Editoriais, Institucionais e de Apoio
- **Notícias e Sugestões** (`2655:4966`, `4275:60241`, `4275:60328`, `4304:62689` · Adaptado · Substancial): Notícias `352×395`, `728×137,33`, `576×444 px` (títulos `18`, metadados `12`). Sugestões (`Default`/`Chip`) `264×166 px`, padding/gap `16 px`, chip e conteúdo `10/16 px`.
- **Visão, Contexto, Missão, Home e Explicação** (`4487:71741`, `72135`, `72252`, `5119:88797`, `5137:3974`, `5137:98427` · Adaptado · Substancial): `527×132/108` (ícone + texto), `401×278`, Explore `~216×110`, explicação `270×290 px`; títulos `14–20 px`, corpos `12–16 px`.
- **Aviso, Orientações e Formulários** (`7183:155496`, `7144:87005`, `4293:100227`, `4293:95263`, `4293:91493` · Adaptado · Substancial): Aviso `1140×151` (`Verificação`) / `744×129` (`Limitações e cuidados`); Orientações largura `162 px` (Mobile `246 px`), 5 etapas (`Identificação`, `A solução`, `Uso e soberania`, `Compartilhamento`, `Revisão`), alturas `324–449 px`; Erro `690×369`; Sugestão de curso `1128×317`; Newsletter `1128×156 px`.
- **Cidade, Data e Destaque** (`4275:63194`, `4275:63465`, `4293:93313` · Adaptado · Substancial): `162×146`, `146×149` (não é datepicker), `1128×151 px`.
- **Informações, Avaliações, Resumo e Perfil** (`4390:53585`, `4385:53433`, `4390:53554`, `4385:52802` · Adaptado · Substancial): Largura `312 px`, alturas `65–185 px` (blocos modulares da coluna lateral).
- **Home, Banner, Participantes e Números** (`4275:68928`, `4275:60220`, `4275:67175`, `8391:260667` · Adaptado · Substancial): Larguras `935–1333 px`, títulos/números `32–96 px`.
- **Impacto, Desafio e Solução** (`4275:63970`, `4275:63992`, `4275:63993`, `5112:16157` · Adaptado · Substancial): Coleção `1404×889`, painéis `662×164`, par `1326×166 px`, padding `34/49 px`, gap `10 px`.
- **Coleções de Necessidades, Saúde e Soluções** (`5172:110456`, `103610`, `107753`, `110296`, `106227`, `5371:104186–104187` · Adaptado · Substancial): Largura `~1128 px`, alturas `110–661 px`; coleções compactas `1128×607/618 px`, gap `40 px`.

#### C. Listagens, Tabelas, Dados, Indicadores e Progresso
- **Lista e Itens** (`2699:15195`, `5371:100142`, `5934:131387`, `8892:151234` · Adaptado · Substancial | Ref.: `item 26:633`): `1128–1152 × 56–86 px`. Colunas alinhadas de status, título, idioma, versão, avaliação e ação.
- **Card-dado e Cabeçalhos** (`Geral / Dados` · Adaptado + **Variante Nova** · Média/Substancial | Ref.: `item 26:633`): `1140×103 px`, fontes `16/12 px`, hover `#EDF5FF` + navegação ao detalhe (interações `6564:67137` / `6789:117702`). Cabeçalhos `1152/1140×56` e `1229×116 px`.
- **Tabela e Linhas** (`Geral / Dados` · Adaptado + **Variante Nova** · Substancial | Ref.: `table 106:767`): `1140×496 px`, 7 linhas de `70 px`, gap `1 px`. Linhas de `1140 px` com alturas `54 / 70 / 112 px`; 2 colunas (`259 + 881 px`) ou 4 colunas (`285 px` cada); texto `16 px`.
- **Célula expansível e Overlay/Tooltip** (`Geral / Dados` · Adaptado + **Variante Nova** · Média | Ref.: `table 106:767` / `tooltip 75:673`): Célula `430×70 px` → `430×222 px` (click alterna `7901:130380` ↔ `7901:130382`), gap `20 px`, padding `12/24 px`. Tooltip/Overlay `330×107 px` (branco sem seta, texto `16/14 px`, abre ~30 px à direita no hover — *garantir acesso por teclado/toque*).
- **Disclosure informativo** (`Geral / Dados` · **Novo + Variante Nova** · Média): `312×16 px` fechado → `312×128 px` expandido (`+112 px`). Não é select; exibe explicação complementar na coluna lateral (`6793:118330` ↔ `6793:118329`).
- **Dados e links** (`Geral / Recursos` · **Novo** · Média): `267×72 px` (Mobile `164 px`), padding `12 px`, gap `4 px`; versões texto (`18/12 px` cinza) e link (`16/16 px` azul).
- **Legenda e Apontadores** (`Geral / Dados` · **Novo** · Média/Substancial): Legenda de prontidão `1140×144 px`; Apontadores `1140×201 px`.
- **Metadados, Impacto, Números e Big Number** (`103:311`, `106:383`, `109:1629`, `5137:79684`, `Geral / Home e Desafios` · **Novo/Adaptado** · Substancial/Média): `99×42` até `341×152 px`; `935×105` e `255×100/92 px` (Mobile `371 px`); `Rawline Bold 36 px` (e `12/24/48 px`); verde `#00A91C` e azul `#155BCB`; versões preenchida e sem preenchimento.
- **Estrelas (Rating)** (`8912:156171` · Adaptado · Média): `38×23` / `101,91×20 px`, estrela + nota, gap `4 px`, `Rawline Bold 14 px`, amarelo `#FFCD07`. *`A VALIDAR`: definir significado formal da escala de avaliação.*
- **Tabs de card, Step-by-step e Progresso** (`4420:61247`, `7152:99837`, `5137:91256`, `7183:157555`, `6136:71968`, `7791:142580`, `7791:142940` · Adaptado · Média/Substancial):
  - `menu-tabs` `1128×61 px`, `Filtro-card aberto` `744×31 px`.
  - `Card-step`: `43×43 px` (revisão `28×28 px`), estados `Disable`, `Selected`, `Check`, texto `16/13 px`.
  - `Linha progress`: `197×1 px` (`Selected` / `Disable`).
  - `Session-progress`: Horizontal `1131×67 px` (`Padrão`) / Vertical `43×1155 px` (`Variante 2`).
  - `Step-by-step ilustrado`: `1140×236,09` e orientações `1140×449` (Desktop) / `246×2130 px` (Mobile).
- **Campo filtragem notícias** (`2672:8037` · Adaptado · Substancial): `1108×48 px`, padding `8/8/8/16 px`, 3 variantes (`Default`, `1`, `2`). *Exceção tipográfica:* `Outfit Regular 16/150%`.
- **Loading animation** (`Geral` · Adaptado · Média | Ref.: `loading 75:819`): 3 arcos concêntricos de `269 px` sem número/botão; azuis `#ADCDFF`, `#2670E8`, `#155BCB`. *Sem interação nativa de animação salva no Figma.*

---

### 6.7 Banners, Seções e Fluxos de Domínio (12 Famílias — Novos BBSIA)

Todas classificadas como **Componentes Novos (Substancial)**, sem equivalente direto na biblioteca GOV.BR:

| Família | Localização & Node ID(s) | Dimensões & Especificações | Função no Produto |
| :--- | :--- | :--- | :--- |
| **Banners (`Saúde`, `Destaque`, `Compacto`, `Sobre`)** | `Banner / Banners` (`5328:48324`, `5328:48417`, `5380:116650`, `8391:260624`) | Saúde `1129×380/382`; Destaque `1128×366`; Compacto `1128×197` (Light `#EDF5FF` / Dark `#13171F` com contorno `#1351B4`); Sobre `1129×443 px` (raio `20 px`). Padding `40/60 px`; `Rawline 24/32` (corpo `16/26`); Sobre: títulos `32/36`, corpo `20/24`. | Unidade editorial de abertura e destaque com imagem, mensagem e CTA. Contraste do subtítulo em Compacto: **8,81:1** Light / **11,07:1** Dark. |
| **Carrousel-participantes** | `Sessões / Carrousel` (`3855:6493`) | `1328×294 px`, gap `40 px`, título `32 px`. | Coleção institucional de parceiros/órgãos. *Atenção:* 3 variantes nomeadas `Default` (não representam 3 estados válidos). |
| **Soluções e Notícias** | `Sessões / Sections` (`4275:65545`, `4275:65772`) | `1408×347` e `1408×504 px`, títulos `32 px`. | Coleções editoriais de destaque. |
| **Impacto, Home e Quem somos** | `Sessões / Sections` (`4275:65924`, `4275:68932`, `4275:62926`) | Impacto `1404×1252` (gap `40`); Home `1413×708` (título `64 px`, gap `90`); Quem somos `1408×744 px`. | Narrativa institucional, indicadores e abertura. |
| **Capacitações e Estado vazio** | `Sessões / Sections` (`4293:94654`, `4275:71871`, `4275:74967`, `4995:89345`) | Cursos: largura `1128 px`, alturas `892 / 1353 / 871 px`. Estado vazio (`nenhum curso encontrado`): `1208×800 px` (busca, filtros, mensagem e sugestões de recuperação). | Descoberta de capacitações com fluxo explícito de recuperação para 0 resultados. |
| **Formulário, Erro, Participação e Sugestões** | `Sessões / Sections` (`4293:98013`, `4390:61071`, `5137:77597`, `5364:87547`) | `1128×1355`, `1224×497`, `1408×364`, `1128×246 px`. | Tarefas com próximos passos distintos (preenchimento, recuperação de erro, contribuição). |
| **Acesso rápido e Banco de soluções** | `Sessões / Sections` (`5172:110863`, `5371:104701`, `6047:140402`) | `1128×1230`; `1128×607/618`; `1208×1237 px`. | Exploração combinada (busca, filtros, listagens e paginação). *Exceção:* `Source Sans 3` junto de `Rawline` em Acesso rápido. |
| **Seções Home / Wireframes** | `Geral / Home` | Impacto `1280×946`; par desafio/solução `1140×166`; Sobre `1280×375`; Valores `1280×440`; Soluções em uso `1280×292 px`. | Composição narrativa da página inicial. |
| **Submeter solução** | `Biblioteca BBSIA` (`7791:143002`: `7152:95391`, `7791:143003`) | Desktop `1280×836 px` (padding lateral `70 px`, gap `40 px`); Mobile `420×2703 px`. Títulos `32/36 px`, corpo `20 px`. | Fluxo completo de contribuição recomposto entre Desktop e Mobile. |
| **Section-aberta** | `Biblioteca BBSIA` (`7152:134854`: `Solução`, `Recurso`, `Modelos`, `Variante 4`) | Largura `1128 px`, alturas `956–1663 px`; card aberto + coluna lateral; gap `24 px`. | Página de detalhe separando leitura principal e metadados/ações de apoio. |
| **Orientações e Formulário em etapas** | `Biblioteca BBSIA` (`7183:152277`, `7183:152698`) | Largura `1140 px`; 5 etapas (`identificação` `690`, `A solução` `876`, `Uso e soberania` `1101`, `Compartilhamento` `807`, `Revisão` `2120 px`). | Progresso, orientações e campos por etapa (analogia ao `Wizard 84:2483`). |
| **Pergunta de formulário** | `Geral / Formulário antigo` | `1128×162 px` (pergunta + ajuda + input). | **Inconsistência:** campo filho tem largura `1140 px`, maior que a raiz `1128 px` (+12 px). |

---

### 6.8 Iconografia, Bandeiras e Ilustrações / Araras (6 Coleções)

| Coleção | Localização | Inventário & Escalas | Diretrizes & Acessibilidade |
| :--- | :--- | :--- | :--- |
| **Icons (Line)** | `Ícones` (`8439:134820`) | **136 conjuntos / 823 componentes.** Grade quadrada em 6 escalas: `8`, `12`, `16`, `24`, `32`, `48 px`. | Substitui o glifo Font Awesome não quadrado do GOV.BR (`icon 24:473`). *Atenção:* `arrow-right-up-line` (`4425:73870`) e `corner-up-left-line` (`8439:82131`) têm 6 tamanhos sob a mesma combinação `Default` (sem eixo de tamanho declarado). |
| **Sidebar & Icons (Fill)** | `Ícones` (`8439:134820`) | `Sidebar`: 7 famílias / 42 comp.; `Fill`: 9 conjuntos / 54 comp. (6 tamanhos). | Identificação visual de áreas da navegação e estados preenchidos. |
| **Bandeiras** | `Ícones / Flag` e raiz *(página `Bandeiras 8462:211358` está vazia)* | **45 conjuntos × 6 tamanhos = 270 componentes** + **1.254 bandeiras independentes** multicoloridas. | Identificação territorial/idioma. O inventário não comprova necessidade de todas no produto. |
| **Gráficos multicoloridos** | `Ícones / raiz` | **161 componentes independentes** (`12`, `24`, `32`, `48 px`). | Ilustrações e símbolos expressivos, separados dos ícones funcionais monocromáticos. |
| **Ícones independentes** | `Geral` (`Robot`, `download`, `eye`, `close`) | Vetores `24 / 16 px`; traços `2 px` e `1,333 px`. | Propriedades vetoriais editáveis. |
| **Araras (Mascote)** | `🦜 Araras` (`8942:37681`) + galeria em `Banner` (`9353:49666`) | **40 imagens:** `Arara 1–7`, `Arara Azul de Lear` (`Mascote 1–4`), cenas temáticas por acervo (Soluções, Recursos, Dados, Modelos, Prompts, Capacitação, Desafios, Problemas, Ideias, Números, Notícias, Voluntariado, Ética/LGPD, Assistente Oby). | Ilustrações temáticas de contexto; sempre usar `alt=""` quando decorativas ou descrição concisa quando informativas. |

> **Regra de Acessibilidade (Ícones):** Ícone acompanhado de rótulo textual é decorativo (`aria-hidden="true"`). Ícone isolado como botão (ex.: seta `16×16 px` na busca, botões circulares) **deve** declarar nome acessível (`aria-label`).

---

### 6.9 Componentes Legados, Depreciados e Estruturas Incompletas

> [!CAUTION]
> **Uso restrito — Não utilizar em novas telas.** Mantidos neste catálogo exclusivamente para rastreabilidade de instâncias existentes e planejamento de migração/remoção.

| Item | Localização & Node ID(s) | Status | Diagnóstico |
| :--- | :--- | :--- | :--- |
| **Menu e seções legadas** | `Menu` (`26:484`, `144:542`, `144:649`, `144:700`, `144:761`) | Legado | `204×141 px`; seções `204×31` fechadas / `176–223 px` abertas; substituídos pelos `Menu Items modernos` (`268–270 px`). |
| **Início e Soluções legados** | `Menu` (`3374:18791`, `3374:21921`) | Legado + Duplicado | Largura `268/269 px`; `3374:21921` contém **dois `Variant3` duplicados** (`3374:21890` e `3374:21938`). |
| **Like, Notifications e Share legados** | `Botões / Estados` (`8691:119133`, `8691:119138`, `8691:119140`) | Legado | `40×40 px`; substituídos por `Solução / Curtir` (`8704:928`), `Acompanhar` (`8704:977`) e `Compartilhar` (`8704:579`). |
| **Estruturas de botão sem conteúdo** | `Botões / Buttons` (`8439:81308`, `8439:81321`, `3374:17769`) | Incompleto | `81×36` / `108×36 px` com frame de conteúdo vazio no estado padrão; `3374:17769` marcado como *"conjunto sem instâncias"*. |
| **Selects legados preservados** | `Biblioteca BBSIA / Dropdown / Legacy definitions` (`182:1401`, `182:1409`, `8439:83136`, `83138`, `83140`, `182:1422`) | Legado oculto | Camadas ocultas preservadas por ID; subárvores retornaram vazias; `182:1422` apresenta paleta divergente. |
| **Definição vazia `Icon`** | `Biblioteca GOV.BR / Group 1` (`3385:23796`) | Placeholder vazio | `172×65 px`, zero filhos, sem fills/strokes/efeitos. |
| **Páginas vazias (`Bandeiras` e `Style guide`)** | `8462:211358` e `8455:42179` | Vazio | Sem conteúdo no canvas; redirecionar equipe para `Ícones` e `Documentação / 04 - Design System`. |

---

## 7. Rastreabilidade e Evidências

### 7.1 Catálogo de Referência GOV.BR V3

IDs da cópia de referência GOV.BR V3 (`página assets 0:1`) usados como linha de base na auditoria:

| Família Oficial | ID Referência | Base Medida |
| :--- | :---: | :--- |
| **Button** | `15:17` | Padrão `121×39`; circular `40×40`; gap `8`; padding `8/24`; `Rawline SemiBold 16,8`; `#1351B4`. |
| **Input** | `20:1025` | Padrão `360×94`; campo interno `360×40` (`228:3043`); raio `4`; gap `8`. |
| **Select** | `24:393` | Padrão `360×64`; focado `360×291`; multisseleção `360×345`. |
| **Item** | `26:633` | `400×56/57`; padding `12/16`; gap `8`; `Rawline 14/16`. |
| **Tag** | `75:1228` | Interativa `124×36`; status `69×24`; texto `88×31`. |
| **Card** | `191:6752` | `320×510`; vertical; padding `16`; gap `0`; 3 áreas (cabeçalho, conteúdo, rodapé). |
| **Menu** | `118:100` | `860×800` = painel `360` + scrim `500`. |
| **Header** | `118:480` | Desktop padrão `1280×145`; compacto `1280×91`; busca `1280×88`. |
| **Footer** | `120:410` | Desktop escuro `1280×658,17`; 5 seções diretas. |
| **Pagination** | `75:1399` | Padrão `404×40`; contextual `520×32`. |
| **Tab** | `78:888` | `1000×61`; item horizontal `119×60`; `Rawline Medium 20,16`. |
| **Table** | `106:767` | `1004×376`; título, cabeçalho, 3 linhas e paginação. |

### 7.2 Comportamentos Salvos de Protótipo (8 Registros)

> Comprovam configuração salva no Figma, não execução ou acessibilidade em produção (`A VALIDAR` em playback e código).

| Família | ID da Interação | Comportamento Configurado |
| :--- | :--- | :--- |
| **Card-dado** | `6564:67137` / `6789:117702` | Hover muda para `6564:67122`; click navega para `6625:147395` (instantâneo). |
| **Card IA** | `8472:123959` | Hover muda para `8475:137574` (rodapé `+64 px`, instantâneo; retorno explícito não encontrado). |
| **Tabela — controles** | `6664:46046` / `6664:46047` | Click alterna `6664:45648` ↔ `6664:45646` (instantâneo). |
| **Tabela — conteúdo auxiliar** | `6664:46052` / `6664:46065` | Hover abre overlay `7230:125403` (~30 px à direita). |
| **Célula expansível** | `7901:130387` / `7901:130388` | Click alterna `7901:130380` ↔ `7901:130382` (instantâneo). |
| **Disclosure informativo** | `6793:118332` / `6802:118333` | Click alterna `6793:118330` ↔ `6793:118329` (instantâneo). |
| **Sidebar** | `5739:165851` / `2397:3975` | Click alterna recolhida `2397:3497` ↔ aberta `2397:3704` (instantâneo). |
| **Soluções Reutilizáveis** *(+ 5 grupos)* | `5603:105643` / `5603:136458` | Click alterna fechado `5603:105637` ↔ aberto `5603:105638`. |

---

## 8. Auditoria de Qualidade, Exceções e Plano de Saneamento

### 8.1 Contraste Medido (Light × Dark) e Falhas WCAG

| Instância Auditada | Tipografia | Tema Claro (Par / Contraste) | Tema Escuro (Par / Contraste) | Status WCAG AA (4,5:1) |
| :--- | :--- | :---: | :---: | :---: |
| **Chip · Open Source** (`Modelos`) | `12 px SemiBold` | `#4C6424` / `#EAF4DD` → **5,86:1** | `#EAF4DD` / `#43573A` → **6,95:1** | Aprovado |
| **Header · Assinatura BBSIA** | `12 px Medium` | `#FFFFFF` / `#1351B4` → **7,33:1** | `#FFFFFF` / `#0B1A4B` → **16,56:1** | Aprovado |
| **Banner · Soluções Reutilizáveis** | `11 px SemiBold` | `#3D4551` / `#EDF5FF` → **8,81:1** | `#ADCDFF` / `#13171F` → **11,07:1** | Aprovado |
| **Etapa 1 de 5** (`Submeter solução`) | `12 px SemiBold` | `#8D9297` 75% / `#FFFFFF` → **2,25:1** | `#98AFD2` 65% / `#13171F` → **4,11:1** | **REPROVADO (ambos)** |
| **Filtro · Capacidade Técnica** (`Dados`) | `14 px Bold` | `#8D9297` 75% / `#FFFFFF` → **2,25:1** | `#98AFD2` 65% / `#13171F` → **4,11:1** | **REPROVADO (ambos)** |

> **Recomendação imediata:** Substituir o uso de `Texto/texto cinza` (`#8D9297 75%` / `#98AFD2 65%`) em rótulos informativos por `Texto/texto cinza escuro` (`#3D4551` / `#ADCDFF`) ou elevar a opacidade/luminosidade para garantir ≥ `4,5:1` nos dois temas.

### 8.2 Exclusões, Duplicações e Inconsistências (10 Casos)

1. **Placeholder de imagem e footer** (`182:2023`, `182:3032`): `Img` → `.Img` (diferença textual com reflow de 2 px — excluído como redesign).
2. **Card e card-area GOV.BR** (`182:3631`, `182:3615`): ruído vetorial `~0,0000038` (mesma topologia — excluído).
3. **Cópias de `Menu Item / Comunidade`** (`5646:7494`, `8439:199604`, `199705`, `199806`, `199907`): **5 conjuntos idênticos** (4 cópias extras).
4. **Cópias de `Menu Item / Projetos`** (`5646:152906`, `8439:200008`, `200089`, `200170`, `200251`): **5 conjuntos idênticos** (no aberto muda só o chevron, sem submenu).
5. **Combinações repetidas:** `Carrousel-participantes` (`3855:6493`, 3 variantes `Default`); `Menu - soluções reutilizaveis` (`3374:21921`, 2 variantes `Variant3`).
6. **Matriz de `Dropdown / Field` (`182:1400`):** 30 entradas mobile com propriedades deslocadas (ex.: `State=Dropdown, Size=Field, Selection type=Hover`).
7. **Ícones sem eixo de tamanho:** `arrow-right-up-line` (`4425:73870`) e `corner-up-left-line` (`8439:82131`) com 6 tamanhos sob `Default`.
8. **Definição vazia:** `Icon 3385:23796` (`Biblioteca GOV.BR / Group 1`, `172×65`, zero filhos).
9. **Selects legados preservados** (`182:1401`, `1409`, `1422`, `8439:83136–83140`): subárvores vazias; `182:1422` com paleta divergente.
10. **Recorte nas abas do `Notification-panel` (`182:3932`):** linha de `480 px` dentro de container de `400 px` (`+80 px` excedente; rótulo ultrapassa `56 px` da viewport).

### 8.3 Frentes de Evolução e Critérios de Conclusão (5 Frentes)

| Frente | Encaminhamento Proposto | Critério de Conclusão |
| :--- | :--- | :--- |
| **1. Geometria e legibilidade** | Corrigir recorte das abas no `Notification-panel`; decidir sobre bordas transparentes em `Input`/`Slider`/`Modal`; corrigir contraste do token `Texto/texto cinza`. | Nenhum conteúdo fora do recorte; limites visuais intencionais e contraste ≥ `4,5:1` verificados em Light e Dark. |
| **2. Matrizes de propriedades** | Normalizar 30 variantes mobile do `Dropdown / Field`; declarar eixo de tamanho nos 2 ícones; remover combinações duplicadas (`Default`, `Variant3`). | Cada combinação válida única e selecionável; consulta de propriedades sem erro. |
| **3. Consolidação de definições** | Unificar cópias de `Comunidade`, `Projetos` e `Card IA`, preservando instâncias e conteúdo; unificar fontes fora do padrão (`Roboto`, `Inter`, `Outfit`, `Source Sans 3`) em `Rawline`. | Uma matriz canônica por família e migração rastreada sem perda de diferenças legítimas. |
| **4. Governança de extensões** | Distinguir primitivas GOV.BR, adaptações BBSIA e composições de domínio; limpar coleções de strings e páginas vazias (`Bandeiras`, `Style guide`). | Catálogo com responsável, escopo, origem da referência e política de manutenção. |
| **5. Validação complementar** | Testar playback dos protótipos, destinos, navegação por teclado, fallback de hover (`Card IA` e `Overlay`), leitor de tela e breakpoints reais de código (`320/420/768/1280 px`). | Evidências de execução e acessibilidade separadas da comparação estática de design. |
