import React, { useState, useMemo } from 'react';
import { ALL_SCREENS, ScreenDefinition } from '../../types/index.ts';
import { 
  Layers, Search, X, ChevronRight, Check, Monitor, Smartphone, 
  ExternalLink, Sparkles, SlidersHorizontal, ArrowLeft, ArrowRight
} from 'lucide-react';

interface ScreenSwitcherProps {
  currentScreenId: string;
  onSelectScreen: (screenId: string) => void;
  isFixed1280: boolean;
  onToggleFixed1280: () => void;
}

export const ScreenSwitcher: React.FC<ScreenSwitcherProps> = ({
  currentScreenId,
  onSelectScreen,
  isFixed1280,
  onToggleFixed1280
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('all');

  const currentScreen = useMemo(() => {
    return ALL_SCREENS.find(s => s.id === currentScreenId) || ALL_SCREENS[0];
  }, [currentScreenId]);

  const currentIndex = useMemo(() => {
    return ALL_SCREENS.findIndex(s => s.id === currentScreenId);
  }, [currentScreenId]);

  const sections = useMemo(() => {
    const list = Array.from(new Set(ALL_SCREENS.map(s => s.section)));
    return ['all', ...list];
  }, []);

  const filteredScreens = useMemo(() => {
    return ALL_SCREENS.filter(s => {
      const matchesSearch = 
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.section.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase()) ||
        s.nodeId.includes(search);
      const matchesSection = selectedSection === 'all' || s.section === selectedSection;
      return matchesSearch && matchesSection;
    });
  }, [search, selectedSection]);

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % ALL_SCREENS.length;
    onSelectScreen(ALL_SCREENS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + ALL_SCREENS.length) % ALL_SCREENS.length;
    onSelectScreen(ALL_SCREENS[prevIdx].id);
  };

  return (
    <>
      {/* Floating Bottom Toolbar */}
      <aside aria-label="Controle de Telas" className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#071D41]/95 text-white backdrop-blur-md border border-white/20 rounded-full px-4 py-2 shadow-2xl flex items-center gap-3 select-none">
        
        {/* Quick Prev Button */}
        <button 
          onClick={handlePrev} 
          title="Tela Anterior"
          className="p-1.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Current Screen Badge & Open Switcher */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 hover:bg-white/10 px-3 py-1 rounded-full transition-colors group text-left"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[10px] text-white/60 uppercase tracking-wider font-semibold">
              {currentScreen.section} ({currentIndex + 1} de {ALL_SCREENS.length})
            </span>
            <span className="text-xs font-bold text-white group-hover:text-[#FFCD07] transition-colors truncate max-w-[220px]">
              {currentScreen.name}
            </span>
          </div>
          <SlidersHorizontal className="w-3.5 h-3.5 text-white/70 ml-1" />
        </button>

        {/* Quick Next Button */}
        <button 
          onClick={handleNext} 
          title="Próxima Tela"
          className="p-1.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-white/20" />

        {/* 1280px Desktop Mode Toggle */}
        <button
          onClick={onToggleFixed1280}
          title={isFixed1280 ? "Visualização Fixa 1280px (Pixel-Perfect)" : "Visualização Fluida 100%"}
          className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
            isFixed1280 ? 'bg-[#155BCB] text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>{isFixed1280 ? '1280px' : '100%'}</span>
        </button>

        {/* All Screens Catalog Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#155BCB] hover:bg-[#1351B4] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Ver 34 Telas</span>
        </button>

      </aside>

      {/* Full Modal Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden border border-gray-200">
            
            {/* Header */}
            <div className="bg-[#1351B4] text-white p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#FFCD07] text-[#071D41] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                    Handoff Devs • Novo Escopo
                  </span>
                  <span className="text-white/80 text-xs">Light Mode</span>
                </div>
                <h2 className="text-lg font-bold mt-1 text-white flex items-center gap-2">
                  Catálogo de Telas Pixel-Perfect ({ALL_SCREENS.length} Telas Mapeadas)
                </h2>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter & Search Bar */}
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar tela por nome, seção, ID do Figma..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1351B4]"
                />
                {search && (
                  <button 
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Section Filter */}
              <select
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#071D41] font-medium focus:outline-none focus:ring-2 focus:ring-[#1351B4]"
              >
                <option value="all">Todas as 18 Subseções ({ALL_SCREENS.length})</option>
                {sections.filter(s => s !== 'all').map(sec => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
            </div>

            {/* Screens Grid */}
            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredScreens.map((screen) => {
                const isSelected = screen.id === currentScreenId;
                return (
                  <div
                    key={screen.id}
                    onClick={() => {
                      onSelectScreen(screen.id);
                      setIsOpen(false);
                    }}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between text-left ${
                      isSelected 
                        ? 'bg-blue-50/80 border-[#1351B4] ring-2 ring-[#1351B4]/20 shadow-sm' 
                        : 'bg-white border-gray-200 hover:border-blue-300 hover:bg-gray-50/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold text-[#1351B4] bg-[#EDF5FF] px-2 py-0.5 rounded">
                          {screen.section}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {screen.variant && (
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded">
                              {screen.variant}
                            </span>
                          )}
                          <span className="text-[10px] text-gray-400 font-mono">
                            {screen.dimensions} px
                          </span>
                        </div>
                      </div>

                      <h3 className="font-bold text-sm text-[#071D41] flex items-center gap-1.5">
                        {isSelected && <Check className="w-4 h-4 text-[#1351B4] shrink-0" />}
                        <span>{screen.name}</span>
                      </h3>
                      
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                        {screen.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                      <span>Node: #{screen.nodeId}</span>
                      <span className="text-[#155BCB] font-semibold flex items-center gap-0.5">
                        Abrir tela <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredScreens.length === 0 && (
                <div className="col-span-2 py-12 text-center text-gray-400">
                  <p className="font-medium">Nenhuma tela encontrada para "{search}".</p>
                </div>
              )}
            </div>

            {/* Footer Modal */}
            <div className="p-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
              <span>Use as setas na barra inferior para navegar sequencialmente.</span>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-1.5 bg-[#071D41] hover:bg-[#1351B4] text-white rounded-lg font-semibold transition-colors"
              >
                Fechar
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
