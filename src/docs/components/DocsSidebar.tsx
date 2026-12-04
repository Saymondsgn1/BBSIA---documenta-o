import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  Compass,
  Network,
  Search,
  Palette,
  LayoutGrid,
  Blocks,
  ChevronDown,
  ChevronUp,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { DOC_CHAPTERS, DOC_SEARCH_INDEX } from '../data/navigation.ts';
import { stripNavNumber } from '../data/treeHelpers.ts';

interface DocsSidebarProps {
  activeChapterId: string;
  activeSectionId: string;
  mobileOpen: boolean;
  desktopCollapsed: boolean;
  onToggleDesktopSidebar: () => void;
  onCloseMobile: () => void;
  onNavigate: (chapterId: string, sectionId?: string) => void;
}

const CHAPTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'cap-01': Compass,
  'cap-02': Network,
  'cap-03': Search,
  'design-system': Palette,
  'cap-04': LayoutGrid,
  'cap-06': Blocks,
};

function normalizeQuery(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildSnippet(text: string, query: string): string {
  const normText = normalizeQuery(text);
  const normQ = normalizeQuery(query);
  const idx = normText.indexOf(normQ);
  if (idx === -1) return text.slice(0, 110) + (text.length > 110 ? '…' : '');
  const start = Math.max(0, idx - 35);
  const end = Math.min(text.length, idx + query.length + 75);
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

export const DocsSidebar: React.FC<DocsSidebarProps> = ({
  activeChapterId,
  activeSectionId,
  mobileOpen,
  desktopCollapsed,
  onToggleDesktopSidebar,
  onCloseMobile,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [focusSearchPending, setFocusSearchPending] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const ch of DOC_CHAPTERS) {
      initial[ch.id] = ch.id === activeChapterId || activeChapterId === 'home';
    }
    return initial;
  });

  useEffect(() => {
    if (activeChapterId !== 'home') {
      setExpanded((prev) => ({ ...prev, [activeChapterId]: true }));
    }
  }, [activeChapterId]);

  useEffect(() => {
    if (!desktopCollapsed && focusSearchPending) {
      searchInputRef.current?.focus();
      setFocusSearchPending(false);
    }
  }, [desktopCollapsed, focusSearchPending]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, onCloseMobile]);

  const searchResults = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const nq = normalizeQuery(q);
    return DOC_SEARCH_INDEX.filter(
      (entry) =>
        normalizeQuery(entry.sectionTitle).includes(nq) ||
        normalizeQuery(entry.chapterTitle).includes(nq) ||
        normalizeQuery(entry.text).includes(nq)
    ).slice(0, 18);
  }, [query]);

  const toggleGroup = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (chapterId: string, sectionId?: string) => {
    onNavigate(chapterId, sectionId);
    onCloseMobile();
  };

  const renderExpandedBody = (isMobileDrawer: boolean) => (
    <div className="flex flex-col h-full bg-[#F5F6F7] text-[#071D41] p-[16px] gap-[16px]">
      {/* Top toggle / mobile close row */}
      <div className="flex items-center justify-between shrink-0">
        {isMobileDrawer ? (
          <>
            <span className="font-rawline font-bold text-[14px] text-[#071D41]">
              Documentação BBSIA
            </span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Fechar barra lateral"
              className="w-[38px] h-[40px] rounded-[4px] flex items-center justify-center text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <X className="w-5 h-5" />
            </button>
          </>
        ) : (
          <div className="w-full flex justify-end">
            <button
              type="button"
              onClick={onToggleDesktopSidebar}
              aria-label="Recolher barra lateral"
              title="Recolher barra lateral"
              className="w-[38px] h-[40px] rounded-[4px] flex items-center justify-center text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <PanelLeftClose className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Bar-Searchbar, sidebar (Figma 4262:73802) */}
      <div className="shrink-0">
        <label htmlFor={isMobileDrawer ? 'docs-sidebar-search-mobile' : 'docs-sidebar-search'} className="sr-only">
          O que você procura?
        </label>
        <div className="w-full h-[40px] rounded-[4px] bg-[#F8F8F8] shadow-bbsia-card border border-transparent focus-within:border-[#1351B4] px-[12px] flex items-center gap-[8px] transition-colors">
          <Search className="w-4 h-4 text-[#8D9297] shrink-0" />
          <input
            ref={isMobileDrawer ? undefined : searchInputRef}
            id={isMobileDrawer ? 'docs-sidebar-search-mobile' : 'docs-sidebar-search'}
            type="text"
            role="searchbox"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="O que você procura?"
            className="w-full bg-transparent text-[14px] font-rawline font-normal text-[#071D41] placeholder:text-[#8D9297] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Limpar busca"
              className="text-[#565C65] hover:text-[#071D41] p-0.5 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Tree or Search Results */}
      <nav
        aria-label="Menu lateral da documentação"
        className="flex-1 overflow-y-auto docs-scrollbar space-y-[8px] pr-0.5"
      >
        {query.trim().length >= 2 ? (
          <div className="space-y-2">
            <p className="px-1 text-[12px] font-rawline font-semibold text-[#565C65] uppercase tracking-wider">
              {searchResults.length} resultado{searchResults.length === 1 ? '' : 's'}
            </p>
            {searchResults.length === 0 ? (
              <div className="px-3 py-4 rounded-[8px] bg-white border border-[#DFE1E2] text-[13px] text-[#565C65] font-rawline">
                Nenhum trecho encontrado para “{query.trim()}”. Tente outro termo (ex.: <span className="font-semibold text-[#071D41]">tokens</span>, <span className="font-semibold text-[#071D41]">busca</span>, <span className="font-semibold text-[#071D41]">privacidade</span>).
              </div>
            ) : (
              searchResults.map((res, idx) => (
                <button
                  key={`${res.chapterId}-${res.sectionId}-${idx}`}
                  type="button"
                  onClick={() => {
                    handleSelect(res.chapterId, res.sectionId === 'topo' ? undefined : res.sectionId);
                  }}
                  className="w-full text-left p-2.5 rounded-[6px] bg-white border border-[#DFE1E2] hover:border-[#1351B4] hover:bg-[#EDF5FF]/60 transition-colors space-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
                >
                  <div className="text-[11px] font-rawline font-bold text-[#155BCB] uppercase tracking-wide">
                    {stripNavNumber(res.chapterTitle)}
                  </div>
                  <div className="text-[13px] font-rawline font-semibold text-[#071D41]">
                    {stripNavNumber(res.sectionTitle)}
                  </div>
                  <div className="text-[12px] font-rawline text-[#565C65] leading-snug">
                    {buildSnippet(res.text, query.trim())}
                  </div>
                </button>
              ))
            )}
          </div>
        ) : (
          <>
            {/* Início */}
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`w-full h-[40px] px-[12px] py-[10px] rounded-[4px] flex items-center gap-[8px] font-rawline text-[14px] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                activeChapterId === 'home'
                  ? 'bg-[#1351B4] text-white font-semibold hover:bg-[#0C326F] active:bg-[#071D41]'
                  : 'text-[#071D41] font-medium hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45]'
              }`}
            >
              <Home className="w-5 h-5 shrink-0" />
              <span className="truncate">Início</span>
            </button>

            {/* 5 Expandable Chapter Groups (Figma Bar-sidebar + Gov.br br-menu states) */}
            {DOC_CHAPTERS.map((ch) => {
              const Icon = CHAPTER_ICONS[ch.id] ?? Compass;
              const isChapterActive = activeChapterId === ch.id;
              const isOpen = !!expanded[ch.id];

              return (
                <div key={ch.id} className="space-y-[4px]">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isChapterActive) {
                        handleSelect(ch.id);
                      } else {
                        toggleGroup(ch.id);
                      }
                    }}
                    className={`w-full h-[40px] px-[12px] py-[10px] rounded-[4px] flex items-center justify-between gap-[8px] font-rawline text-[14px] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                      isChapterActive
                        ? 'bg-[#1351B4] text-white font-semibold hover:bg-[#0C326F] active:bg-[#071D41]'
                        : 'text-[#071D41] font-medium hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45]'
                    }`}
                  >
                    <span className="flex items-center gap-[8px] min-w-0">
                      <Icon className="w-5 h-5 shrink-0" />
                      <span className="truncate text-left">{stripNavNumber(ch.title)}</span>
                    </span>
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={isOpen ? `Recolher ${ch.title}` : `Expandir ${ch.title}`}
                      aria-expanded={isOpen}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleGroup(ch.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleGroup(ch.id);
                        }
                      }}
                      className={`p-0.5 rounded shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                        isChapterActive ? 'hover:bg-white/20' : 'hover:bg-[#1351B4]/15'
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <ul className="pl-[24px] space-y-[2px] pb-1">
                      {ch.subsections.map((sub) => {
                        const isSubActive = isChapterActive && activeSectionId === sub.id;
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => handleSelect(ch.id, sub.id)}
                              className={`w-full text-left px-[10px] py-[6px] font-rawline text-[14px] leading-snug transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] rounded-r-[4px] border-l-[3px] ${
                                isSubActive
                                  ? 'text-[#1351B4] font-bold bg-[#1351B4]/[0.10] border-[#1351B4] hover:bg-[#1351B4]/[0.16] active:bg-[#1351B4]/[0.25]'
                                  : 'text-[#3D4551] font-normal border-transparent hover:bg-[#1351B4]/[0.12] hover:text-[#1351B4] active:bg-[#1351B4]/[0.25]'
                              }`}
                            >
                              {stripNavNumber(sub.title)}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Bar-sidebar (72px collapsed rail / 296px open panel) */}
      <aside
        aria-label="Navegação lateral"
        className={`hidden lg:block shrink-0 border-r border-[#C6CACE] bg-[#F5F6F7] sticky top-[74px] h-[calc(100vh-74px)] transition-all duration-200 ${
          desktopCollapsed ? 'w-[72px]' : 'w-[296px]'
        }`}
      >
        {desktopCollapsed ? (
          <div className="flex flex-col items-center h-full p-[16px] gap-[16px]">
            {/* Expand button (Property 1=Default top icon) */}
            <button
              type="button"
              onClick={onToggleDesktopSidebar}
              aria-label="Expandir barra lateral"
              title="Expandir barra lateral"
              className="w-[40px] h-[40px] rounded-[4px] flex items-center justify-center text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] shrink-0"
            >
              <PanelLeftOpen className="w-5 h-5" />
            </button>

            {/* Collapsed Searchbar button (Bar-Searchbar, sidebar 40x40) */}
            <button
              type="button"
              onClick={() => {
                setFocusSearchPending(true);
                onToggleDesktopSidebar();
              }}
              aria-label="Buscar na documentação"
              title="Buscar na documentação"
              className="w-[40px] h-[40px] rounded-[4px] bg-[#F8F8F8] shadow-bbsia-card flex items-center justify-center text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Collapsed icon nav items */}
            <nav aria-label="Atalhos dos capítulos" className="flex flex-col gap-[8px]">
              <button
                type="button"
                onClick={() => handleSelect('home')}
                aria-label="Início"
                title="Início"
                className={`w-[40px] h-[40px] rounded-[4px] flex items-center justify-center transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                  activeChapterId === 'home'
                    ? 'bg-[#1351B4] text-white hover:bg-[#0C326F] active:bg-[#071D41]'
                    : 'text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45]'
                }`}
              >
                <Home className="w-5 h-5" />
              </button>
              {DOC_CHAPTERS.map((ch) => {
                const Icon = CHAPTER_ICONS[ch.id] ?? Compass;
                const isActive = activeChapterId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelect(ch.id)}
                    aria-label={stripNavNumber(ch.title)}
                    title={stripNavNumber(ch.title)}
                    className={`w-[40px] h-[40px] rounded-[4px] flex items-center justify-center transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                      isActive
                        ? 'bg-[#1351B4] text-white hover:bg-[#0C326F] active:bg-[#071D41]'
                        : 'text-[#071D41] hover:bg-[#1351B4]/[0.16] hover:text-[#1351B4] active:bg-[#1351B4]/[0.45]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}
            </nav>
          </div>
        ) : (
          renderExpandedBody(false)
        )}
      </aside>

      {/* Mobile Drawer + Scrim (gov.br/ds pattern) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#071D41]/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu lateral da documentação"
            className="relative z-10 w-[85vw] max-w-[296px] h-full bg-[#F5F6F7] border-r border-[#C6CACE] shadow-2xl"
          >
            {renderExpandedBody(true)}
          </aside>
        </div>
      )}
    </>
  );
};
