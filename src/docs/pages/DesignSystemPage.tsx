import React from 'react';
import { Palette } from 'lucide-react';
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
  Em30SegundosCard,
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
  GovBrPaletteGrid,
  TypographyTable,
  ComponentSpecimens,
} from '../components/DocsSpecialBlocks.tsx';
import { SeloRow } from '../components/SeloBadge.tsx';

interface DesignSystemPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

function renderBlocoEditorial(node: { n: string; k?: DocNode[] }) {
  const strs = collectLeafStrings(node);
  // Check for inline Selo strings like "[ESSENCIAL]" or "[CONSULTA]"
  const inlineSelos = strs.filter((s) => /^\[(ESSENCIAL|IMPORTANTE|CONSULTA|OBSERVADO|PROPOSTO|A VALIDAR)\]$/i.test(s));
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

function parseSubsectionHeader(sub: { n: string; k?: DocNode[] }) {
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
  // [0]=Design system BBSIA, [1]=subtitle, [2..4]=tags

  const em30 = findChild(root, 'Em 30 segundos');
  const em30Strings = collectLeafStrings(em30);

  const indice = findChild(root, 'Índice visual');
  const tocLabels = collectLeafStrings(indice).slice(1);

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d{2}\s*·/.test(c.n)
  );

  const tocItems = tocLabels.map((lbl, idx) => ({
    id: subsections[idx] ? slugify(subsections[idx].n) : slugify(lbl),
    label: lbl,
  }));

  const [s01, s02, s03, s04, s05, s06, s07] = subsections;

  /* ---- S01 data ---- */
  const h01 = parseSubsectionHeader(s01);
  const s01Blocks = (s01.k ?? []).filter((c) => isNodeObj(c) && c.n === 'Bloco editorial').slice(1) as { n: string; k?: DocNode[] }[];
  const s01Layers = collectLeafStrings(findChild(s01, 'Linha de conteúdo 8')).filter((s) => s !== '→');
  const s01LayerSteps = [0, 3, 6, 9].map((i) => ({
    tag: s01Layers[i],
    title: s01Layers[i + 1] ?? '',
    desc: s01Layers[i + 2] ?? '',
  }));
  const s01Boundaries = ((findChild(s01, 'Linha de conteúdo 12')?.k ?? []) as DocNode[]).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });
  const s01PrinciplesWrap = (s01.k ?? []).filter((c) => isNodeObj(c) && c.n.startsWith('Conjunto de cards'))[0];
  const s01Principles: CardItem[] = [];
  if (isNodeObj(s01PrinciplesWrap) && Array.isArray(s01PrinciplesWrap.k)) {
    for (const row of s01PrinciplesWrap.k) {
      if (!isNodeObj(row) || !Array.isArray(row.k)) continue;
      for (const card of row.k) {
        const s = collectLeafStrings(card);
        s01Principles.push({
          category: s[0],
          title: s[1] ?? '',
          body: s[2] ?? '',
          footer: s[3],
        });
      }
    }
  }
  const s01CycleNodes = (findChild(s01, 'Linha de conteúdo 21')?.k ?? []).filter((c) => isNodeObj(c));
  const s01CycleSteps = s01CycleNodes.map((c) => {
    const s = collectLeafStrings(c);
    return { tag: s[0], title: s[1] ?? '', desc: s[2] ?? '' };
  });
  const s01CycleNote = (s01.k ?? []).find((c) => typeof c === 'string') as string | undefined;
  const s01ContractWrap = (s01.k ?? []).filter((c) => isNodeObj(c) && c.n.startsWith('Conjunto de cards'))[1];
  const s01Contract: CardItem[] = [];
  if (isNodeObj(s01ContractWrap) && Array.isArray(s01ContractWrap.k)) {
    for (const row of s01ContractWrap.k) {
      if (!isNodeObj(row) || !Array.isArray(row.k)) continue;
      for (const card of row.k) {
        const s = collectLeafStrings(card);
        s01Contract.push({ title: s[0] ?? '', body: s[1] ?? '' });
      }
    }
  }

  /* ---- S02 data ---- */
  const h02 = parseSubsectionHeader(s02);
  const s02Blocks = (s02.k ?? []).filter((c) => isNodeObj(c) && c.n === 'Bloco editorial').slice(1) as { n: string; k?: DocNode[] }[];
  const s02Levels = (findChild(s02, 'Linha de conteúdo 8')?.k ?? []).filter((c) => isNodeObj(c)).map((c) => {
    const s = collectLeafStrings(c);
    return { tag: s[0], title: s[1] ?? '', desc: s[2] ?? '' };
  });
  const s02Strings = (s02.k ?? []).filter((c): c is string => typeof c === 'string');
  const s02Inv = (findChild(s02, 'Linha de conteúdo 13')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });
  const s02ExWrap = findChild(s02, 'Conjunto de cards · intervalo 17') ?? findChild(s02, 'Conjunto de cards · intervalo 16');
  const s02Examples: CardItem[] = [];
  if (isNodeObj(s02ExWrap) && Array.isArray(s02ExWrap.k)) {
    for (const row of s02ExWrap.k) {
      if (!isNodeObj(row) || !Array.isArray(row.k)) continue;
      for (const card of row.k) {
        const s = collectLeafStrings(card);
        s02Examples.push({ category: s[0], title: s[1] ?? '', body: s[2] ?? '' });
      }
    }
  }
  const s02Matrix = parseMatrix(findChild(s02, 'Matriz de composição'));
  const s02Rules = (findChild(s02, 'Linha de conteúdo 26')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });

  /* ---- S03 data ---- */
  const h03 = parseSubsectionHeader(s03);
  const s03Blocks = (s03.k ?? []).filter((c) => isNodeObj(c) && c.n === 'Bloco editorial').slice(1) as { n: string; k?: DocNode[] }[];
  const s03PreviewNodes = (findChild(s03, 'Linha de conteúdo 8')?.k ?? []).map((c) => collectLeafStrings(c));
  const s03PreviewNote = (s03.k ?? []).find((c) => typeof c === 'string') as string | undefined;
  const s03TableNode = findChild(s03, 'Tabela completa de tokens');
  const s03TableHeaders = collectLeafStrings((s03TableNode?.k ?? [])[0]);
  const s03Groups: { groupName: string; countLabel: string; rows: { token: string; light: string; dark: string }[] }[] = [];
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
  const s03PaletteWrap = findChild(s03, 'Conjunto de cards · intervalo 16');
  const s03Palette: { name: string; hex: string }[] = [];
  if (isNodeObj(s03PaletteWrap) && Array.isArray(s03PaletteWrap.k)) {
    for (const row of s03PaletteWrap.k) {
      if (!isNodeObj(row) || !Array.isArray(row.k)) continue;
      for (const c of row.k) {
        const s = collectLeafStrings(c);
        s03Palette.push({ name: s[0] ?? '', hex: s[1] ?? '' });
      }
    }
  }
  const s03Validation = (findChild(s03, 'Linha de conteúdo 21')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });

  /* ---- S04 data ---- */
  const h04 = parseSubsectionHeader(s04);
  const s04TypoTable = parseMatrix(findChild(s04, 'Tabela tipográfica'));
  const s04Note = (s04.k ?? []).find((c) => typeof c === 'string') as string | undefined;

  /* ---- S05 data ---- */
  const h05 = parseSubsectionHeader(s05);
  const s05Blocks = (s05.k ?? []).filter((c) => isNodeObj(c) && c.n === 'Bloco editorial').slice(1) as { n: string; k?: DocNode[] }[];
  const s05Modes = (findChild(s05, 'Linha de conteúdo 9')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[0], body: s.slice(1).join('\n\n') } as CardItem;
  });
  const s05BreakpointNote = (s05.k ?? []).find((c) => typeof c === 'string') as string | undefined;
  const s05RespTable = findChild(s05, 'Tabela de medidas responsivas');
  const s05RespHeaders = collectLeafStrings((s05RespTable?.k ?? [])[0]);
  const s05RespGroups: { groupName: string; countLabel: string; rows: { token: string; light: string; dark: string }[] }[] = [];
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
  const s05Proposals = (findChild(s05, 'Linha de conteúdo 18')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });
  const s05CheckpointsWrap = findChild(s05, 'Conjunto de cards · intervalo 16');
  const s05Checkpoints: CardItem[] = [];
  if (isNodeObj(s05CheckpointsWrap) && Array.isArray(s05CheckpointsWrap.k)) {
    for (const c of s05CheckpointsWrap.k) {
      const s = collectLeafStrings(c);
      s05Checkpoints.push({ category: s[0], title: s[1] ?? '', body: s[2] ?? '' });
    }
  }
  const s05Handoff = (findChild(s05, 'Linha de conteúdo 27')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { category: s[0], title: s[1] ?? '', body: s[2] ?? '' } as CardItem;
  });

  /* ---- S06 data ---- */
  const h06 = parseSubsectionHeader(s06);
  const s06List = collectLeafStrings(findChild(s06, 'Amostras de componentes · intervalo 16'));
  const splitPipe = (raw: string) => raw.replace(/^\[|\]$/g, '').split(' | ').map((x) => x.trim());

  /* ---- S07 data ---- */
  const h07 = parseSubsectionHeader(s07);
  const s07StateRows = ['Linha estado Foco', 'Linha de conteúdo 4', 'Linha estado Pressionado', 'Linha de conteúdo 6']
    .map((n) => collectLeafStrings(findChild(s07, n)))
    .filter((r) => r.length > 0);
  const s07Checklist = collectLeafStrings(findChild(s07, 'Checklist acessibilidade'));
  const s07Note = (s07.k ?? []).find((c) => typeof c === 'string') as string | undefined;
  const s07Cards = (findChild(s07, 'Linha de conteúdo 9')?.k ?? []).map((c) => {
    const s = collectLeafStrings(c);
    return { title: s[0] ?? '', body: s.slice(1).join('\n') } as CardItem;
  });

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
        em30Node={
          em30 ? (
            <Em30SegundosCard
              title={em30Strings[0] ?? 'Em 30 segundos'}
              selos={[em30Strings[1] ?? 'ESSENCIAL']}
              bulletsText={em30Strings[2] ?? ''}
              footerText={em30Strings[3]}
              onOpenLegend={() => onNavigate('cap-01', 'como-ler-esta-documentacao')}
            />
          ) : undefined
        }
      />

      {/* 01 · Modelo, princípios e propriedade */}
      <section className="py-6 border-b border-[#DFE1E2] space-y-6">
        <SubsectionHeader id={slugify(s01.n)} {...h01} />
        {renderBlocoEditorial(s01Blocks[0])}
        <StepFlow steps={s01LayerSteps} />
        {renderBlocoEditorial(s01Blocks[1])}
        <PerspectiveGrid items={s01Boundaries} cols={2} />
        {renderBlocoEditorial(s01Blocks[2])}
        <PerspectiveGrid items={s01Principles} cols={3} />
        {renderBlocoEditorial(s01Blocks[3])}
        <StepFlow steps={s01CycleSteps} />
        {s01CycleNote && <CalloutCard title="Critério de pronto" body={s01CycleNote} tone="info" />}
        {renderBlocoEditorial(s01Blocks[4])}
        <PerspectiveGrid items={s01Contract} cols={3} />
      </section>

      {/* 02 · Composição do sistema */}
      <section className="py-6 border-b border-[#DFE1E2] space-y-6">
        <SubsectionHeader id={slugify(s02.n)} {...h02} lead={h02.lead} />
        {h02.extra && (
          <div className="font-rawline font-bold text-[12px] tracking-[0.06em] uppercase text-[#565C65]">
            {h02.extra}
          </div>
        )}
        {renderBlocoEditorial(s02Blocks[0])}
        <StepFlow steps={s02Levels} />
        {s02Strings[0] && <CalloutCard title="Regra de composição" body={s02Strings[0]} tone="info" />}
        {renderBlocoEditorial(s02Blocks[1])}
        <PerspectiveGrid items={s02Inv} cols={3} />
        {renderBlocoEditorial(s02Blocks[2])}
        <PerspectiveGrid items={s02Examples} cols={2} />
        {renderBlocoEditorial(s02Blocks[3])}
        <DocsTable headers={s02Matrix.headers} rows={s02Matrix.rows} />
        {renderBlocoEditorial(s02Blocks[4])}
        <PerspectiveGrid items={s02Rules} cols={3} />
        {s02Strings[1] && (
          <p className="font-rawline text-[14px] text-[#565C65] bg-[#F8F8F8] border border-[#DFE1E2] rounded-[10px] p-4">
            {s02Strings[1]}
          </p>
        )}
      </section>

      {/* 03 · Cores e tokens semânticos */}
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
              <div
                key={idx}
                className={`rounded-[12px] border p-5 space-y-3 ${
                  isDark ? 'bg-[#13171F] border-[#252F3E] text-white' : 'bg-[#FFFFFF] border-[#C5D4EB] text-[#071D41]'
                }`}
              >
                <div className={`font-rawline font-bold text-[11px] tracking-[0.08em] uppercase ${isDark ? 'text-[#81AEFC]' : 'text-[#155BCB]'}`}>
                  {p[0]}
                </div>
                <div className="font-rawline font-bold text-[18px]">{p[1]}</div>
                <p className={`font-rawline text-[14px] ${isDark ? 'text-[#E1E7F1]' : 'text-[#3D4551]'}`}>{p[3]}</p>
                <div>
                  <span className="inline-flex items-center px-4 py-2 rounded-[20px] bg-[#155BCB] text-white font-semibold text-[13px]">
                    {p[2]}
                  </span>
                </div>
                <div className={`pt-2 border-t text-[12px] font-mono whitespace-pre-line ${isDark ? 'border-[#252F3E] text-[#C5D4EB]' : 'border-[#EDF5FF] text-[#565C65]'}`}>
                  {p[4]} · {p[5]}
                </div>
              </div>
            );
          })}
        </div>
        {s03PreviewNote && (
          <p className="font-rawline text-[14px] text-[#3D4551] bg-[#EDF5FF]/60 border border-[#C5D4EB] rounded-[10px] px-4 py-3">
            {s03PreviewNote}
          </p>
        )}
        {renderBlocoEditorial(s03Blocks[1])}
        <TokenCatalogTable headers={s03TableHeaders} groups={s03Groups} />
        {renderBlocoEditorial(s03Blocks[2])}
        <GovBrPaletteGrid items={s03Palette} />
        {renderBlocoEditorial(s03Blocks[3])}
        <PerspectiveGrid items={s03Validation} cols={3} />
      </section>

      {/* 04 · Tipografia */}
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

      {/* 05 · Layout e responsividade */}
      <section className="py-6 border-b border-[#DFE1E2] space-y-6">
        <SubsectionHeader id={slugify(s05.n)} {...h05} />
        {h05.extra && (
          <div className="font-rawline font-bold text-[12px] tracking-[0.06em] uppercase text-[#565C65]">
            {h05.extra}
          </div>
        )}
        {renderBlocoEditorial(s05Blocks[0])}
        <PerspectiveGrid items={s05Modes} cols={2} />
        {s05BreakpointNote && <CalloutCard title="Atenção" body={s05BreakpointNote} tone="warning" />}
        {renderBlocoEditorial(s05Blocks[1])}
        <TokenCatalogTable headers={s05RespHeaders} groups={s05RespGroups} />
        {renderBlocoEditorial(s05Blocks[2])}
        <PerspectiveGrid items={s05Proposals} cols={3} />
        {renderBlocoEditorial(s05Blocks[3])}
        <PerspectiveGrid items={s05Checkpoints} cols={4} />
        {renderBlocoEditorial(s05Blocks[4])}
        <PerspectiveGrid items={s05Handoff} cols={3} />
      </section>

      {/* 06 · Componentes BBSIA em Light e Dark */}
      <section className="py-6 border-b border-[#DFE1E2] space-y-6">
        <SubsectionHeader id={slugify(s06.n)} {...h06} />
        <ComponentSpecimens
          buttonSpecimen={{
            title: s06List[0],
            lightLabel: s06List[1],
            lightBtn: splitPipe(s06List[2])[0] ?? 'Button',
            darkLabel: s06List[3],
            darkBtn: splitPipe(s06List[4])[0] ?? 'Button',
          }}
          filterSpecimen={{
            title: s06List[5],
            lightLabel: s06List[6],
            lightBtn: splitPipe(s06List[7])[0] ?? 'Limpar Filtros',
            darkLabel: s06List[8],
            darkBtn: splitPipe(s06List[9])[0] ?? 'Limpar Filtros',
          }}
          chipSpecimen={{
            title: s06List[10],
            lightLabel: s06List[11],
            lightChip: splitPipe(s06List[12])[1] ?? 'Piloto',
            darkLabel: s06List[13],
            darkChip: splitPipe(s06List[14])[1] ?? 'Piloto',
          }}
          menuSpecimen={{
            title: s06List[15],
            lightLabel: s06List[16],
            lightText: splitPipe(s06List[17])[0] ?? 'Soluções',
            darkLabel: s06List[18],
            darkText: splitPipe(s06List[19])[0] ?? 'Soluções',
          }}
          cardSpecimen={{
            title: s06List[20],
            lightLabel: s06List[21],
            lightTag: splitPipe(s06List[22])[0] ?? '',
            lightDesc: splitPipe(s06List[22])[1] ?? '',
            darkLabel: s06List[23],
            darkTag: splitPipe(s06List[24])[0] ?? '',
            darkDesc: splitPipe(s06List[24])[1] ?? '',
          }}
          bannerLight={{
            label: s06List[25],
            kicker: splitPipe(s06List[26])[0] ?? '',
            title: splitPipe(s06List[26])[1] ?? '',
            desc: splitPipe(s06List[26])[2] ?? '',
          }}
          bannerDark={{
            label: s06List[27],
            kicker: splitPipe(s06List[28])[0] ?? '',
            title: splitPipe(s06List[28])[1] ?? '',
            desc: splitPipe(s06List[28])[2] ?? '',
          }}
          headerLight={{
            label: s06List[29],
            brand: splitPipe(s06List[30])[0] ?? '',
            nav: splitPipe(s06List[30]).slice(1, 6),
            cta1: splitPipe(s06List[30])[7] ?? '',
            cta2: splitPipe(s06List[30])[8] ?? '',
          }}
          headerDark={{
            label: s06List[31],
            brand: splitPipe(s06List[32])[0] ?? '',
            nav: splitPipe(s06List[32]).slice(1, 6),
            cta1: splitPipe(s06List[32])[7] ?? '',
            cta2: splitPipe(s06List[32])[8] ?? '',
          }}
          iconLabels={[s06List[33] ?? 'ÍCONE LINEAR / LIGHT', s06List[34] ?? 'ÍCONE LINEAR / DARK']}
        />
      </section>

      {/* 07 · Estados, acessibilidade e conteúdo */}
      <section className="py-6 space-y-6">
        <SubsectionHeader id={slugify(s07.n)} {...h07} />
        <DocsTable headers={['Estado', 'Valores / disponibilidade', 'Orientação']} rows={s07StateRows} />
        {s07Checklist.length >= 2 && (
          <CalloutCard title={s07Checklist[0]} body={s07Checklist.slice(1).join(' ')} tone="info" />
        )}
        {s07Note && <CalloutCard title="Dívida de nomenclatura" body={s07Note} tone="warning" />}
        <PerspectiveGrid items={s07Cards} cols={2} />
      </section>

      <ChapterNavFooter currentChapterId="design-system" onNavigate={onNavigate} />
    </article>
  );
};
