import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUp, ChevronRight, Home } from 'lucide-react';
import { DOC_CHAPTERS } from './data/navigation.ts';
import { stripNavNumber } from './data/treeHelpers.ts';
import { DocsHeader } from './components/DocsHeader.tsx';
import { DocsSidebar } from './components/DocsSidebar.tsx';
import { DocsFooter } from './components/DocsFooter.tsx';
import { DocsHomePage } from './pages/DocsHomePage.tsx';
import { Chapter01Page } from './pages/Chapter01Page.tsx';
import { Chapter02Page } from './pages/Chapter02Page.tsx';
import { Chapter03Page } from './pages/Chapter03Page.tsx';
import { DesignSystemPage } from './pages/DesignSystemPage.tsx';
import { Chapter04Page } from './pages/Chapter04Page.tsx';
import { Chapter06Page } from './pages/Chapter06Page.tsx';

interface DocsAppProps {
  onOpenPrototype: () => void;
}

const VALID_CHAPTERS = new Set(['home', 'cap-01', 'cap-02', 'cap-03', 'design-system', 'cap-04', 'cap-06']);

function parseHash(): { chapterId: string; sectionId?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { chapterId: 'home' };
  const [ch, sec] = raw.split('/');
  if (VALID_CHAPTERS.has(ch)) return { chapterId: ch, sectionId: sec || undefined };
  return { chapterId: 'home' };
}

export const DocsApp: React.FC<DocsAppProps> = ({ onOpenPrototype }) => {
  const initial = parseHash();
  const [activeChapterId, setActiveChapterId] = useState<string>(initial.chapterId);
  const [activeSectionId, setActiveSectionId] = useState<string>(initial.sectionId ?? '');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  const scrollToAnchor = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigate = useCallback(
    (chapterId: string, sectionId?: string) => {
      const targetCh = VALID_CHAPTERS.has(chapterId) ? chapterId : 'home';
      const newHash = sectionId ? `#${targetCh}/${sectionId}` : `#${targetCh}`;
      if (window.location.hash !== newHash) {
        window.history.pushState(null, '', newHash);
      }

      if (targetCh === activeChapterId) {
        if (sectionId) {
          scrollToAnchor(sectionId);
        } else {
          setActiveSectionId('');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      setActiveChapterId(targetCh);
      setActiveSectionId(sectionId ?? '');
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeChapterId, scrollToAnchor]
  );

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveChapterId(parsed.chapterId);
      setActiveSectionId(parsed.sectionId ?? '');
      if (parsed.sectionId) {
        setTimeout(() => {
          document.getElementById(parsed.sectionId!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scrollspy for active subsection in sidebar
  useEffect(() => {
    const ch = DOC_CHAPTERS.find((c) => c.id === activeChapterId);
    if (!ch) return;

    const elements = ch.subsections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => !!el);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [activeChapterId]);

  // Show back-to-top button on scroll
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeChapter = DOC_CHAPTERS.find((c) => c.id === activeChapterId);

  const renderPage = () => {
    switch (activeChapterId) {
      case 'cap-01':
        return (
          <Chapter01Page
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('cap-01', sec)}
            onOpenPrototype={onOpenPrototype}
          />
        );
      case 'cap-02':
        return (
          <Chapter02Page
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('cap-02', sec)}
          />
        );
      case 'cap-03':
        return (
          <Chapter03Page
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('cap-03', sec)}
          />
        );
      case 'design-system':
        return (
          <DesignSystemPage
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('design-system', sec)}
          />
        );
      case 'cap-04':
        return (
          <Chapter04Page
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('cap-04', sec)}
          />
        );
      case 'cap-06':
        return (
          <Chapter06Page
            onNavigate={handleNavigate}
            onJumpToSection={(sec) => handleNavigate('cap-06', sec)}
          />
        );
      default:
        return <DocsHomePage onNavigate={handleNavigate} onOpenPrototype={onOpenPrototype} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071D41]">
      {/* Skip Link (Acessibilidade DS 07 / 02.06) */}
      <a
        href="#docs-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:text-[#1351B4] focus:border-2 focus:border-[#1351B4] focus:shadow-lg focus:font-bold focus:px-4 focus:py-2 focus:rounded-[4px]"
      >
        Ir para o conteúdo principal
      </a>

      <DocsHeader
        activeChapterId={activeChapterId}
        sidebarOpenMobile={mobileSidebarOpen}
        onToggleMobileSidebar={() => setMobileSidebarOpen((v) => !v)}
        onNavigate={handleNavigate}
        onOpenPrototype={onOpenPrototype}
      />

      {/* Main shell: Sidebar + Content (flush-left sidebar, fluid content to padding) */}
      <div className="flex-1 w-full flex items-stretch">
        <DocsSidebar
          activeChapterId={activeChapterId}
          activeSectionId={activeSectionId}
          mobileOpen={mobileSidebarOpen}
          desktopCollapsed={desktopSidebarCollapsed}
          onToggleDesktopSidebar={() => setDesktopSidebarCollapsed((v) => !v)}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onNavigate={handleNavigate}
        />

        <main
          id="docs-main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 px-[24px] lg:px-[40px] pt-[24px] lg:pt-[32px] pb-[48px] lg:pb-[80px] focus:outline-none"
        >
          <div className="max-w-[1280px] mx-auto w-full">
            {/* Breadcrumb aligned with https://bancobrasileiro.ia.br */}
            {activeChapter && (
              <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[13px] font-rawline font-medium text-[#555E6D]">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  aria-label="Início"
                  className="text-[#1351B4] hover:text-[#0C326F] transition-colors flex items-center cursor-pointer rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
                >
                  <Home className="w-4 h-4" />
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#CCCCCC] shrink-0" />
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="text-[#1351B4] hover:underline transition-colors cursor-pointer rounded-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
                >
                  Documentação
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#CCCCCC] shrink-0" />
                <span className="text-[#1351B4] font-semibold truncate max-w-[360px]">{stripNavNumber(activeChapter.title)}</span>
              </nav>
            )}

            <div className="w-full">{renderPage()}</div>
          </div>
        </main>
      </div>

      <DocsFooter onNavigate={handleNavigate} onOpenPrototype={onOpenPrototype} />

      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#155BCB] hover:bg-[#1351B4] text-white shadow-lg flex items-center justify-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
