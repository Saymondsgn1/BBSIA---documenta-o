import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { Calendar, Award, ArrowRight, Plus } from 'lucide-react';
import { MOCK_CHALLENGES } from '../data/mockData.ts';

interface DesafiosPublicosScreenProps {
  onNavigate: (screenId: string) => void;
}

export const DesafiosPublicosScreen: React.FC<DesafiosPublicosScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Desafios Públicos' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="INOVAÇÃO ABERTA • DESAFIOS PÚBLICOS"
          title="Desafios Públicos de Inteligência Artificial"
          description="Editais, maratonas e desafios abertos lançados por órgãos federais, estaduais e municipais para solucionar problemas de interesse coletivo."
          icon="sparkles"
        />

        {/* Action Header */}
        <div className="flex items-center justify-between pt-2">
          <h2 className="font-rawline font-bold text-2xl text-[#071D41]">
            Desafios com Inscrições Abertas ({MOCK_CHALLENGES.length})
          </h2>
          <button
            onClick={() => onNavigate('inscrever-problema')}
            className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Lançar Novo Desafio</span>
          </button>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_CHALLENGES.map((ch) => (
            <div
              key={ch.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/90 shadow-bbsia-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                    {ch.status}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-[#1351B4]" />
                    <span>Até {ch.deadline}</span>
                  </div>
                </div>

                <h3 className="font-rawline font-bold text-xl text-[#071D41] mb-2 leading-snug">
                  {ch.title}
                </h3>
                <p className="text-xs text-[#71767A] font-semibold mb-3">
                  Promotor: {ch.sponsor}
                </p>

                <p className="text-sm text-gray-700 leading-relaxed mb-6">
                  {ch.description}
                </p>

                <div className="bg-[#EDF5FF] p-4 rounded-xl border border-[#C5D4EB] flex items-center gap-3 mb-6">
                  <Award className="w-5 h-5 text-[#1351B4] shrink-0" />
                  <div className="text-xs text-[#071D41]">
                    <span className="font-bold block">Premiação / Reconhecimento:</span>
                    <span>{ch.award}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => onNavigate('voluntario-formulario')}
                  className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full transition-all flex items-center gap-2"
                >
                  <span>Participar do Desafio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="text-xs font-bold text-[#1351B4] hover:underline">
                  Ver Regulamento (.pdf)
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
