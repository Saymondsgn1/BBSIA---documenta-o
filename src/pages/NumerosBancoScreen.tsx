import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { BarChart3, TrendingUp, Users, Clock, Award, Building, Globe2 } from 'lucide-react';

interface NumerosBancoScreenProps {
  onNavigate: (screenId: string) => void;
}

export const NumerosBancoScreen: React.FC<NumerosBancoScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-8">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Números do Banco' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="TRANSPARÊNCIA E MÉTRICAS • BBSIA"
          title="Números do Banco de Soluções"
          description="Acompanhe em tempo real o impacto gerado pela cooperação interinstitucional de inteligência artificial em todo o Brasil."
          icon="sparkles"
        />

        {/* Big Impact Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-bbsia-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Soluções Ativas</span>
              <Building className="w-4 h-4 text-[#1351B4]" />
            </div>
            <span className="font-rawline font-bold text-4xl text-[#1351B4]">599</span>
            <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold mt-2">
              <TrendingUp className="w-3.5 h-3.5" /> +18% este mês
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-bbsia-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Órgãos Participantes</span>
              <Users className="w-4 h-4 text-[#1351B4]" />
            </div>
            <span className="font-rawline font-bold text-4xl text-[#071D41]">142</span>
            <span className="block text-xs text-gray-500 mt-2">26 Estados + DF</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-bbsia-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Horas Economizadas</span>
              <Clock className="w-4 h-4 text-[#1351B4]" />
            </div>
            <span className="font-rawline font-bold text-4xl text-emerald-600">1.8 mi</span>
            <span className="block text-xs text-gray-500 mt-2">Horas de trabalho/ano</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-bbsia-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Reutilizações</span>
              <Award className="w-4 h-4 text-[#1351B4]" />
            </div>
            <span className="font-rawline font-bold text-4xl text-[#155BCB]">384</span>
            <span className="block text-xs text-gray-500 mt-2">Projetos replicados</span>
          </div>
        </div>

        {/* Charts & Graphs Representation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Adocao por Area (Col 7) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/90 shadow-bbsia-card">
            <h3 className="font-rawline font-bold text-lg text-[#071D41] mb-6 flex items-center justify-between">
              <span>Distribuição por Área Temática</span>
              <span className="text-xs text-gray-400 font-normal">Atualizado hoje</span>
            </h3>

            <div className="space-y-4">
              {[
                { name: 'Educação e Capacitação', pct: 28, color: 'bg-[#1351B4]' },
                { name: 'Saúde Pública e Epidemiologia', pct: 24, color: 'bg-[#155BCB]' },
                { name: 'Poder Judiciário e Processos', pct: 20, color: 'bg-[#2670E8]' },
                { name: 'Gestão, Compras e Orçamento', pct: 16, color: 'bg-emerald-600' },
                { name: 'Meio Ambiente e Clima', pct: 12, color: 'bg-[#FFCD07]' },
              ].map((item) => (
                <div key={item.name}>
                  <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                    <span>{item.name}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sinais Vitais do Ecossistema (Col 5) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200/90 shadow-bbsia-card flex flex-col justify-between">
            <div>
              <h3 className="font-rawline font-bold text-lg text-[#071D41] mb-4">
                Sinais Vitais do Ecossistema
              </h3>
              <div className="space-y-4 text-xs">
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                  <span className="font-bold text-[#1351B4] block">82% de Soberania Tecnológica</span>
                  <p className="text-gray-600 mt-0.5">Soluções com modelo aberto e código auditável executável localmente.</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                  <span className="font-bold text-emerald-800 block">100% de Conformidade LGPD</span>
                  <p className="text-gray-600 mt-0.5">Mecanismos automatizados de anonimização e privacidade por padrão.</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-100">
                  <span className="font-bold text-amber-800 block">R$ 142 Milhões em Economia</span>
                  <p className="text-gray-600 mt-0.5">Estimativa de recursos poupados ao evitar desenvolvimento duplicado.</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('submeter-etapa-1')}
              className="mt-6 w-full bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-sm py-3 rounded-full transition-colors shadow-sm"
            >
              Cadastrar Minha Solução
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
