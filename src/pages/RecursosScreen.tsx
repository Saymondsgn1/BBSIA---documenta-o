import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { TriadeSearch } from '../components/common/TriadeSearch.tsx';
import { SolutionListItem } from '../components/cards/SolutionListItem.tsx';
import { SolutionCard } from '../components/cards/SolutionCard.tsx';
import { Pagination } from '../components/common/Pagination.tsx';
import { MOCK_SOLUTIONS } from '../data/mockData.ts';

interface RecursosScreenProps {
  initialViewMode?: 'list' | 'grid';
  onNavigate: (screenId: string) => void;
}

export const RecursosScreen: React.FC<RecursosScreenProps> = ({
  initialViewMode = 'list',
  onNavigate
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>(initialViewMode);

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Recursos Reutilizáveis' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner 3 - compacto */}
        <BannerCompact
          category="RECURSOS REUTILIZÁVEIS"
          title="Recursos"
          description="Bases de dados do governo, APIs, softwares públicos e repositórios que o seu órgão pode reaproveitar — sem começar do zero."
          icon="layers"
        />

        {/* Tríade - Search + chips + filtros */}
        <TriadeSearch 
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
          showViewToggle={true}
        />

        {/* Results List / Grid */}
        <div className="pt-2">
          {viewMode === 'list' ? (
            <div className="flex flex-col bg-white rounded-xl p-4 sm:p-6 border border-gray-200/80 shadow-xs">
              {MOCK_SOLUTIONS.map((item) => (
                <SolutionListItem 
                  key={item.id} 
                  item={item} 
                  onClick={() => onNavigate('recursos-aberto')}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_SOLUTIONS.map((item) => (
                <SolutionCard 
                  key={item.id} 
                  item={item} 
                  onClick={() => onNavigate('recursos-aberto')}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        <Pagination totalItems={100} itemsPerPage={8} />

      </div>
    </div>
  );
};
