import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { TriadeSearch } from '../components/common/TriadeSearch.tsx';
import { SolutionCard } from '../components/cards/SolutionCard.tsx';
import { SolutionListItem } from '../components/cards/SolutionListItem.tsx';
import { Pagination } from '../components/common/Pagination.tsx';
import { MOCK_SOLUTIONS } from '../data/mockData.ts';

interface SolucoesScreenProps {
  variant?: 'v1' | 'v2';
  onNavigate: (screenId: string) => void;
}

export const SolucoesScreen: React.FC<SolucoesScreenProps> = ({ variant = 'v1', onNavigate }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: variant === 'v2' ? 'Busca por Problema (v2)' : 'Busca por Problema' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="SOLUÇÕES DE INTELIGÊNCIA ARTIFICIAL"
          title="Busca de soluções a partir do problema"
          description="Encontre projetos, modelos e softwares desenvolvidos e testados por outros órgãos públicos que resolvem o mesmo desafio enfrentado pela sua instituição."
          icon="target"
        />

        {/* Triade Search */}
        <TriadeSearch 
          placeholder="Descreva o problema enfrentado no seu órgão (ex: fila de triagem, lentidão em contratos)..."
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
        />

        {variant === 'v2' && (
          <div className="bg-blue-50 border border-blue-200 text-[#1351B4] text-xs px-4 py-2.5 rounded-lg flex items-center justify-between">
            <span>Algoritmo de Similaridade Semântica ativo: Ordenando resultados por compatibilidade com a dor descrita.</span>
            <span className="font-bold">Figma Node #9165:146953</span>
          </div>
        )}

        {/* Content */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {MOCK_SOLUTIONS.map((sol) => (
              <SolutionCard 
                key={sol.id} 
                item={sol} 
                onClick={() => onNavigate('solucoes-aberto')}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col bg-white rounded-xl p-4 sm:p-6 border border-gray-200/80 shadow-xs">
            {MOCK_SOLUTIONS.map((sol) => (
              <SolutionListItem 
                key={sol.id} 
                item={sol} 
                onClick={() => onNavigate('solucoes-aberto')}
              />
            ))}
          </div>
        )}

        <Pagination totalItems={599} itemsPerPage={8} />

      </div>
    </div>
  );
};
