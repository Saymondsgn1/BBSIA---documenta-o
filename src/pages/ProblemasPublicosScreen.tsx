import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { TriadeSearch } from '../components/common/TriadeSearch.tsx';
import { AlertCircle, Plus, ArrowRight, Clock, Building } from 'lucide-react';
import { MOCK_PROBLEMS } from '../data/mockData.ts';

interface ProblemasPublicosScreenProps {
  variant?: 'v1' | 'v2';
  onNavigate: (screenId: string) => void;
}

export const ProblemasPublicosScreen: React.FC<ProblemasPublicosScreenProps> = ({
  variant = 'v1',
  onNavigate
}) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: variant === 'v2' ? 'Problemas Públicos Mapeados (v2)' : 'Problemas Públicos Mapeados' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="DEMANDAS DO GOVERNO • BANCO DE PROBLEMAS"
          title="Problemas e Gargalos Públicos Mapeados"
          description="Dores reais documentadas por servidores públicos e gestores de todo o país aguardando desenvolvimento ou replicação de soluções de inteligência artificial."
          icon="bot"
        />

        {/* Header Action */}
        <div className="flex items-center justify-between pt-2">
          <h2 className="font-rawline font-bold text-2xl text-[#071D41]">
            Demandas Mapeadas ({MOCK_PROBLEMS.length})
          </h2>
          <button
            onClick={() => onNavigate('inscrever-problema')}
            className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Cadastrar Novo Problema</span>
          </button>
        </div>

        {/* Triade Search */}
        <TriadeSearch 
          placeholder="Buscar gargalo ou demanda por palavra-chave, tema ou órgão..."
          showViewToggle={false}
        />

        {/* Problems Grid / List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {MOCK_PROBLEMS.map((prob) => (
            <div
              key={prob.id}
              className="bg-white rounded-2xl p-6 border border-gray-200/90 shadow-bbsia-card hover:border-[#1351B4]/40 hover:shadow-bbsia-elevated transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="bg-rose-50 text-rose-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-rose-200">
                    {prob.impact}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {prob.status}
                  </span>
                </div>

                <h3 className="font-rawline font-bold text-lg text-[#071D41] mb-1.5 leading-snug">
                  {prob.title}
                </h3>
                <p className="text-xs text-[#71767A] mb-3 flex items-center gap-1 font-semibold">
                  <Building className="w-3.5 h-3.5 text-gray-400" />
                  <span>{prob.organization}</span>
                </p>

                <p className="text-xs text-gray-700 line-clamp-3 leading-relaxed mb-4">
                  {prob.description}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-400">{prob.date}</span>
                <button 
                  onClick={() => onNavigate('voluntario-formulario')}
                  className="font-bold text-[#155BCB] hover:underline flex items-center gap-1"
                >
                  <span>Propor Solução</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
