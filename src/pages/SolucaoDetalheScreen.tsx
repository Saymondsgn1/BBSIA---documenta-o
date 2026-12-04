import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Star, Building2, Calendar, Award, ExternalLink, ShieldCheck, Mail, Users } from 'lucide-react';

interface SolucaoDetalheScreenProps {
  onNavigate: (screenId: string) => void;
}

export const SolucaoDetalheScreen: React.FC<SolucaoDetalheScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Soluções de IA', screenId: 'solucoes-busca-v1' },
            { label: 'Detecção de Desmatamento por Visão Computacional' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Card detalhe */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-bbsia-card p-6 sm:p-10 flex flex-col gap-8">
          
          <div className="flex flex-col gap-3 border-b border-gray-100 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#71767A]">
                MEIO AMBIENTE
              </span>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-0.5 rounded-full border border-emerald-200">
                Em Produção
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
                <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
                <span>4.9 (42 avaliações)</span>
              </div>
              <span className="text-xs text-gray-500 font-mono">v3.0</span>
            </div>

            <h1 className="font-rawline font-bold text-3xl sm:text-4xl text-[#071D41]">
              Detecção de Desmatamento por Visão Computacional
            </h1>
            <p className="text-sm text-gray-600 font-medium">
              Iniciativa conjunta do IBAMA e do Instituto Nacional de Pesquisas Espaciais (INPE)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div>
                <h3 className="font-rawline font-bold text-lg text-[#1351B4] mb-2">
                  1. O Problema que a Solução Resolve
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  A fiscalização ambiental na Amazônia Legal cobria mais de 5 milhões de km², e a identificação manual de clareiras através de analistas de geoprocessamento levava em média 12 dias entre a passagem do satélite e a geração do alerta de fiscalização.
                </p>
              </div>

              <div>
                <h3 className="font-rawline font-bold text-lg text-[#1351B4] mb-2">
                  2. A Solução Implementada
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Rede neural convolucional treinada para segmentar imagens PlanetScope e Sentinel-2 em mosaicos de 3 metros de resolução, detectando cicatrizes de desmatamento em menos de 15 minutos e despachando alertas automáticos via satélite para os tablets dos fiscais em campo.
                </p>
              </div>

              <div>
                <h3 className="font-rawline font-bold text-lg text-[#1351B4] mb-2">
                  3. Resultados e Impacto Público
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-blue-50/70 p-4 rounded-xl text-center border border-blue-100">
                    <span className="font-bold text-2xl text-[#1351B4]">85%</span>
                    <p className="text-xs text-gray-600 mt-1">Redução no tempo de emissão de autos</p>
                  </div>
                  <div className="bg-blue-50/70 p-4 rounded-xl text-center border border-blue-100">
                    <span className="font-bold text-2xl text-[#1351B4]">96.2%</span>
                    <p className="text-xs text-gray-600 mt-1">Acurácia comprovada em campo</p>
                  </div>
                  <div className="bg-blue-50/70 p-4 rounded-xl text-center border border-blue-100">
                    <span className="font-bold text-2xl text-[#1351B4]">3 Órgãos</span>
                    <p className="text-xs text-gray-600 mt-1">Já replicaram o código em seus estados</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-[#EDF5FF] p-6 rounded-2xl border border-[#C5D4EB] flex flex-col gap-3">
                <button className="w-full bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all">
                  <ExternalLink className="w-4 h-4" />
                  <span>Acessar Código e Pesos</span>
                </button>
                <button 
                  onClick={() => onNavigate('voluntario-formulario')}
                  className="w-full border border-[#1351B4] text-[#1351B4] hover:bg-white/60 font-rawline font-bold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>Contatar Equipe Técnica</span>
                </button>
              </div>

              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 text-xs text-gray-700 space-y-2.5">
                <div><strong>Licença:</strong> GPL v3 (Software Livre)</div>
                <div><strong>Stack:</strong> PyTorch, GDAL, Docker, FastAPI</div>
                <div><strong>Soberania:</strong> Pode rodar 100% desconectado</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
