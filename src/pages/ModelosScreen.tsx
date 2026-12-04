import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { TriadeSearch } from '../components/common/TriadeSearch.tsx';
import { Pagination } from '../components/common/Pagination.tsx';
import { MOCK_MODELS } from '../data/mockData.ts';
import { Cpu, Star, ArrowRight, Download, ShieldCheck } from 'lucide-react';

interface ModelosScreenProps {
  variant?: 'v1' | 'v2';
  onNavigate: (screenId: string) => void;
}

export const ModelosScreen: React.FC<ModelosScreenProps> = ({ variant = 'v1', onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: variant === 'v2' ? 'Modelos Abertos (v2)' : 'Modelos Abertos' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="MODELOS ABERTOS DE IA"
          title="Modelos de Inteligência Artificial"
          description="Pesos abertos, embeddings e modelos fundacionais pré-treinados e alinhados para o contexto de atos governamentais e língua portuguesa."
          icon="cpu"
        />

        {/* Tríade Search */}
        <TriadeSearch 
          placeholder="Buscar modelo fundacional, arquitetura, autor ou tarefa..."
          showViewToggle={false}
        />

        {/* Variant Info Badge if v2 */}
        {variant === 'v2' && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-4 py-2 rounded-lg flex items-center justify-between">
            <span>Modo de visualização avançada com tags de precisão e benchmarks oficiais.</span>
            <span className="font-bold">Figma Node #9142:139990</span>
          </div>
        )}

        {/* Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {MOCK_MODELS.map((model) => (
            <div
              key={model.id}
              onClick={() => onNavigate('modelos-aberto')}
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-bbsia-card hover:shadow-bbsia-elevated hover:border-[#1351B4]/40 transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 bg-[#EDF5FF] text-[#1351B4] text-xs font-semibold px-3 py-0.5 rounded-full">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{model.task}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
                    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
                    <span>{model.rating}</span>
                  </div>
                </div>

                <h3 className="font-rawline font-bold text-xl text-[#071D41] group-hover:text-[#1351B4] transition-colors mb-1">
                  {model.name}
                </h3>
                <p className="text-xs text-[#71767A] mb-3">
                  Autor: {model.author} • Licença: <strong>{model.license}</strong>
                </p>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
                  {model.description}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-600 mb-4">
                  <div><strong>Parâmetros:</strong> {model.parameters}</div>
                  <div><strong>Tamanho:</strong> {model.size}</div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#155BCB]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Auditado pelo comitê
                </span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Ver detalhes do modelo <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <Pagination totalItems={40} itemsPerPage={4} />

      </div>
    </div>
  );
};
