import React from 'react';
import { ArrowRight, BookOpen, Layers, ExternalLink } from 'lucide-react';
import { DOC_CHAPTERS } from '../data/navigation.ts';
import { SeloRow } from '../components/SeloBadge.tsx';
import { stripNavNumber } from '../data/treeHelpers.ts';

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
    desc: 'Superfícies de busca, lista ao detalhe, consulta a recursos, filtros e jornada do usuário.',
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

export const DocsHomePage: React.FC<DocsHomePageProps> = ({ onNavigate, onOpenPrototype: _onOpenPrototype }) => {
  return (
    <div className="space-y-10">
      {/* Hero Banner aligned to https://bancobrasileiro.ia.br */}
      <section className="relative w-full overflow-hidden rounded-[20px] bg-gradient-to-r from-[#EFF5FD] via-[#E9F2FC] to-[#E2EDFA] border border-[#DCE7F6] shadow-[0_2px_12px_rgba(0,0,0,0.03)] min-h-[188px] flex items-stretch">
        <div className="flex flex-1 min-w-0 items-start self-center gap-4 sm:gap-5 px-6 sm:px-8 lg:px-9 py-6">
          <div
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_4px_14px_rgba(19,81,180,0.08)] border border-blue-50/80 flex items-center justify-center text-[#1351B4] shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="space-y-3 flex-1 min-w-0 max-w-[760px]">
            <div className="font-rawline font-bold text-[11px] sm:text-[12px] leading-tight uppercase tracking-[0.06em] text-[#555E6D]">
              Documentação oficial · Revisão editorial
            </div>
            <h1 className="font-rawline font-bold text-[24px] sm:text-[28px] lg:text-[30px] leading-[1.2] text-[#1351B4]">
              Documentação do Banco Brasileiro de Soluções de IA
            </h1>
            <p className="font-rawline font-medium text-[13px] sm:text-[14px] leading-[1.6] text-[#555E6D]">
              Base de alinhamento entre produto, UX, conteúdo e engenharia. Reúne a leitura do portal publicado, arquitetura de navegação, fluxos de descoberta, Design System e decisões de handoff das telas.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('cap-01')}
                className="bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[13px] sm:text-[14px] px-5 py-2 rounded-full inline-flex items-center gap-2 shadow-sm transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                <span>Começar a leitura</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('design-system')}
                className="bg-white hover:bg-[#1351B4] text-[#1351B4] hover:text-white border border-[#1351B4] font-rawline font-semibold text-[13px] sm:text-[14px] px-4 py-2 rounded-full inline-flex items-center gap-2 transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                <Layers className="w-4 h-4" />
                <span>Explorar Design System</span>
              </button>
              <a
                href="https://bancobrasileiro.ia.br/"
                target="_blank"
                rel="noreferrer"
                className="text-[#1351B4] hover:underline font-rawline font-semibold text-[13px] sm:text-[14px] px-2 py-2 inline-flex items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] rounded-[4px]"
              >
                <span>Site do BBSIA</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
        <div className="hidden md:flex shrink-0 w-[210px] lg:w-[260px] justify-end items-end pr-4 lg:pr-6 pointer-events-none select-none">
          <img
            src="/docs-assets/arara-cap01.png"
            alt="Ilustração da Arara do BBSIA"
            className="max-h-[195px] lg:max-h-[210px] w-auto object-contain object-right-bottom"
          />
        </div>
      </section>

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
    </div>
  );
};
