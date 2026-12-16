import React from 'react';
import { ArrowRight, BookOpen, Layers, AlertTriangle, ExternalLink } from 'lucide-react';
import ch2Raw from '../data/ch2.json';
import { DOC_CHAPTERS } from '../data/navigation.ts';
import { SeloBadge, SeloRow } from '../components/SeloBadge.tsx';
import { DocNode, findChild, collectLeafStrings, isNodeObj, stripNavNumber } from '../data/treeHelpers.ts';

interface DocsHomePageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onOpenPrototype: () => void;
}

const CHAPTER_DESCRIPTIONS: Record<string, { desc: string; badges: string[] }> = {
  'cap-01': {
    desc: 'Contexto, públicos, escopo completo de uso, acervo atualizado (14/12/2026), limites e governança do BBSIA.',
    badges: ['ESSENCIAL', 'OBSERVADO', 'PROPOSTO'],
  },
  'cap-02': {
    desc: 'Mapa do portal, camadas de orientação, fluxos de descoberta e participação e critérios de acessibilidade.',
    badges: ['ESSENCIAL', 'OBSERVADO', 'PROPOSTO'],
  },
  'cap-03': {
    desc: 'Superfícies de busca, fluxos F01–F09, filtros, anatomia de cartões/fichas e estados.',
    badges: ['ESSENCIAL', 'OBSERVADO', 'A VALIDAR'],
  },
  'design-system': {
    desc: 'Fundamentos GOV.BR + BBSIA, 49 tokens semânticos Light/Dark, tipografia Rawline e espécimes.',
    badges: ['ESSENCIAL', 'CONSULTA', 'OBSERVADO'],
  },
  'cap-04': {
    desc: 'Leitura do handoff de telas, variações em aberto, riscos de conteúdo, mascotes e contrato de aceite.',
    badges: ['OBSERVADO', 'PROPOSTO', 'A VALIDAR'],
  },
  'cap-06': {
    desc: 'Referências do GOV.BR V3, adaptações do BBSIA, pranchas comparativas claro/escuro e variantes novas.',
    badges: ['OBSERVADO', 'PROPOSTO'],
  },
};

const P1_HIGHLIGHTS = [
  {
    chapterId: 'cap-01',
    sectionId: '04-acervo-limites-e-governanca',
    tag: 'Produto, públicos e escopo',
    title: 'Acervo atualizado (14/12/2026), limites de responsabilidade e governança',
  },
  {
    chapterId: 'cap-02',
    sectionId: '04-acessibilidade-e-criterios-propostos',
    tag: 'Arquitetura e navegação',
    title: 'Critérios de acessibilidade, retorno contextual e validação dos fluxos',
  },
  {
    chapterId: 'cap-03',
    sectionId: '10-pesquisa-e-decisoes-pendentes',
    tag: 'Busca, catálogo e detalhes',
    title: 'Escopo da busca na Home, filtros do catálogo, detalhe e dados faltantes',
  },
  {
    chapterId: 'cap-04',
    sectionId: '12-matriz-de-variacoes-e-decisoes-abertas',
    tag: 'Telas e decisões de design',
    title: 'Vocabulário herdado, saneamento das fichas e alinhamento de privacidade',
  },
];

