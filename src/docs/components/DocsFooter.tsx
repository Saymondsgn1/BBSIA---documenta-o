import React from 'react';
import { DOC_CHAPTERS } from '../data/navigation.ts';
import { stripNavNumber } from '../data/treeHelpers.ts';

interface DocsFooterProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onOpenPrototype: () => void;
}

export const DocsFooter: React.FC<DocsFooterProps> = ({ onNavigate, onOpenPrototype }) => {
  return (
    <footer className="w-full bg-[#071D41] text-white border-t-2 border-[#C6CACE] select-none">
      <div className="w-full flex flex-col items-center">
        {/* Top: Gov.br Logo */}
        <div className="w-full pt-[24px] px-[24px] lg:px-[40px] flex items-start">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] rounded"
          >
            <div className="h-[37px] w-[102px]">
              <img
                alt="Gov.br"
                className="w-full h-full object-contain pointer-events-none"
                src="/assets/govbr-logo.png"
              />
            </div>
          </button>
        </div>

        {/* Middle: 4 Columns adapted for Documentation */}
        <div className="w-full pt-[48px] px-[24px] sm:px-[48px] lg:px-[128px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {/* Col 1: CAPÍTULOS */}
            <div className="flex flex-col items-start">
              <p className="px-[8px] py-[8px] font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                CAPÍTULOS
              </p>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Início da documentação
              </button>
              {DOC_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onNavigate(ch.id)}
                  className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
                >
                  {stripNavNumber(ch.title)}
                </button>
              ))}
            </div>

            {/* Col 2: REFERÊNCIAS RÁPIDAS */}
            <div className="flex flex-col items-start">
              <p className="px-[8px] py-[8px] font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                REFERÊNCIAS RÁPIDAS
              </p>
              <button
                type="button"
                onClick={() => onNavigate('cap-06')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Componentes BBSIA e GOV.BR
              </button>
              <button
                type="button"
                onClick={() => onNavigate('design-system', '03-cores-e-tokens-semanticos')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Cores e tokens semânticos
              </button>
              <button
                type="button"
                onClick={() => onNavigate('design-system', '04-tipografia')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Tipografia Rawline
              </button>
              <button
                type="button"
                onClick={() => onNavigate('design-system', '06-componentes-bbsia-em-light-e-dark')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Componentes Light e Dark
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cap-04', '13-contrato-de-handoff-e-criterios-de-aceite')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Contrato de handoff
              </button>
            </div>

            {/* Col 3: DECISÕES & ATALHOS */}
            <div className="flex flex-col items-start">
              <p className="px-[8px] py-[8px] font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                DECISÕES E PROTÓTIPO
              </p>
              <button
                type="button"
                onClick={() => onNavigate('cap-01', '07-alinhamento-e-evolucao-do-escopo')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Alinhamento e evolução (01.07)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cap-02', '07-decisoes-e-proximos-ajustes')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Decisões de arquitetura (02.07)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cap-03', '10-pesquisa-e-decisoes-pendentes')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Lacunas de busca (03.10)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cap-04', '12-matriz-de-variacoes-e-decisoes-abertas')}
                className="px-[8px] py-[6px] text-left text-[14px] text-[#C5D4EB] hover:text-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Variações de telas (04.12)
              </button>
              <a
                href="https://bbsia.ibict.br/"
                target="_blank"
                rel="noreferrer"
                className="px-[8px] py-[6px] text-left text-[14px] text-white font-semibold underline decoration-white/60 hover:decoration-white transition-colors rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
              >
                Abrir protótipo interativo
              </a>
            </div>

            {/* Col 4: CONTATOS */}
            <div className="flex flex-col items-start">
              <p className="px-[8px] py-[8px] font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                CONTATOS
              </p>
              <div className="px-[8px] py-[6px]">
                <a
                  href="mailto:ia@enap.gov.br"
                  className="font-rawline text-[14px] text-[#C5D4EB] hover:text-white underline cursor-pointer rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
                >
                  ia@enap.gov.br
                </a>
              </div>
              <p className="px-[8px] py-[6px] font-rawline text-[12px] text-[#C5D4EB]/80 leading-relaxed">
                Parceria Ibict · CIIA · LIIA (Enap)
              </p>
            </div>
          </div>
        </div>

        {/* Secondary Info: Acesso à Informação */}
        <div className="w-full px-[24px] lg:px-[40px] py-[24px] flex justify-end">
          <div className="h-[48px] w-[114px]">
            <img
              alt="Acesso à Informação"
              className="w-full h-full object-contain pointer-events-none"
              src="/assets/acesso-informacao.png"
            />
          </div>
        </div>

        {/* Bottom License Row */}
        <div className="w-full relative border-t border-white/20 py-[14px] px-4 text-center">
          <p className="text-[11.67px] text-white font-rawline">
            Todo o conteúdo deste site está publicado sob a licença{' '}
            <a
              href="https://creativecommons.org/licenses/by-nd/3.0/deed.pt_BR"
              target="_blank"
              rel="noreferrer"
              className="underline text-white hover:text-blue-200 rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
            >
              Creative Commons Atribuição-SemDerivações 3.0 Não Adaptada
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
