import React from 'react';
import { ExternalLink } from 'lucide-react';
import {
  DocNode,
  isNodeObj,
  collectLeafStrings,
  getSelos,
  parseMatrix,
} from '../data/treeHelpers.ts';
import {
  SubsectionHeader,
  DocsTable,
  PerspectiveGrid,
  CalloutCard,
  CardItem,
} from './DocsBlocks.tsx';
import {
  KpiRow,
  StepFlow,
  SitemapGrid,
  ContributionTree,
  SolutionDetailAnatomy,
  ScreenMockupFigure,
} from './DocsSpecialBlocks.tsx';
import { ExampleShowcaseCard } from './ExampleShowcaseCard.tsx';
import { CardSolucaoLargoExample } from './LiveComponentExamples.tsx';
import { LIVE_EXAMPLE_BY_MOCKUP_ID } from './LiveScreenExamples.tsx';

const MOCKUP_ASSETS: Record<string, string> = {
  '10058:23617': '/docs-assets/mockup-home.png',
  '10372:2897': '/docs-assets/mockup-home.png',
  '10389:41860': '/docs-assets/cap04-busca-v1.png',
  '10389:41987': '/docs-assets/cap04-busca-v2.png',
  '10058:23791': '/docs-assets/mockup-catalogo-grade.png',
  '10372:3071': '/docs-assets/mockup-catalogo-grade.png',
  '10058:23796': '/docs-assets/mockup-catalogo-lista.png',
  '10372:3076': '/docs-assets/mockup-catalogo-lista.png',
  '10058:23851': '/docs-assets/mockup-modelo-bertimbau.png',
  '10372:3131': '/docs-assets/mockup-modelo-bertimbau.png',
  '10058:23856': '/docs-assets/mockup-dados-ibama.png',
  '10372:3136': '/docs-assets/mockup-dados-ibama.png',
  '10058:23995': '/docs-assets/mockup-revisao-resumo.png',
  '10372:3275': '/docs-assets/mockup-revisao-resumo.png',
  '10058:24000': '/docs-assets/mockup-revisao-aberta.png',
  '10372:3280': '/docs-assets/mockup-revisao-aberta.png',
  '10391:42540': '/docs-assets/cap04-inscrever-problema.png',
  '10391:42663': '/docs-assets/cap04-voluntariado.png',
  '10372:2511': '/docs-assets/cap03-card-solucao-exemplo.png',
  '10391:48055': '/docs-assets/cap03-card-detalhe-solucao.png',
  '10391:48054': '/docs-assets/cap03-card-detalhe-modelo.png',
  '10391:48056': '/docs-assets/cap03-lista-dados.png',
  '10391:48053': '/docs-assets/cap03-card-recurso-compacto.png',
  '10058:24422': '/docs-assets/sec14-mascote-1.png',
  '10058:24426': '/docs-assets/sec14-mascote-2.png',
  '10058:24430': '/docs-assets/sec14-mascote-3.png',
  '10058:24437': '/docs-assets/sec14-noticias.png',
  '10058:24441': '/docs-assets/sec14-desafios.png',
  '10058:24445': '/docs-assets/sec14-modelos.png',
  '10058:24450': '/docs-assets/sec14-solucoes.png',
  '10058:24454': '/docs-assets/sec14-capacitacao.png',
  '10058:24458': '/docs-assets/sec14-dados.png',
  '10058:24474': '/docs-assets/sec14-recursos-claro.png',
  '10058:24477': '/docs-assets/sec14-recursos-escuro.png',
  '10058:24480': '/docs-assets/sec14-confirmacao.png',
};

function findMockupRef(node: DocNode): string | null {
  if (!isNodeObj(node)) return null;
  if (node.mockup && MOCKUP_ASSETS[node.mockup]) return MOCKUP_ASSETS[node.mockup];
  if (Array.isArray(node.k)) {
    for (const c of node.k) {
      const hit = findMockupRef(c);
      if (hit) return hit;
    }
  }
  return null;
}

