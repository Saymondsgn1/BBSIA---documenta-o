import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Send, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

interface InscreverProblemaScreenProps {
  onNavigate: (screenId: string) => void;
}

export const InscreverProblemaScreen: React.FC<InscreverProblemaScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Desafios e Problemas', screenId: 'desafios-problemas-hub' },
            { label: 'Inscrever um problema público' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Title & Guidelines */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200/90 shadow-bbsia-card flex flex-col gap-8">
          <div className="border-b border-gray-100 pb-4">
            <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#1351B4]">
              FORMULÁRIO DE DEMANDA PÚBLICA
            </span>
            <h1 className="font-rawline font-bold text-3xl text-[#071D41] mt-1">
              Inscrever um problema no Banco de Soluções
            </h1>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Servidor público: relate a dor ou gargalo operacional enfrentado no seu setor. Nossa curadoria técnica analisará a demanda e a conectará com soluções existentes ou abrirá um desafio público de inovação.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onNavigate('feedback-sucesso'); }} className="flex flex-col gap-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Seu Nome e Cargo *</label>
                <input required type="text" placeholder="Ex: Roberto Ramos, Coordenador de Logística" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Órgão Público Responsável *</label>
                <input required type="text" placeholder="Ex: Secretaria de Saúde do Município de Campinas" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071D41] mb-1.5">Título Resumido do Problema *</label>
              <input required type="text" placeholder="Ex: Lentidão na triagem manual de pedidos de isenção tarifária" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071D41] mb-1.5">Descrição Detalhada do Gargalo Atual *</label>
              <textarea required rows={4} placeholder="Descreva como o processo funciona hoje, qual o volume mensal de demandas, quantas horas de trabalho são consumidas e qual o impacto para o cidadão..." className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-[#1351B4]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Área de Política Pública *</label>
                <select className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                  <option>Saúde</option>
                  <option>Educação</option>
                  <option>Segurança Pública</option>
                  <option>Assistência Social</option>
                  <option>Gestão e Planejamento</option>
                  <option>Meio Ambiente</option>
                  <option>Justiça e Direitos Humanos</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Existem dados digitalizados disponíveis para treinamento?</label>
                <select className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                  <option>Sim, dados estruturados em banco de dados</option>
                  <option>Sim, documentos em PDF / digitalizados</option>
                  <option>Parcialmente</option>
                  <option>Não, precisaria ser coletado</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#1351B4] shrink-0 mt-0.5" />
              <span>Sua demanda será submetida à curadoria da ENAP e publicada no Banco de Problemas em conformidade com as diretrizes de transparência ativa.</span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button 
                type="button" 
                onClick={() => onNavigate('desafios-problemas-hub')}
                className="text-xs font-bold text-gray-500 hover:text-gray-900"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-sm px-8 py-3 rounded-full flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Problema para Análise</span>
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
};
