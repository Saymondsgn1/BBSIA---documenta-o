import React from 'react';
import {
  Palette,
  Building2,
  Plus,
  Search,
  SlidersHorizontal,
  ChevronDown,
  LayoutGrid,
  ListFilter,
} from 'lucide-react';
import dsRaw from '../data/ds.json';
import {
  DocNode,
  findChild,
  collectLeafStrings,
  getSelos,
  parseMatrix,
  isNodeObj,
  slugify,
} from '../data/treeHelpers.ts';
import {
  ChapterHero,
  SubsectionHeader,
  DocsTable,
  PerspectiveGrid,
  CalloutCard,
  ChapterNavFooter,
  CardItem,
} from '../components/DocsBlocks.tsx';
import {
  StepFlow,
  TokenCatalogTable,
  TypographyTable,
  ComponentSpecimens,
} from '../components/DocsSpecialBlocks.tsx';
import { ExampleShowcaseCard } from '../components/ExampleShowcaseCard.tsx';
import { CardRecursoLibreSignExample } from '../components/LiveComponentExamples.tsx';
import { SeloRow } from '../components/SeloBadge.tsx';

interface DesignSystemPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

function renderBlocoEditorial(node: { n: string; k?: DocNode[] } | undefined) {
  if (!node) return null;
  const strs = collectLeafStrings(node);
  const inlineSelos = strs.filter((s) =>
    /^\[(ESSENCIAL|IMPORTANTE|CONSULTA|OBSERVADO|PROPOSTO|A VALIDAR)\]$/i.test(s)
  );
  const clean = strs.filter((s) => !inlineSelos.includes(s));
  const marker = clean[0] ?? '';
  const title = clean[1] ?? '';
  const desc = clean[2] ?? '';
  return (
    <div className="space-y-2 pt-2">
      {inlineSelos.length > 0 && <SeloRow selos={inlineSelos} />}
      {marker && (
        <div className="font-rawline font-bold text-[12px] tracking-[0.08em] uppercase text-[#155BCB]">
          {marker}
        </div>
      )}
      {title && (
        <h3 className="font-rawline font-bold text-[20px] sm:text-[22px] text-[#071D41]">
          {title}
        </h3>
      )}
      {desc && (
        <p className="font-rawline font-medium text-[15px] leading-[22px] text-[#3D4551]">
          {desc}
        </p>
      )}
    </div>
  );
}

function parseSubsectionHeader(sub: { n: string; k?: DocNode[] } | undefined) {
  if (!sub) return { selos: [], kicker: undefined, title: '', lead: undefined, extra: undefined };
  const selos = getSelos(sub);
  const firstBlock = (sub.k ?? []).find((c) => isNodeObj(c) && c.n === 'Bloco editorial');
  const strs = collectLeafStrings(firstBlock);
  let kicker: string | undefined;
  let title = sub.n;
  let lead: string | undefined;
  let extra: string | undefined;

  if (strs[0]?.includes('/')) {
    kicker = strs[0];
    title = strs[1] ?? sub.n;
    lead = strs[2];
    extra = strs[3];
  } else {
    title = strs[0] ?? sub.n;
    lead = strs[1];
    extra = strs.slice(2).join(' · ') || undefined;
  }
  return { selos, kicker, title, lead, extra };
}

