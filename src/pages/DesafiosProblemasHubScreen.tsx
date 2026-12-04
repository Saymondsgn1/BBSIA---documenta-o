import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { Target, Lightbulb, Users, ArrowRight, CheckCircle2, ShieldCheck, Plus } from 'lucide-react';

interface DesafiosProblemasHubScreenProps {
  onNavigate: (screenId: string) => void;
}

export const DesafiosProblemasHubScreen: React.FC<DesafiosProblemasHubScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-8">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Desafios e Problemas Públicos' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="ECOSSISTEMA DE INOVAÇÃO • MATCHING PÚBLICO"
          title="Desafios e Problemas Públicos"
          description="Conectamos as dores reais da gestão governamental à comunidade de pesquisadores, desenvolvedores e startups com metodologia de inovação aberta."
          icon="target"
        />

        {/* 2 Main Action Cards: Desafios vs Problemas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card Desafios */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200/90 shadow-bbsia-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1351B4] flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-rawline font-bold text-2xl text-[#071D41] mb-2">
                Desafios Públicos Abertos
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Editais estruturados e competições de inovação com apoio institucional da ENAP e ministérios parceiros. Participe e teste sua IA em dados governamentais com apoio de mentores.
              </p>
            </div>
            <button
              onClick={() => onNavigate('desafios-publicos')}
              className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-sm py-3 px-6 rounded-full self-start flex items-center gap-2 shadow-sm transition-all"
            >
              <span>Explorar Desafios Abertos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card Problemas */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200/90 shadow-bbsia-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h2 className="font-rawline font-bold text-2xl text-[#071D41] mb-2">
                Banco de Problemas Mapeados
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Repositório de gargalos reais descritos por servidores de diversas pastas (saúde, previdência, justiça e educação) prontos para receber soluções tecnológicas.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('problemas-publicos-v1')}
                className="bg-[#071D41] hover:bg-[#1351B4] text-white font-bold text-sm py-3 px-6 rounded-full flex items-center gap-2 shadow-sm transition-all"
              >
                <span>Ver Problemas Mapeados</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('inscrever-problema')}
                className="border border-[#1351B4] text-[#1351B4] hover:bg-blue-50 font-bold text-sm py-3 px-6 rounded-full transition-colors"
              >
                + Inscrever Problema
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
