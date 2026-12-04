import React from 'react';
import { Menu, ExternalLink } from 'lucide-react';
import { DOC_CHAPTERS } from '../data/navigation.ts';

interface DocsHeaderProps {
  activeChapterId: string;
  sidebarOpenMobile: boolean;
  onToggleMobileSidebar: () => void;
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onOpenPrototype: () => void;
}

const SHORT_LABELS: Record<string, string> = {
  'cap-01': 'Produto',
  'cap-02': 'Arquitetura',
  'cap-03': 'Busca',
  'design-system': 'Design System',
  'cap-04': 'Telas',
  'cap-06': 'Componentes',
};

export const DocsHeader: React.FC<DocsHeaderProps> = ({
  activeChapterId,
  sidebarOpenMobile,
  onToggleMobileSidebar,
  onNavigate,
  onOpenPrototype,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#1351B4] text-white shadow-sm select-none">
      <div className="w-full px-[24px] lg:px-[40px] py-[17px] h-[74px] flex items-center justify-between gap-4">
        {/* Left: Mobile drawer trigger + Brand */}
        <div className="flex items-center gap-[16px] min-w-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            aria-label={sidebarOpenMobile ? 'Fechar menu lateral' : 'Abrir menu lateral'}
            aria-expanded={sidebarOpenMobile}
            className="lg:hidden w-[40px] h-[40px] rounded-[4px] flex items-center justify-center text-white hover:bg-white/[0.16] active:bg-white/[0.32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] focus-visible:outline-offset-2 transition-colors duration-75 shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-[16px] text-left group min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] focus-visible:outline-offset-2 rounded-[4px] py-1"
          >
            <span className="h-[18px] w-[29.25px] shrink-0 block">
              <img
                alt="Logo BBSIA"
                className="block w-full h-full object-contain"
                src="/assets/logo-brand-mark.svg"
              />
            </span>
            <span className="font-rawline font-medium text-[12px] sm:text-[13px] leading-tight text-white truncate">
              Banco Brasileiro de Soluções em IA{' '}
              <span className="hidden sm:inline font-bold">- Documentação</span>
            </span>
          </button>
        </div>

        {/* Center: Quick chapter links on wide screens (matching bank Bar-header underline & Gov.br states) */}
        <nav aria-label="Capítulos da documentação" className="hidden xl:flex items-center gap-[24px]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`font-rawline font-semibold text-[16px] rounded-[4px] px-1 py-1 transition-colors duration-75 whitespace-nowrap underline-offset-[6px] decoration-2 decoration-white hover:underline hover:text-white active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] focus-visible:outline-offset-2 ${
              activeChapterId === 'home'
                ? 'text-white underline'
                : 'text-[#FCFCFC]'
            }`}
          >
            Início
          </button>
          {DOC_CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(ch.id)}
              className={`font-rawline font-semibold text-[16px] rounded-[4px] px-1 py-1 transition-colors duration-75 whitespace-nowrap underline-offset-[6px] decoration-2 decoration-white hover:underline hover:text-white active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] focus-visible:outline-offset-2 ${
                activeChapterId === ch.id
                  ? 'text-white underline'
                  : 'text-[#FCFCFC]'
              }`}
            >
              {SHORT_LABELS[ch.id] ?? ch.title}
            </button>
          ))}
        </nav>

        {/* Right: External link to BBSIA prototype/portal */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://bbsia.ibict.br/"
            target="_blank"
            rel="noreferrer"
            className="bg-white text-[#1351B4] hover:bg-[#D4E5FF] active:bg-[#ADCDFF] font-rawline font-semibold text-[14px] sm:text-[15px] h-[39px] px-[22px] rounded-[20px] inline-flex items-center gap-1.5 shadow-sm transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFBE2E] focus-visible:outline-offset-2"
          >
            <span>Ver protótipo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