export const DesignSystemPage: React.FC<DesignSystemPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = dsRaw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const abertura = findChild(root, 'Abertura');
  const abStrings = collectLeafStrings(abertura);

  const indice = findChild(root, 'Índice visual');
  const tocLabels = collectLeafStrings(indice).slice(1);

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d{2}\s*·/.test(c.n)
  );

  const tocItems = tocLabels.map((lbl, idx) => ({
    id: subsections[idx] ? slugify(subsections[idx].n) : slugify(lbl),
    label: lbl,
  }));

  const [s01, s02, s03, s04, s05, s06] = subsections;

  /* ---- S01 · Modelo do sistema ---- */
  const h01 = parseSubsectionHeader(s01);
  const s01Block = (s01?.k ?? []).filter((c) => isNodeObj(c) && c.n === 'Bloco editorial')[1] as
    | { n: string; k?: DocNode[] }
    | undefined;
  const s01Layers = collectLeafStrings(findChild(s01, 'Linha de conteúdo 8')).filter(
    (s) => s !== '→'
  );
  const s01LayerSteps = [0, 3, 6, 9]
    .map((i) => ({
      tag: s01Layers[i],
      title: s01Layers[i + 1] ?? '',
      desc: s01Layers[i + 2] ?? '',
    }))
    .filter((st) => st.title);

  /* ---- S02 · Composição do sistema ---- */
  const h02 = parseSubsectionHeader(s02);
  const s02Blocks = (s02?.k ?? [])
    .filter((c) => isNodeObj(c) && c.n === 'Bloco editorial')
    .slice(1) as { n: string; k?: DocNode[] }[];
  const s02ExWrap = findChild(s02, 'Conjunto de cards · intervalo 17');
  const s02Examples: { category: string; title: string; body: string; visualName?: string; visualTexts?: string[] }[] = [];
  if (isNodeObj(s02ExWrap) && Array.isArray(s02ExWrap.k)) {
    for (const row of s02ExWrap.k) {
      if (!isNodeObj(row) || !Array.isArray(row.k)) continue;
      for (const card of row.k) {
        if (!isNodeObj(card) || !Array.isArray(card.k)) continue;
        const plainStrs = card.k.filter((x): x is string => typeof x === 'string');
        const visNode = card.k.find((x) => isNodeObj(x) && x.n.startsWith('Exemplo visual'));
        s02Examples.push({
          category: plainStrs[0] ?? '',
          title: plainStrs[1] ?? card.n,
          body: plainStrs[2] ?? '',
          visualName: isNodeObj(visNode) ? visNode.n : undefined,
          visualTexts: visNode ? collectLeafStrings(visNode) : undefined,
        });
      }
    }
  }
  const s02Matrix = parseMatrix(findChild(s02, 'Matriz de composição'));
  const s02Rules = (findChild(s02, 'Linha de conteúdo 26')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });
  const s02Refs = collectLeafStrings(findChild(s02, 'Referências de estrutura')).join(' ');

  /* ---- S03 · Cores e tokens semânticos ---- */
  const h03 = parseSubsectionHeader(s03);
  const s03Blocks = (s03?.k ?? [])
    .filter((c) => isNodeObj(c) && c.n === 'Bloco editorial')
    .slice(1) as { n: string; k?: DocNode[] }[];
  const s03PreviewNodes = (findChild(s03, 'Linha de conteúdo 8')?.k ?? []).map((c) =>
    collectLeafStrings(c)
  );
  const s03PreviewNote = collectLeafStrings(findChild(s03, 'Nota sobre a prévia')).join(' ');
  const s03TableNode = findChild(s03, 'Tabela completa de tokens');
  const s03TableHeaders = collectLeafStrings((s03TableNode?.k ?? [])[0]);
  const s03Groups: {
    groupName: string;
    countLabel: string;
    rows: { token: string; light: string; dark: string }[];
  }[] = [];
  for (const row of (s03TableNode?.k ?? []).slice(1)) {
    if (!isNodeObj(row)) continue;
    const strs = collectLeafStrings(row);
    if (row.n.startsWith('Grupo')) {
      s03Groups.push({ groupName: strs[0] ?? '', countLabel: strs[1] ?? '', rows: [] });
    } else if (s03Groups.length > 0) {
      s03Groups[s03Groups.length - 1].rows.push({
        token: strs[0] ?? '',
        light: strs[1] ?? '',
        dark: strs[2] ?? '',
      });
    }
  }
  const s03Validation = (findChild(s03, 'Linha de conteúdo 21')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });

  /* ---- S04 · Tipografia ---- */
  const h04 = parseSubsectionHeader(s04);
  const s04TypoTable = parseMatrix(findChild(s04, 'Tabela tipográfica'));
  const s04Note = collectLeafStrings(findChild(s04, 'Nota de nomenclatura')).join(' ');

  /* ---- S05 · Layout e responsividade ---- */
  const h05 = parseSubsectionHeader(s05);
  const s05Blocks = (s05?.k ?? [])
    .filter((c) => isNodeObj(c) && c.n === 'Bloco editorial')
    .slice(1) as { n: string; k?: DocNode[] }[];
  const s05StatusCards = (findChild(s05, 'Linha de conteúdo 5')?.k ?? [])
    .filter((c) => isNodeObj(c))
    .map((c) => {
      const s = collectLeafStrings(c);
      return { selos: s[0] ? [s[0]] : [], title: s[0] ?? c.n, body: s.slice(1).join(' ') } as CardItem;
    });
  const s05Modes = (findChild(s05, 'Linha de conteúdo 9')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { title: s[0] ?? '', lines: s.slice(1) };
  });
  const s05BreakpointNote = collectLeafStrings(findChild(s05, 'Nota sobre breakpoints')).join(' ');
  const s05RespTable = findChild(s05, 'Tabela de medidas responsivas');
  const s05RespHeaders = collectLeafStrings((s05RespTable?.k ?? [])[0]);
  const s05RespGroups: {
    groupName: string;
    countLabel: string;
    rows: { token: string; light: string; dark: string }[];
  }[] = [];
  for (const row of (s05RespTable?.k ?? []).slice(1)) {
    if (!isNodeObj(row)) continue;
    const strs = collectLeafStrings(row);
    if (row.n.startsWith('Grupo')) {
      s05RespGroups.push({ groupName: strs[0] ?? '', countLabel: strs[1] ?? '', rows: [] });
    } else if (s05RespGroups.length > 0) {
      s05RespGroups[s05RespGroups.length - 1].rows.push({
        token: strs[0] ?? '',
        light: strs[1] ?? '',
        dark: strs[2] ?? '',
      });
    }
  }

  /* ---- S06 · Componentes BBSIA em Light e Dark ---- */
  const h06 = parseSubsectionHeader(s06);
  const s06Wrap = findChild(s06, 'Amostras de componentes · intervalo 16');
  const getSpecimen = (name: string) => collectLeafStrings(findChild(s06Wrap, name));
  const row3 = findChild(s06Wrap, 'Linha de conteúdo 3');
  const row4 = findChild(s06Wrap, 'Linha de conteúdo 4');
  const row10 = findChild(s06Wrap, 'Linha de conteúdo 10');

  const spBtn = collectLeafStrings(findChild(row3, 'Amostra · botão'));
  const spFilter = collectLeafStrings(findChild(row3, 'Amostra · ação de filtro'));
  const spChip = collectLeafStrings(findChild(row4, 'Amostra · chip de status'));
  const spMenu = collectLeafStrings(findChild(row4, 'Amostra · menu'));
  const spCard = getSpecimen('Amostra · card de solução');
  const spBannerL = getSpecimen('Amostra · banner Light');
  const spBannerD = getSpecimen('Amostra · banner Dark');
  const spHeaderL = getSpecimen('Amostra · cabeçalho Light');
  const spHeaderD = getSpecimen('Amostra · cabeçalho Dark');
  const spIcons = collectLeafStrings(row10);

  return (
    <article className="space-y-10">
      <ChapterHero
        icon={<Palette className="w-6 h-6" />}
        eyebrow="DESIGN SYSTEM BBSIA"
        revision={revision}
        title={abStrings[0] ?? root.n}
        subtitle={abStrings[1] ?? ''}
        tags={abStrings.slice(2)}
        araraSrc="/docs-assets/arara-ds.png"
        araraAlt="Arara 3"
        tocTitle="Conteúdo"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
      />

      {/* 01 · Modelo do sistema */}
      {s01 && (
        <section className="py-6 border-b border-[#DFE1E2] space-y-6">
          <SubsectionHeader id={slugify(s01.n)} {...h01} />
          {renderBlocoEditorial(s01Block)}
          {s01LayerSteps.length > 0 && <StepFlow steps={s01LayerSteps} />}
        </section>
      )}

      {/* 02 · Composição do sistema */}
      {s02 && (
        <section className="py-6 border-b border-[#DFE1E2] space-y-6">
          <SubsectionHeader id={slugify(s02.n)} {...h02} />
          {renderBlocoEditorial(s02Blocks[0])}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s02Examples.map((ex, i) => {
              const tone =
                i === 0
                  ? { wrap: 'bg-[#EDF5FF]', eyebrow: 'text-[#1351B4]' }
                  : i === 1
                  ? { wrap: 'bg-[#E9F5EE]', eyebrow: 'text-[#1A6A3E]' }
                  : i === 2
                  ? { wrap: 'bg-[#FDF5DC]', eyebrow: 'text-[#8A6100]' }
                  : { wrap: 'bg-[#F2F4F7]', eyebrow: 'text-[#555E6D]' };

              return (
                <div
                  key={i}
                  className={`rounded-[16px] ${tone.wrap} p-6 flex flex-col justify-between gap-5`}
                >
                  <div className="space-y-1.5">
                    <div
                      className={`font-rawline font-bold text-[11px] tracking-[0.07em] uppercase ${tone.eyebrow}`}
                    >
                      {ex.category}
                    </div>
                    <h4 className="font-rawline font-bold text-[18px] text-[#071D41]">
                      {ex.title}
                    </h4>
                    <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551]">
                      {ex.body}
                    </p>
                  </div>

                  {i === 0 && (
                    <div className="rounded-[12px] bg-white p-6 flex items-center justify-center min-h-[132px]">
                      <button
                        type="button"
                        onClick={(e) => e.preventDefault()}
                        className="rounded-full bg-[#155BCB] text-white font-rawline font-semibold text-[15px] px-6 py-2.5 inline-flex items-center gap-2 shadow-xs"
                      >
                        <span>{ex.visualTexts?.[0] ?? 'Próximo'}</span>
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {i === 1 && (
                    <div className="rounded-[12px] bg-white p-4 min-h-[132px] flex items-center">
                      <div className="w-full space-y-2.5">
                        <div className="rounded-full border border-[#DFE1E2] bg-white flex items-center overflow-hidden shadow-xs">
                          <span className="flex-1 min-w-0 truncate px-3.5 py-1.5 font-rawline italic text-[10px] text-[#8D9297]">
                            Base, API, software público ou tipo de dado...
                          </span>
                          <span className="bg-[#155BCB] text-white font-rawline font-bold text-[10px] px-3.5 py-1.5 inline-flex items-center gap-1 shrink-0">
                            <Search className="w-3 h-3" />
                            Buscar
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 px-0.5">
                          {[
                            'Cases de IA',
                            'Modelos',
                            'Prompts',
                            'APIS',
                            'Guias',
                            'Frameworks',
                            'Eventos',
                          ].map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full bg-[#EDF5FF] px-2 py-0.5 font-rawline font-bold text-[9px] text-[#155BCB]"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#71767A]">
                              <SlidersHorizontal className="w-3 h-3 text-[#8D9297]" />
                              Filtros:
                            </span>
                            {[
                              'Capacidade Técnica',
                              'Tema Prioritário',
                              'Fase da Política',
                              'Maturidade',
                              'Órgão',
                            ].map((f) => (
                              <span
                                key={f}
                                className="inline-flex items-center gap-1 rounded-full border border-[#C6CACE] bg-white px-2 py-0.5 text-[9px] font-medium text-[#565C65]"
                              >
                                {f}
                                <ChevronDown className="w-2.5 h-2.5 text-[#8D9297]" />
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-[9px]">
                            <span className="font-bold text-[#155BCB] underline">
                              Limpar Filtros
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#8D9297]">
                              <LayoutGrid className="w-3 h-3" />
                              <ListFilter className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {i === 2 && (
                    <div className="rounded-[12px] bg-[#1351B4] p-4 sm:p-5 flex items-center justify-center">
                      <CardRecursoLibreSignExample />
                    </div>
                  )}

                  {i === 3 && (
                    <div className="rounded-[12px] bg-white p-4 sm:p-5 space-y-4 flex flex-col items-center justify-center min-h-[180px]">
                      <div className="w-full rounded-[4px] bg-[#1351B4] text-white px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <img
                            src="/assets/logo-brand-mark.svg"
                            alt=""
                            className="w-4 h-2.5 object-contain shrink-0"
                          />
                          <span className="font-rawline text-[8px] font-medium truncate">
                            Banco Brasileiro de Soluções em IA
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[8px] font-semibold">
                          <span>Início</span>
                          <span>Soluções</span>
                          <span>Recursos</span>
                          <span>Dados</span>
                          <span>Modelos</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="rounded-full bg-white text-[#1351B4] px-2 py-0.5 text-[8px] font-semibold">
                            + Submeter solução
                          </span>
                          <span className="rounded-full border border-white px-2 py-0.5 text-[8px] font-semibold">
                            Seja voluntário (a)
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-4">
                        <span className="inline-flex items-center gap-2 rounded-r-[8px] border-l-[3px] border-[#1351B4] bg-[#EDF5FF] px-4 py-2 font-rawline font-semibold text-[13px] text-[#1351B4]">
                          <Building2 className="w-4 h-4" />
                          <span>Início</span>
                        </span>
                        <span className="inline-flex items-center gap-2 px-4 py-2 font-rawline font-medium text-[13px] text-[#8D9297]">
                          <Building2 className="w-4 h-4" />
                          <span>Soluções</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {renderBlocoEditorial(s02Blocks[1])}
          <DocsTable headers={s02Matrix.headers} rows={s02Matrix.rows} />
          {renderBlocoEditorial(s02Blocks[2])}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {s02Rules.map((rule, rIdx) => {
              const rTone =
                rIdx === 0
                  ? { wrap: 'bg-[#EDF5FF]', tag: 'text-[#1351B4]' }
                  : rIdx === 1
                  ? { wrap: 'bg-[#E9F5EE]', tag: 'text-[#1A6A3E]' }
                  : { wrap: 'bg-[#F2F4F7]', tag: 'text-[#1351B4]' };
              return (
                <div
                  key={rIdx}
                  className={`rounded-[12px] ${rTone.wrap} p-5 space-y-2`}
                >
                  {rule.category && (
                    <div
                      className={`font-rawline font-bold text-[11px] tracking-[0.07em] uppercase ${rTone.tag}`}
                    >
                      {rule.category}
                    </div>
                  )}
                  <h4 className="font-rawline font-bold text-[17px] text-[#071D41]">
                    {rule.title}
                  </h4>
                  <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551]">
                    {rule.body}
                  </p>
                </div>
              );
            })}
          </div>
          {s02Refs && (
            <div className="rounded-[10px] border border-[#DFE1E2] bg-[#F8F8F8] px-4 py-3 font-rawline text-[13px] leading-[20px] text-[#565C65]">
              {s02Refs}
            </div>
          )}
        </section>
      )}

      {/* 03 · Cores e tokens semânticos */}
      {s03 && (
        <section className="py-6 border-b border-[#DFE1E2] space-y-6">
          <SubsectionHeader id={slugify(s03.n)} {...h03} />
          {h03.extra && (
            <div className="font-rawline font-bold text-[12px] tracking-[0.06em] uppercase text-[#565C65]">
              {h03.extra}
            </div>
          )}
          {renderBlocoEditorial(s03Blocks[0])}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s03PreviewNodes.map((p, idx) => {
              const isDark = /DARK/i.test(p[0] ?? '');
              return (
                <ExampleShowcaseCard key={idx}>
                  <div
                    className={`rounded-[12px] border p-5 space-y-3 ${
                      isDark
                        ? 'bg-[#13171F] border-[#252F3E] text-white'
                        : 'bg-[#FFFFFF] border-[#C5D4EB] text-[#071D41]'
                    }`}
                  >
                    <div
                      className={`font-rawline font-bold text-[11px] tracking-[0.08em] uppercase ${
                        isDark ? 'text-[#81AEFC]' : 'text-[#155BCB]'
                      }`}
                    >
                      {p[0]}
                    </div>
                    <div className="font-rawline font-bold text-[18px]">{p[1]}</div>
                    <p
                      className={`font-rawline text-[14px] ${
                        isDark ? 'text-[#E1E7F1]' : 'text-[#3D4551]'
                      }`}
                    >
                      {p[3]}
                    </p>
                    <div>
                      <span className="inline-flex items-center px-4 py-2 rounded-[20px] bg-[#155BCB] text-white font-semibold text-[13px]">
                        {p[2]}
                      </span>
                    </div>
                    <div
                      className={`pt-2 border-t text-[12px] font-mono whitespace-pre-line ${
                        isDark
                          ? 'border-[#252F3E] text-[#C5D4EB]'
                          : 'border-[#EDF5FF] text-[#565C65]'
                      }`}
                    >
                      {p[4]} · {p[5]}
                    </div>
                  </div>
                </ExampleShowcaseCard>
              );
            })}
          </div>

          {s03PreviewNote && (
            <CalloutCard title="Nota sobre a prévia" body={s03PreviewNote} tone="info" />
          )}

          {renderBlocoEditorial(s03Blocks[1])}
          <TokenCatalogTable headers={s03TableHeaders} groups={s03Groups} />
          {renderBlocoEditorial(s03Blocks[2])}
          <PerspectiveGrid items={s03Validation} cols={3} />
        </section>
      )}

      {/* 04 · Tipografia */}
      {s04 && (
        <section className="py-6 border-b border-[#DFE1E2] space-y-6">
          <SubsectionHeader id={slugify(s04.n)} {...h04} />
          {h04.extra && (
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-[8px] bg-[#EDF5FF] border border-[#C5D4EB] font-rawline font-bold text-[13px] text-[#071D41]">
              {h04.extra}
            </div>
          )}
          <TypographyTable headers={s04TypoTable.headers} rows={s04TypoTable.rows} />
          {s04Note && <CalloutCard title="Nota de nomenclatura" body={s04Note} />}
        </section>
      )}

      {/* 05 · Layout e responsividade */}
      {s05 && (
        <section className="py-6 border-b border-[#DFE1E2] space-y-6">
          <SubsectionHeader id={slugify(s05.n)} {...h05} />
          {h05.extra && (
            <div className="font-rawline font-bold text-[12px] tracking-[0.06em] uppercase text-[#565C65]">
              {h05.extra}
            </div>
          )}
          {s05StatusCards.length > 0 && (
            <PerspectiveGrid items={s05StatusCards} cols={3} />
          )}
          {renderBlocoEditorial(s05Blocks[0])}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {s05Modes.map((mode, i) => (
              <ExampleShowcaseCard key={i} title={mode.title}>
                <div className="rounded-[10px] border border-[#C5D4EB] bg-white p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-rawline font-bold text-[#1351B4]">
                    <span>{i === 0 ? 'Canvas Desktop · 1280 px' : 'Canvas Mobile · 420 px'}</span>
                    <span className="rounded bg-[#EDF5FF] px-2 py-0.5 text-[11px]">
                      {i === 0 ? 'Útil: 1152 px' : 'Útil: 372 px'}
                    </span>
                  </div>
                  <div className="rounded-[6px] border border-dashed border-[#155BCB] bg-[#EDF5FF]/60 p-3">
                    <div
                      className={`rounded-[4px] bg-white border border-[#C5D4EB] p-3 text-center font-mono text-[12px] text-[#071D41] whitespace-pre-line ${
                        i === 0 ? 'w-full' : 'max-w-[240px] mx-auto'
                      }`}
                    >
                      {mode.lines.join('\n\n')}
                    </div>
                  </div>
                </div>
              </ExampleShowcaseCard>
            ))}
          </div>

          {s05BreakpointNote && (
            <CalloutCard title="Nota sobre breakpoints" body={s05BreakpointNote} tone="warning" />
          )}
          {renderBlocoEditorial(s05Blocks[1])}
          <TokenCatalogTable headers={s05RespHeaders} groups={s05RespGroups} />
        </section>
      )}

      {/* 06 · Componentes BBSIA em Light e Dark */}
      {s06 && (
        <section className="py-6 space-y-6">
          <SubsectionHeader id={slugify(s06.n)} {...h06} />
          <ComponentSpecimens
            buttonSpecimen={{
              title: spBtn[0] ?? 'Botão · estado habilitado',
              lightLabel: spBtn[1] ?? 'LIGHT',
              lightBtn: spBtn[2] ?? 'Button',
              darkLabel: spBtn[3] ?? 'DARK',
              darkBtn: spBtn[4] ?? 'Button',
            }}
            filterSpecimen={{
              title: spFilter[0] ?? 'Ação de filtro · padrão',
              lightLabel: spFilter[1] ?? 'LIGHT',
              lightBtn: spFilter[2] ?? 'Limpar Filtros',
              darkLabel: spFilter[3] ?? 'DARK',
              darkBtn: spFilter[4] ?? 'Limpar Filtros',
            }}
            chipSpecimen={{
              title: spChip[0] ?? 'Chip de status · piloto',
              lightLabel: spChip[1] ?? 'LIGHT',
              lightChip: spChip[3] ?? 'Piloto',
              darkLabel: spChip[4] ?? 'DARK',
              darkChip: spChip[6] ?? 'Piloto',
            }}
            menuSpecimen={{
              title: spMenu[0] ?? 'Menu · soluções',
              lightLabel: spMenu[1] ?? 'LIGHT',
              lightText: spMenu[2] ?? 'Soluções',
              darkLabel: spMenu[4] ?? 'DARK',
              darkText: spMenu[5] ?? 'Soluções',
            }}
            cardSpecimen={{
              title: spCard[0] ?? 'Card · solução',
              lightLabel: spCard[1] ?? 'LIGHT',
              lightTag: spCard[2] ?? 'Solução',
              lightDesc: spCard[3] ?? '',
              darkLabel: spCard[4] ?? 'DARK',
              darkTag: spCard[5] ?? 'Solução',
              darkDesc: spCard[6] ?? '',
            }}
            bannerLight={{
              label: spBannerL[0] ?? 'Banner compacto / LIGHT',
              kicker: spBannerL[1] ?? 'Soluções Reutilizáveis',
              title: spBannerL[2] ?? 'Chatbots & Assistentes',
              desc: spBannerL[3] ?? '',
            }}
            bannerDark={{
              label: spBannerD[0] ?? 'Banner compacto / DARK',
              kicker: spBannerD[1] ?? 'Soluções Reutilizáveis',
              title: spBannerD[2] ?? 'Chatbots & Assistentes',
              desc: spBannerD[3] ?? '',
            }}
            headerLight={{
              label: spHeaderL[0] ?? 'Header / LIGHT',
              brand: spHeaderL[1] ?? 'Banco Brasileiro de Soluções em IA',
              nav: spHeaderL.slice(2, 7),
              cta1: spHeaderL[8] ?? 'Submeter solução',
              cta2: spHeaderL[9] ?? 'Seja voluntário (a)',
            }}
            headerDark={{
              label: spHeaderD[0] ?? 'Cabeçalho principal / DARK',
              brand: spHeaderD[1] ?? 'Banco Brasileiro de Soluções em IA',
              nav: spHeaderD.slice(2, 7),
              cta1: spHeaderD[8] ?? 'Submeter solução',
              cta2: spHeaderD[9] ?? 'Seja voluntário (a)',
            }}
            iconLabels={[
              spIcons[0] ?? 'ÍCONE LINEAR / LIGHT',
              spIcons[1] ?? 'ÍCONE LINEAR / DARK',
            ]}
          />
        </section>
      )}

      <ChapterNavFooter currentChapterId="design-system" onNavigate={onNavigate} />
    </article>
  );
};