function findMockupId(node: DocNode): string | null {
  if (!isNodeObj(node)) return null;
  if (node.mockup && (LIVE_EXAMPLE_BY_MOCKUP_ID[node.mockup] || MOCKUP_ASSETS[node.mockup])) {
    return node.mockup;
  }
  if (Array.isArray(node.k)) {
    for (const c of node.k) {
      const hit = findMockupId(c);
      if (hit) return hit;
    }
  }
  return null;
}

function parseCardNode(card: DocNode): CardItem | null {
  if (!isNodeObj(card) || !Array.isArray(card.k)) return null;
  const selos = getSelos(card);
  const nonSelo = card.k.filter((c) => !(isNodeObj(c) && c.n === 'Selos'));
  const strings = nonSelo.flatMap((x) => collectLeafStrings(x));
  if (strings.length === 0) return null;
  if (strings.length === 1) {
    return { selos, title: card.n, body: strings[0] };
  }
  return { selos, title: strings[0], body: strings.slice(1).join('\n\n') };
}

export const ChapterSectionBody: React.FC<{
  sectionNode: { n: string; k?: DocNode[] };
  sectionId: string;
}> = ({ sectionNode, sectionId }) => {
  const children = sectionNode.k ?? [];
  const selos = getSelos(sectionNode);

  // Extract header parts (kicker, title, lead) before the first block element
  let kicker: string | undefined;
  let title = sectionNode.n;
  let lead: string | undefined;
  const bodyNodes: DocNode[] = [];

  let passedTitle = false;
  for (const child of children) {
    if (isNodeObj(child) && child.n === 'Selos') continue;
    if (!passedTitle && typeof child === 'string') {
      if (
        !kicker &&
        child === child.toUpperCase() &&
        !/^\d+(?:\.\d+)?\s*·/.test(child) &&
        child.length < 60
      ) {
        kicker = child;
        continue;
      }
      if (!passedTitle) {
        title = child;
        passedTitle = true;
        continue;
      }
    }
    if (passedTitle && !lead && bodyNodes.length === 0 && typeof child === 'string' && !child.startsWith('Clique aqui')) {
      lead = child;
      continue;
    }
    // Special case: Cap 01.04 wraps title and lead in Frame 1
    if (!passedTitle && isNodeObj(child) && child.n === 'Frame 1') {
      const strs = collectLeafStrings(child);
      if (strs[0]) title = strs[0];
      if (strs[1]) lead = strs[1];
      passedTitle = true;
      continue;
    }
    bodyNodes.push(child);
  }

  return (
    <section className="py-8 border-b border-[#DFE1E2] last:border-b-0 space-y-6">
      <SubsectionHeader
        id={sectionId}
        kicker={kicker}
        selos={selos}
        title={title}
        lead={lead}
      />

      {bodyNodes.map((node, idx) => {
        if (typeof node === 'string') {
          if (node.startsWith('Clique aqui')) {
            return (
              <a
                key={idx}
                href="https://www.figma.com/board/WfqNYMU8kxBgkwqw8TKTwZ/Arquitetura-da-informa%C3%A7%C3%A3o-BBSIA?t=paDCrMR58Uhradpy-6"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#EDF5FF] px-4 py-3 font-rawline font-semibold text-[15px] text-[#1351B4] hover:underline hover:bg-[#D4E5FF]/60 active:bg-[#D4E5FF] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                <span>{node}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            );
          }
          const nextNode = bodyNodes[idx + 1];
          const isTableHeading =
            isNodeObj(nextNode) && /^(Matriz|Tabela)|•\s*Matriz$/i.test(nextNode.n);
          if (isTableHeading || (!node.endsWith('.') && node.length < 95 && idx < bodyNodes.length - 1)) {
            return (
              <h3
                key={idx}
                className="font-rawline font-bold text-[18px] leading-[26px] text-[#071D41] pt-2"
              >
                {node}
              </h3>
            );
          }
          return (
            <p
              key={idx}
              className="font-rawline text-[14px] sm:text-[15px] leading-[22px] text-[#565C65] bg-[#F8F8F8] border border-[#DFE1E2] rounded-[10px] px-4 py-3"
            >
              {node}
            </p>
          );
        }

        if (!isNodeObj(node)) return null;
        const name = node.n;

        // 1. Matrix / Table
        if (/^(Matriz|Tabela)|•\s*Matriz$/i.test(name)) {
          const { headers, rows } = parseMatrix(node);
          return <DocsTable key={idx} headers={headers} rows={rows} />;
        }

        // 1b. Cap 06 Índice das onze áreas do design system
        if (name === 'Índice das onze áreas do design system' && Array.isArray(node.k)) {
          const introStrings = node.k
            .filter((c): c is string => typeof c === 'string')
            .filter((s, i) => !(i === 0 && s.trim() === title.trim()));
          const areaNodes = node.k.filter((c) => isNodeObj(c));
          const rows = areaNodes.map((area) => {
            const s = collectLeafStrings(area);
            return {
              area: s[0] ?? area.n,
              desc: s.slice(1).join(' '),
            };
          });
          return (
            <div key={idx} className="space-y-4">
              {introStrings.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="font-rawline text-[14px] sm:text-[15px] leading-[22px] text-[#3D4551]"
                >
                  {p}
                </p>
              ))}
              {rows.length > 0 && (
                <div className="space-y-3 pt-1">
                  {rows.map((r, rIdx) => (
                    <div
                      key={rIdx}
                      className="rounded-[10px] bg-[#F2F6FC] px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-8"
                    >
                      <div className="md:w-[200px] shrink-0 font-rawline font-bold text-[15px] text-[#1351B4]">
                        {r.area}
                      </div>
                      <div className="flex-1 font-rawline text-[14px] leading-[21px] text-[#3D4551]">
                        {r.desc}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        // 1c. Cap 05 Sec 14 Prancha · identidade, poses e aplicações
        if (name === 'Prancha · identidade, poses e aplicações' && Array.isArray(node.k)) {
          return (
            <div key={idx} className="space-y-8">
              {node.k.map((child, cIdx) => {
                if (typeof child === 'string') {
                  const isHeading = !child.endsWith('.') && child.length < 80;
                  return isHeading ? (
                    <h3
                      key={cIdx}
                      className="font-rawline font-bold text-[20px] leading-[28px] text-[#071D41] pt-2"
                    >
                      {child}
                    </h3>
                  ) : (
                    <p
                      key={cIdx}
                      className="font-rawline text-[15px] leading-[23px] text-[#3D4551]"
                    >
                      {child}
                    </p>
                  );
                }
                if (!isNodeObj(child) || !Array.isArray(child.k)) return null;
                if (child.n === 'Critérios de uso') {
                  const items = child.k.map(parseCardNode).filter((x): x is CardItem => !!x);
                  return <PerspectiveGrid key={cIdx} items={items} cols={2} />;
                }
                if (child.n === 'A arara no fluxo de Recursos e na confirmação') {
                  const intro = child.k.filter((x): x is string => typeof x === 'string');
                  const rowWrap = child.k.find((x) => isNodeObj(x) && x.n === 'Duas tarefas e dois temas');
                  const emptyCallout = child.k.find((x) => isNodeObj(x) && x.n === 'Ilustrações em estados de sistema');
                  const cards = (isNodeObj(rowWrap) ? rowWrap.k ?? [] : []).filter((x) => isNodeObj(x));
                  const emptyStrs = collectLeafStrings(emptyCallout);
                  return (
                    <div key={cIdx} className="space-y-5 pt-2">
                      {intro[0] && (
                        <h3 className="font-rawline font-bold text-[20px] text-[#071D41]">
                          {intro[0]}
                        </h3>
                      )}
                      {intro[1] && (
                        <p className="font-rawline text-[15px] leading-[23px] text-[#3D4551]">
                          {intro[1]}
                        </p>
                      )}
                      {cards.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          {cards.map((card, kIdx) => {
                            const s = collectLeafStrings(card);
                            const src = findMockupRef(card);
                            return src ? (
                              <ScreenMockupFigure
                                key={kIdx}
                                title={s[0] ?? (isNodeObj(card) ? card.n : '')}
                                caption={s.slice(1).join(' ') || 'Recorte da interface do BBSIA'}
                                src={src}
                              />
                            ) : null;
                          })}
                        </div>
                      )}
                      {emptyStrs.length > 0 && (
                        <CalloutCard
                          title={emptyStrs[0]}
                          body={emptyStrs.slice(1).join('\n\n')}
                          tone="info"
                        />
                      )}
                    </div>
                  );
                }
                // 3-card art rows (Três poses da arara, Notícias, desafios e modelos, Soluções, capacitação e dados)
                const cards = child.k.filter((x) => isNodeObj(x));
                return (
                  <div key={cIdx} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {cards.map((card, kIdx) => {
                      const s = collectLeafStrings(card);
                      const src = findMockupRef(card);
                      return src ? (
                        <ScreenMockupFigure
                          key={kIdx}
                          title={s[0] ?? (isNodeObj(card) ? card.n : '')}
                          caption={s.slice(1).join(' ')}
                          src={src}
                        />
                      ) : null;
                    })}
                  </div>
                );
              })}
            </div>
          );
        }

        // 2. Retrato do acervo (KPIs)
        if (name === 'Retrato do acervo' && Array.isArray(node.k)) {
          const kpis = node.k.map((k) => {
            const s = collectLeafStrings(k);
            return { value: s[0] ?? '', label: s.slice(1).join(' ') };
          });
          return <KpiRow key={idx} items={kpis} />;
        }

        // 2b. Sobre o Banco Brasileiro de Soluções de IA (Cap 01.01)
        if (name === 'Sobre o Banco Brasileiro de Soluções de IA' && Array.isArray(node.k)) {
          const aberturaNode = node.k.find((c) => isNodeObj(c) && c.n === 'Abertura');
          const propositoNode = node.k.find((c) => isNodeObj(c) && c.n === 'Propósito');
          const ofertaNode = node.k.find((c) => isNodeObj(c) && c.n === 'Oferta do portal');
          const limitesNode = node.k.find((c) => isNodeObj(c) && c.n === 'Escopo e limites');
          const partNode = node.k.find((c) => isNodeObj(c) && c.n === 'Participação');

          const abStrs = collectLeafStrings(aberturaNode);
          const propStrs = collectLeafStrings(propositoNode);
          const ofertaStrs = (isNodeObj(ofertaNode) ? ofertaNode.k ?? [] : []).filter((x): x is string => typeof x === 'string');
          const ofertaCards: CardItem[] = (isNodeObj(ofertaNode) ? ofertaNode.k ?? [] : [])
            .filter((x) => isNodeObj(x))
            .flatMap((row) => (isNodeObj(row) ? row.k ?? [] : []))
            .map(parseCardNode)
            .filter((x): x is CardItem => !!x);

          const limTitle = isNodeObj(limitesNode) && typeof limitesNode.k?.[0] === 'string' ? limitesNode.k[0] : 'O que o banco não é';
          const limSubWrap = isNodeObj(limitesNode) ? limitesNode.k?.find((c) => isNodeObj(c) && c.n === 'Limites comerciais e licitatórios') : undefined;
          const limExtra = isNodeObj(limitesNode) ? limitesNode.k?.find((c) => isNodeObj(c) && c.n === 'Não é um selo de certificação oficial') : undefined;
          const limCards: CardItem[] = [
            ...(isNodeObj(limSubWrap) ? limSubWrap.k ?? [] : []).map(parseCardNode),
            limExtra ? parseCardNode(limExtra) : null,
          ].filter((x): x is CardItem => !!x);

          const partStrs = collectLeafStrings(partNode);

          return (
            <div key={idx} className="space-y-6">
              {abStrs.length > 0 && (
                <CalloutCard
                  title={abStrs[0]}
                  body={abStrs.slice(1).join('\n\n')}
                  tone="info"
                />
              )}
              {propStrs.length > 0 && (
                <CalloutCard
                  title={propStrs[0]}
                  body={propStrs.slice(1).join('\n\n')}
                />
              )}
              {ofertaCards.length > 0 && (
                <div className="space-y-3">
                  {ofertaStrs[0] && (
                    <h3 className="font-rawline font-bold text-[18px] leading-[26px] text-[#071D41]">
                      {ofertaStrs[0]}
                    </h3>
                  )}
                  <PerspectiveGrid items={ofertaCards} cols={2} />
                </div>
              )}
              {limCards.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-rawline font-bold text-[18px] leading-[26px] text-[#071D41]">
                    {limTitle}
                  </h3>
                  <PerspectiveGrid items={limCards} cols={3} />
                </div>
              )}
              {partStrs.length > 0 && (
                <CalloutCard
                  title={partStrs[0]}
                  body={partStrs.slice(1).join('\n\n')}
                  tone="info"
                />
              )}
            </div>
          );
        }

        // 2c. Fluxo de avaliação (Cap 01.01)
        if (name === 'Fluxo de avaliação' && Array.isArray(node.k)) {
          const heading = typeof node.k[0] === 'string' ? node.k[0] : name;
          const ciclo = node.k.find((c) => isNodeObj(c) && c.n === 'Ciclo de curadoria');
          const steps = (isNodeObj(ciclo) ? ciclo.k ?? [] : []).map((k) => {
            const s = collectLeafStrings(k);
            return { title: s[0] ?? '', desc: s.slice(1).join(' ') };
          });
          const trailingNotes = node.k.slice(1).filter((c): c is string => typeof c === 'string');
          return (
            <div key={idx} className="space-y-3">
              {steps.length > 0 && <StepFlow title={heading} steps={steps} />}
              {trailingNotes.map((noteText, nIdx) => (
                <p
                  key={nIdx}
                  className="font-rawline text-[14px] sm:text-[15px] leading-[22px] text-[#565C65] bg-[#F8F8F8] border border-[#DFE1E2] rounded-[10px] px-4 py-3"
                >
                  {noteText}
                </p>
              ))}
            </div>
          );
        }

        // 3. Ciclo de curadoria
        if (name === 'Ciclo de curadoria' && Array.isArray(node.k)) {
          const steps = node.k.map((k) => {
            const s = collectLeafStrings(k);
            return { title: s[0] ?? '', desc: s.slice(1).join(' ') };
          });
          return <StepFlow key={idx} title="Ciclo de curadoria" steps={steps} />;
        }

        // 3b. Exemplos visuais de componentes e telas (em cards azul-claros #EDF5FF)
        if (name === 'Frame 2147241550' && Array.isArray(node.k)) {
          return (
            <ExampleShowcaseCard key={idx} centered>
              <CardSolucaoLargoExample />
            </ExampleShowcaseCard>
          );
        }

        if (node.mockup && (LIVE_EXAMPLE_BY_MOCKUP_ID[node.mockup] || MOCKUP_ASSETS[node.mockup])) {
          const LiveComp = LIVE_EXAMPLE_BY_MOCKUP_ID[node.mockup];
          const isCenteredScreen =
            node.mockup === '10391:42540' || node.mockup === '10391:42663';
          const exampleTitle =
            node.mockup === '10391:42540'
              ? 'Exemplo · Inscrever um problema'
              : node.mockup === '10391:42663'
              ? 'Exemplo · Seja voluntário(a) no BBSIA'
              : name === 'Lista'
              ? 'Exemplo · Lista de dados abertos (IBAMA)'
              : name === 'Card - item solução (compacto)'
              ? 'Exemplo · Cartão compacto de recurso (LibreSign)'
              : undefined;
          return (
            <ExampleShowcaseCard
              key={idx}
              title={exampleTitle}
              centered={isCenteredScreen}
            >
              {LiveComp ? (
                <LiveComp />
              ) : (
                <img
                  src={MOCKUP_ASSETS[node.mockup]}
                  alt={exampleTitle ?? name}
                  className="block max-w-full h-auto"
                />
              )}
            </ExampleShowcaseCard>
          );
        }

        // 4. Sitemap visual (Cap 02.01)
        if (name === 'Frame 3' && Array.isArray(node.k)) {
          const inner = isNodeObj(node.k[0]) ? node.k[0] : node;
          const raizNode = (inner.k ?? []).find((c) => isNodeObj(c) && c.n === 'Raiz');
          const gruposNode = (inner.k ?? []).find((c) => isNodeObj(c) && c.n === 'Grupos de destinos');
          const rootStrs = collectLeafStrings(raizNode);
          const groups = (isNodeObj(gruposNode) ? gruposNode.k ?? [] : []).map((g) => {
            const gObj = isNodeObj(g) ? g : { n: '', k: [] };
            const gKids = gObj.k ?? [];
            const gTitle = typeof gKids[0] === 'string' ? gKids[0] : gObj.n;
            const items = gKids.slice(1).map((it) => {
              const s = collectLeafStrings(it);
              return { label: s[0] ?? '', route: s[1] ?? '' };
            });
            return { title: gTitle, items };
          });
          return (
            <SitemapGrid
              key={idx}
              rootTitle={rootStrs[0] ?? 'Início'}
              rootSubtitle={rootStrs[1] ?? ''}
              groups={groups}
            />
          );
        }

        // 5. Fluxo F01 (Cap 02.03)
        if (name.startsWith('Fluxo F01') && Array.isArray(node.k)) {
          const allStrs = collectLeafStrings(node);
          const flowTitle = allStrs[0] ?? name;
          const stepFrames = node.k.filter((c) => isNodeObj(c));
          // Collect 3 steps + 2 branches directly from tree
          const stepPairs: { title: string; desc: string }[] = [];
          const branchCards: CardItem[] = [];
          let bridgeLine = '';
          for (const sub of stepFrames) {
            if (isNodeObj(sub) && Array.isArray(sub.k)) {
              for (const item of sub.k) {
                if (typeof item === 'string' && item.includes('→')) {
                  bridgeLine = item;
                } else if (isNodeObj(item)) {
                  const s = collectLeafStrings(item);
                  if (s[0]?.startsWith('SIM:') || s[0]?.startsWith('NÃO:')) {
                    branchCards.push({ title: s[0], body: s.slice(1).join('\n') });
                  } else if (s.length >= 2) {
                    stepPairs.push({ title: s[0], desc: s.slice(1).join('\n') });
                  }
                }
              }
            }
          }
          // Fallback if nested differently
          if (stepPairs.length === 0) {
            return <CalloutCard key={idx} title={flowTitle} body={allStrs.slice(1).join(' · ')} tone="info" />;
          }
          return (
            <div key={idx} className="space-y-4">
              <StepFlow title={flowTitle} steps={stepPairs} />
              {bridgeLine && (
                <div className="font-rawline font-semibold text-[13px] text-[#155BCB] px-1">
                  {bridgeLine}
                </div>
              )}
              {branchCards.length > 0 && <PerspectiveGrid items={branchCards} cols={2} />}
            </div>
          );
        }

        // 6. Árvore de escolha de contribuição (Cap 02.04)
        if (name === 'Árvore de escolha de contribuição' && Array.isArray(node.k)) {
          const heading = typeof node.k[0] === 'string' ? node.k[0] : name;
          const footer = typeof node.k[node.k.length - 1] === 'string' ? (node.k[node.k.length - 1] as string) : '';
          const branchesParent = node.k.find((c) => isNodeObj(c));
          const branches = (isNodeObj(branchesParent) ? branchesParent.k ?? [] : []).map((b) => {
            const s = collectLeafStrings(b);
            return { condition: s[0] ?? '', detail: s.slice(1).join('\n') };
          });
          return <ContributionTree key={idx} heading={heading} branches={branches} footer={footer} />;
        }

        // 7. Entradas de descoberta na home (Cap 03.03)
        if (name === 'Entradas de descoberta na home' && Array.isArray(node.k)) {
          const heading = typeof node.k[0] === 'string' ? node.k[0] : name;
          const cardsWrap = node.k.find((c) => isNodeObj(c));
          const items = (isNodeObj(cardsWrap) ? cardsWrap.k ?? [] : [])
            .map(parseCardNode)
            .filter((x): x is CardItem => !!x);
          return (
            <div key={idx} className="space-y-3">
              <div className="font-rawline font-bold text-[12px] tracking-[0.08em] uppercase text-[#155BCB]">
                {heading}
              </div>
              <PerspectiveGrid items={items} cols={4} />
            </div>
          );
        }

        // 8. Fluxos observados (Cap 03.03)
        if (name === 'Fluxos observados' && Array.isArray(node.k)) {
          const items = node.k.map(parseCardNode).filter((x): x is CardItem => !!x);
          return <PerspectiveGrid key={idx} items={items} cols={3} />;
        }

        // 9. Detalhe de solução · ALLiaNCE (Cap 03.04)
        if (name.startsWith('Detalhe de solução') && Array.isArray(node.k)) {
          const strs = collectLeafStrings(node);
          const breadcrumb = strs[0] ?? '';
          const meta = strs[1] ?? '';
          const solTitle = strs[2] ?? '';
          const org = strs[3] ?? '';
          const summary = strs[4] ?? '';
          const blocks = [
            { title: strs[5] ?? '', desc: strs[6] ?? '' },
            { title: strs[7] ?? '', desc: strs[8] ?? '' },
            { title: strs[9] ?? '', desc: strs[10] ?? '' },
          ].filter((b) => b.title);
          const actions = [
            { label: strs[11] ?? '', desc: strs[12] ?? '' },
            { label: strs[13] ?? '', desc: strs[14] ?? '' },
          ].filter((a) => a.label);
          const note = strs.slice(15).join(' ');
          return (
            <SolutionDetailAnatomy
              key={idx}
              breadcrumb={breadcrumb}
              meta={meta}
              title={solTitle}
              org={org}
              summary={summary}
              blocks={blocks}
              actions={actions}
              note={note}
            />
          );
        }

        // 10. Fluxo de descoberta (Cap 03.06)
        if (name === 'Fluxo de descoberta' && Array.isArray(node.k)) {
          const heading = typeof node.k[0] === 'string' ? node.k[0] : name;
          const j02Note = typeof node.k[node.k.length - 1] === 'string' ? (node.k[node.k.length - 1] as string) : '';
          const stepPairs: { title: string; desc: string }[] = [];
          const branches: CardItem[] = [];
          for (const c of node.k) {
            if (!isNodeObj(c) || !Array.isArray(c.k)) continue;
            for (const sub of c.k) {
              const s = collectLeafStrings(sub);
              if (s.length >= 2) {
                if (s[0].startsWith('Há resultado') || s[0].startsWith('Não há')) {
                  branches.push({ title: s[0], body: s.slice(1).join('\n') });
                } else {
                  stepPairs.push({ title: s[0], desc: s.slice(1).join('\n') });
                }
              }
            }
          }
          return (
            <div key={idx} className="space-y-4">
              <StepFlow title={heading} steps={stepPairs} />
              {branches.length > 0 && <PerspectiveGrid items={branches} cols={2} />}
              {j02Note && (
                <p className="font-rawline text-[14px] text-[#3D4551] bg-[#EDF5FF]/60 border border-[#C5D4EB] rounded-[10px] px-4 py-3">
                  {j02Note}
                </p>
              )}
            </div>
          );
        }

        // 11. Exemplos das telas (reproduções ao vivo em cards azul-claros #EDF5FF)
        if (name === 'Exemplos das telas' && Array.isArray(node.k)) {
          const cards = node.k.filter((c) => isNodeObj(c));
          return (
            <div
              key={idx}
              className={`grid grid-cols-1 ${cards.length > 1 ? 'md:grid-cols-2' : ''} gap-6 items-start`}
            >
              {cards.map((c, cIdx) => {
                const strs = collectLeafStrings(c);
                const exTitle = strs[0] ?? (isNodeObj(c) ? c.n : '');
                const exCaption = strs.slice(1).join(' ');
                const mockupId = findMockupId(c);
                const LiveComp = mockupId ? LIVE_EXAMPLE_BY_MOCKUP_ID[mockupId] : undefined;
                const src = findMockupRef(c);
                if (!LiveComp && !src) {
                  return (
                    <CalloutCard
                      key={cIdx}
                      title={exTitle}
                      body={exCaption}
                    />
                  );
                }
                return (
                  <ExampleShowcaseCard
                    key={cIdx}
                    title={exTitle}
                    caption={exCaption || undefined}
                  >
                    {LiveComp ? (
                      <LiveComp />
                    ) : (
                      <img
                        src={src!}
                        alt={exTitle}
                        className="block max-w-full h-auto"
                      />
                    )}
                  </ExampleShowcaseCard>
                );
              })}
            </div>
          );
        }

        // 12. 2/3-col card rows (Perspectivas, Justificativa informada, Leituras complementares, Notas de documentação, Cartões de leitura, Leitura de cobertura)
        if (
          /^(Perspectivas|Justificativa informada|Leituras complementares|Notas de documentação|Leitura de cobertura|Cartões de leitura)(\s*•.*)?$/i.test(
            name
          ) &&
          Array.isArray(node.k)
        ) {
          const flatCards = node.k.flatMap((c) =>
            isNodeObj(c) && /^Linha de escopo/i.test(c.n) && Array.isArray(c.k) ? c.k : [c]
          );
          const hasEmbeddedMockups = flatCards.some((c) => !!findMockupId(c));
          if (hasEmbeddedMockups) {
            return (
              <div
                key={idx}
                className={`grid grid-cols-1 ${flatCards.length > 1 ? 'md:grid-cols-2' : ''} gap-8 items-start`}
              >
                {flatCards.map((card, cIdx) => {
                  const parsed = parseCardNode(card);
                  const mockupId = findMockupId(card);
                  const LiveComp = mockupId ? LIVE_EXAMPLE_BY_MOCKUP_ID[mockupId] : undefined;
                  const src = findMockupRef(card);
                  if (!parsed) return null;
                  return (
                    <div key={cIdx} className="flex flex-col gap-3">
                      <h4 className="font-rawline font-bold text-[18px] leading-[26px] text-[#1351B4]">
                        {parsed.title}
                      </h4>
                      <p className="font-rawline text-[15px] leading-[23px] text-[#071D41] whitespace-pre-line">
                        {parsed.body}
                      </p>
                      {(LiveComp || src) && (
                        <ExampleShowcaseCard centered>
                          {LiveComp ? (
                            <LiveComp />
                          ) : (
                            <img
                              src={src!}
                              alt={parsed.title}
                              className="block max-w-full h-auto"
                            />
                          )}
                        </ExampleShowcaseCard>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          }
          const items = flatCards.map(parseCardNode).filter((x): x is CardItem => !!x);
          if (items.length > 0) {
            return <PerspectiveGrid key={idx} items={items} cols={items.length === 1 ? 1 : items.length === 3 ? 3 : 2} />;
          }
        }

        // 13. Fallback callout card (Desafio de design, Atenção, Premissa, etc.)
        const cardSelos = getSelos(node);
        const nonSelo = (node.k ?? []).filter((c) => !(isNodeObj(c) && c.n === 'Selos'));
        const strs = nonSelo.flatMap((x) => collectLeafStrings(x));
        if (strs.length === 0) return null;
        const cTitle = strs.length > 1 ? strs[0] : name;
        const cBody = strs.length > 1 ? strs.slice(1).join('\n\n') : strs[0];
        const isWarn = /atenção/i.test(cTitle);
        const isInfo = /marcos|revisão|como ler/i.test(cTitle);
        return (
          <CalloutCard
            key={idx}
            title={cTitle}
            body={cBody}
            selos={cardSelos}
            tone={isWarn ? 'warning' : isInfo ? 'info' : 'neutral'}
          />
        );
      })}
    </section>
  );
};
