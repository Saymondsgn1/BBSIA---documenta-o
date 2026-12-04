import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Star, Download, Code2, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ModeloDetalheScreenProps {
  onNavigate: (screenId: string) => void;
}

export const ModeloDetalheScreen: React.FC<ModeloDetalheScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Modelos Abertos', screenId: 'modelos-v1' },
            { label: 'BERTimbau Base PT-BR' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Card aberto */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-bbsia-card p-6 sm:p-10 flex flex-col gap-8">
          
          <div className="flex flex-col gap-3 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-3">
              <span className="bg-[#EDF5FF] text-[#1351B4] text-xs font-semibold px-3 py-1 rounded-full">
                Processamento de Linguagem Natural
              </span>
              <span className="text-xs text-gray-500">Licença: Apache 2.0</span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
                <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
                <span>4.9</span>
              </div>
            </div>

            <h1 className="font-rawline font-bold text-3xl sm:text-4xl text-[#071D41]">
              BERTimbau Base PT-BR (NeuralMind / IBICT)
            </h1>
            <p className="text-sm text-gray-600">
              Modelo pré-treinado para língua portuguesa brasileira com 110 milhões de parâmetros.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div>
                <h3 className="font-rawline font-bold text-lg text-[#1351B4] mb-2">
                  Visão Geral e Benchmarks
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Treinado na infraestrutura de supercomputação Santos Dumont em conjunto com o IBICT. Avaliado nos benchmarks ASSIN 2 (similaridade semântica e reconhecimento de inferência textual) e B2W-Reviews com acurácia superior a 92.4%.
                </p>
              </div>

              <div>
                <h3 className="font-rawline font-bold text-base text-[#071D41] mb-2 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#1351B4]" />
                  <span>Exemplo de Inferência em Python (Transformers)</span>
                </h3>
                <div className="bg-[#071D41] text-white p-4 rounded-xl font-mono text-xs overflow-x-auto">
                  <pre>
{`from transformers import AutoTokenizer, AutoModelForMaskedLM

tokenizer = AutoTokenizer.from_pretrained('neuralmind/bert-base-portuguese-cased')
model = AutoModelForMaskedLM.from_pretrained('neuralmind/bert-base-portuguese-cased')

texto = "O Banco Brasileiro de Soluções de IA promove a [MASK] governamental."
# Retorna embeddings e predição contextual do token mascarado`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-[#EDF5FF] p-6 rounded-2xl border border-[#C5D4EB] flex flex-col gap-3">
                <button className="w-full bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all">
                  <Download className="w-4 h-4" />
                  <span>Baixar Pesos (420 MB)</span>
                </button>
                <button className="w-full border border-[#1351B4] text-[#1351B4] hover:bg-white/60 font-rawline font-bold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  <span>Hugging Face Hub</span>
                </button>
              </div>

              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 text-xs text-gray-700 space-y-2">
                <div><strong>Formato dos Pesos:</strong> Safetensors / PyTorch .bin</div>
                <div><strong>Tamanho do Vocabulário:</strong> 29.794 tokens</div>
                <div><strong>Tamanho de Contexto:</strong> 512 tokens</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
