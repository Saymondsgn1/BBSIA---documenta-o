import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { Scale, CheckCircle2, ArrowRight, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { MOCK_SOLUTIONS } from '../data/mockData.ts';
import { SolutionCard } from '../components/cards/SolutionCard.tsx';

interface JudiciarioScreenProps {
  variant?: 'v1' | 'v2';
  onNavigate: (screenId: string) => void;
}

export const JudiciarioScreen: React.FC<JudiciarioScreenProps> = ({ variant = 'v1', onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: variant === 'v2' ? 'IA no Judiciário (v2)' : 'IA no Judiciário' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="PODER JUDICIÁRIO • INOVAÇÃO EM JUSTIÇA"
          title="Inteligência Artificial no Judiciário"
          description="Soluções de triagem processual, sumarização de petições, busca jurisprudencial e conformidade com a Resolução CNJ nº 332/2020."
          icon="layers"
        />

        {/* Overview Numbers */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-center">
            <span className="font-rawline font-bold text-3xl text-[#1351B4]">92</span>
            <span className="block text-xs font-semibold text-gray-700 mt-1">Tribunais Mapeados</span>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-center">
            <span className="font-rawline font-bold text-3xl text-[#1351B4]">148</span>
            <span className="block text-xs font-semibold text-gray-700 mt-1">Modelos em Produção</span>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-center">
            <span className="font-rawline font-bold text-3xl text-[#1351B4]">4.2 mi</span>
            <span className="block text-xs font-semibold text-gray-700 mt-1">Processos Triados/Mês</span>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-center">
            <span className="font-rawline font-bold text-3xl text-[#1351B4]">100%</span>
            <span className="block text-xs font-semibold text-gray-700 mt-1">Resolução 332 CNJ</span>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="flex flex-col gap-4 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="font-rawline font-bold text-2xl text-[#071D41]">
              Iniciativas e Soluções Homologadas pelo CNJ
            </h2>
            <button 
              onClick={() => onNavigate('submeter-etapa-1')}
              className="text-xs font-bold text-[#155BCB] hover:underline"
            >
              + Submeter caso do seu tribunal
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_SOLUTIONS.filter(s => s.category === 'JUSTIÇA' || s.category === 'EDUCAÇÃO').slice(0, 3).map((item) => (
              <SolutionCard 
                key={item.id} 
                item={item} 
                onClick={() => onNavigate('solucoes-aberto')} 
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
