import React, { useState } from 'react';
import { Search, Filter, ChevronDown, LayoutGrid, List as ListIcon, X } from 'lucide-react';

interface TriadeSearchProps {
  viewMode?: 'grid' | 'list';
  onToggleViewMode?: (mode: 'grid' | 'list') => void;
  showViewToggle?: boolean;
  placeholder?: string;
}

export const TriadeSearch: React.FC<TriadeSearchProps> = ({
  viewMode = 'list',
  onToggleViewMode,
  showViewToggle = true,
  placeholder = "Base, API, software público ou tipo de dado..."
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({});

  const chips = [
    'Cases de IA', 'Modelos', 'Prompts', 'APIS', 'Guias', 'Frameworks', 'Eventos'
  ];

  const filterDropdowns = [
    { label: 'Capacidade Técnica', options: ['Processamento de Linguagem Natural', 'Visão Computacional', 'Sistemas de Recomendação', 'Áudio e Fala', 'Análise Preditiva'] },
    { label: 'Tema Prioritário', options: ['Saúde', 'Educação', 'Segurança Pública', 'Meio Ambiente', 'Gestão e Planejamento', 'Justiça'] },
    { label: 'Fase da Política', options: ['Diagnóstico', 'Formulação', 'Implementação', 'Monitoramento e Avaliação'] },
    { label: 'Maturidade', options: ['Conceito', 'Piloto', 'Em Teste', 'Produção', 'Ampla Escala'] },
    { label: 'Órgão', options: ['Ministério da Justiça', 'ENAP', 'IBICT', 'CNJ', 'ANATEL', 'Ministério da Saúde', 'AGU'] },
  ];

  const handleClearFilters = () => {
    setSearchTerm('');
    setActiveChip(null);
    setSelectedFilters({});
  };

  return (
    <div className="w-full flex flex-col gap-4">
      
      {/* 1. Bar-searchbar */}
      <div className="w-full bg-white rounded-full shadow-bbsia-card flex items-center p-1 border border-gray-200/80">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent px-6 py-2 text-sm text-[#071D41] placeholder:text-[#8D9297] placeholder:italic focus:outline-none"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            className="p-1 mr-2 text-gray-400 hover:text-gray-600 rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm px-6 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition-all active:scale-95">
          <Search className="w-4 h-4 stroke-[2.5]" />
          <span>Buscar</span>
        </button>
      </div>

      {/* 2. Chips-cases */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {chips.map((chip) => {
          const isActive = activeChip === chip;
          return (
            <button
              key={chip}
              onClick={() => setActiveChip(isActive ? null : chip)}
              className={`font-rawline font-bold text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                isActive 
                  ? 'bg-[#155BCB] text-white shadow-sm' 
                  : 'bg-[#EDF5FF] text-[#2670E8] hover:bg-blue-100'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      {/* 3. Bar-filtros */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-gray-200">
        
        {/* Left: Filters label and Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-[#71767A] font-bold text-sm mr-1">
            <Filter className="w-4 h-4 text-[#8D9297]" />
            <span>Filtros:</span>
          </div>

          {filterDropdowns.map((filter) => (
            <div key={filter.label} className="relative group">
              <select
                value={selectedFilters[filter.label] || ''}
                onChange={(e) => setSelectedFilters({ ...selectedFilters, [filter.label]: e.target.value })}
                className="appearance-none bg-white border border-[#8D9297]/70 rounded-full pl-3.5 pr-7 py-1 text-xs font-semibold text-[#545454] hover:border-[#1351B4] focus:outline-none cursor-pointer"
              >
                <option value="">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-[#71767A] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleClearFilters}
            className="text-xs font-bold text-[#155BCB] hover:text-[#071D41] underline transition-colors"
          >
            Limpar Filtros
          </button>

          {showViewToggle && onToggleViewMode && (
            <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-lg border border-gray-200">
              <button
                onClick={() => onToggleViewMode('grid')}
                title="Exibir em Grade"
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-white text-[#1351B4] shadow-xs font-bold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onToggleViewMode('list')}
                title="Exibir em Lista"
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-white text-[#1351B4] shadow-xs font-bold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
