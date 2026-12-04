import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Search, Filter, ArrowRight, Star, SlidersHorizontal, Sparkles } from 'lucide-react';
import { MOCK_SOLUTIONS, MOCK_MODELS, MOCK_DATASETS } from '../data/mockData.ts';

interface BuscaScreenProps {
  variant?: 'v1' | 'v2';
  onNavigate: (screenId: string) => void;
}

export const BuscaScreen: React.FC<BuscaScreenProps> = ({ variant = 'v1', onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'tudo' | 'solucoes' | 'recursos' | 'dados' | 'modelos'>('tudo');
  const [searchTerm, setSearchTerm] = useState('atendimento');

  const tabs = [
    { id: 'tudo', label: 'Todos os Resultados (14)' },
    { id: 'solucoes', label: 'Soluções (6)' },
    { id: 'recursos', label: 'Recursos (4)' },
    { id: 'dados', label: 'Bases de Dados (2)' },
    { id: 'modelos', label: 'Modelos de IA (2)' },
  ];

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: variant === 'v2' ? 'Pesquisa Global (v2)' : 'Pesquisa Global' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Big Search Header */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-bbsia-card flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#1351B4]" />
            <h1 className="font-rawline font-bold text-xl sm:text-2xl text-[#071D41]">
              Resultados da pesquisa para: <span className="text-[#1351B4]">"{searchTerm}"</span>
            </h1>
          </div>

          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Digite termos de busca, órgãos ou tipos de tecnologia..."
              className="w-full pl-12 pr-28 py-3 bg-gray-50 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1351B4] focus:bg-white"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#155BCB] hover:bg-[#1351B4] text-white text-xs font-bold px-5 py-2 rounded-full transition-all">
              Buscar
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-gray-200 pt-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`font-rawline font-bold text-xs sm:text-sm py-2 px-3 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-[#1351B4] text-[#1351B4]'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Layout: Filters sidebar + Results list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Filters (Col 3) */}
          <div className="lg:col-span-3 bg-white p-5 rounded-xl border border-gray-200 h-fit flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <span className="font-bold text-xs uppercase tracking-wider text-[#071D41] flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#1351B4]" />
                Filtrar Resultados
              </span>
              <button className="text-[11px] font-bold text-[#155BCB] hover:underline">Limpar</button>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-700 mb-2">Área de Atuação</h4>
              <div className="space-y-1.5 text-xs text-gray-600">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked /> Educação (6)</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked /> Saúde (4)</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Justiça (3)</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Meio Ambiente (1)</label>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-700 mb-2">Maturidade</h4>
              <div className="space-y-1.5 text-xs text-gray-600">
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked /> Em Produção</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked /> Piloto</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" /> Conceito</label>
              </div>
            </div>
          </div>

          {/* Right Results (Col 9) */}
          <div className="lg:col-span-9 flex flex-col gap-4">
            {MOCK_SOLUTIONS.slice(0, 4).map((item) => (
              <div 
                key={item.id}
                onClick={() => onNavigate('solucoes-aberto')}
                className="bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-bbsia-card transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold text-[#1351B4] bg-[#EDF5FF] px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
                    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <h3 className="font-rawline font-bold text-base text-[#071D41] group-hover:text-[#1351B4] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#71767A] mb-2">{item.organization}</p>
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3">{item.description}</p>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-[#155BCB] font-bold">
                  <div className="flex gap-1.5">
                    {item.tags.slice(0, 2).map(t => (
                      <span key={t} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-[10px] font-normal">{t}</span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Ver resultado <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