export const DocsHomePage: React.FC<DocsHomePageProps> = ({ onNavigate, onOpenPrototype: _onOpenPrototype }) => {
  // Pull verbatim "Como ler" legend items from ch2.json ("Preparação do PDF - versão final")
  const aberturaWrap = findChild(ch2Raw as DocNode, 'Abertura, legenda e índice');
  const comoLerNode = findChild(aberturaWrap, 'Como ler');
  const legendItems = (comoLerNode?.k ?? [])
    .filter((x) => isNodeObj(x))
    .map((x) => {
      const strs = collectLeafStrings(x);
      return { label: strs[0] ?? x.n, desc: strs[1] ?? '' };
    });

  return (
    <div className="space-y-10">
      {/* Hero Banner (aligned to Figma Síntese / Banner 3 pattern) */}
      <section className="rounded-[8px] bg-[#EDF5FF] p-6 sm:p-[32px] flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
        <div className="shrink-0 flex justify-center">
          <img
            src="/docs-assets/arara-cap01.png"
            alt="Ilustração da Arara do BBSIA"
            className="w-full max-w-[300px] lg:w-[340px] h-auto object-contain"
          />
        </div>
        <div className="space-y-4 flex-1 min-w-0">
          <div className="inline-flex items-center gap-2 text-[#155BCB] font-rawline font-bold text-[12px] tracking-[0.08em] uppercase">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Documentação oficial · Revisão editorial</span>
          </div>
          <h1 className="font-rawline font-bold text-[30px] sm:text-[36px] leading-[1.2] text-[#1351B4]">
            Documentação do Banco Brasileiro de Soluções de IA
          </h1>
          <p className="font-rawline font-medium text-[16px] sm:text-[17px] leading-[26px] text-[#071D41]">
            Base de alinhamento entre produto, UX, conteúdo e engenharia. Reúne a leitura do portal publicado, arquitetura de navegação, fluxos de descoberta, Design System e decisões de handoff das telas.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('cap-01')}
              className="bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[15px] px-5 h-[42px] rounded-[21px] inline-flex items-center gap-2 shadow-sm transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <span>Começar a leitura</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('design-system')}
              className="bg-white hover:bg-[#1351B4]/[0.08] active:bg-[#1351B4]/[0.16] text-[#1351B4] border border-[#1351B4] font-rawline font-semibold text-[15px] px-5 h-[42px] rounded-[21px] inline-flex items-center gap-2 transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <Layers className="w-4 h-4" />
              <span>Explorar Design System</span>
            </button>
            <a
              href="https://bbsia.ibict.br/"
              target="_blank"
              rel="noreferrer"
              className="text-[#1351B4] hover:underline font-rawline font-semibold text-[14px] px-2 h-[42px] inline-flex items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] rounded-[4px]"
            >
              <span>Ver protótipo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Editorial Classification Legend (verbatim from Como ler in ch2.json) */}
      {legendItems.length > 0 && (
        <section
          aria-label="Como ler esta documentação"
          className="rounded-[12px] bg-[#EDF5FF] p-6 space-y-4"
        >
          <h2 className="font-rawline font-bold text-[20px] leading-[28px] text-[#071D41]">
            Como ler esta documentação
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {legendItems.map((item) => (
              <div key={item.label} className="space-y-2">
                <SeloBadge label={item.label} />
                <p className="font-rawline font-medium text-[14px] leading-[21px] text-[#071D41]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Chapters Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-rawline font-bold text-[24px] text-[#071D41]">
            Capítulos da documentação
          </h2>
          <span className="font-rawline text-[13px] font-semibold text-[#565C65]">
            {DOC_CHAPTERS.length} capítulos · {DOC_CHAPTERS.reduce((acc, c) => acc + c.subsections.length, 0)} subseções
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DOC_CHAPTERS.map((ch) => {
            const meta = CHAPTER_DESCRIPTIONS[ch.id];
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className="text-left rounded-[12px] border border-[#C5D4EB] bg-white hover:border-[#1351B4] hover:shadow-md transition-all p-5 flex flex-col justify-between gap-4 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-rawline font-bold text-[11px] tracking-[0.07em] uppercase text-[#565C65]">
                      {ch.revision}
                    </span>
                    <span className="font-rawline font-semibold text-[12px] text-[#155BCB]">
                      {ch.subsections.length} seções
                    </span>
                  </div>
                  <SeloRow selos={meta?.badges} />
                  <h3 className="font-rawline font-bold text-[20px] text-[#071D41] group-hover:text-[#1351B4] transition-colors">
                    {stripNavNumber(ch.title)}
                  </h3>
                  <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551]">
                    {meta?.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 font-rawline font-semibold text-[14px] text-[#155BCB]">
                  <span>Ler capítulo</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* P1 Open Decisions Shortcuts */}
      <section className="rounded-[12px] border border-[#DFE1E2] bg-[#FCFCFC] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-[#B50909]" />
          <h2 className="font-rawline font-bold text-[20px] text-[#071D41]">
            Atalhos para decisões P1 em aberto
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {P1_HIGHLIGHTS.map((item) => (
            <button
              key={item.chapterId}
              type="button"
              onClick={() => onNavigate(item.chapterId, item.sectionId)}
              className="text-left rounded-[10px] border border-[#DFE1E2] bg-white hover:border-[#1351B4] hover:bg-[#1351B4]/[0.04] active:bg-[#1351B4]/[0.10] p-4 space-y-1.5 transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <div className="flex items-center gap-1.5 font-rawline font-bold text-[12px] uppercase">
                <span className="text-[#B50909]">P1 ·</span>
                <span className="text-[#155BCB]">{item.tag}</span>
              </div>
              <div className="font-rawline font-semibold text-[14px] text-[#071D41]">
                {item.title}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
