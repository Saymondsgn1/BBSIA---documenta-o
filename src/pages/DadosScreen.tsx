import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { BannerCompact } from '../components/common/BannerCompact.tsx';
import { TriadeSearch } from '../components/common/TriadeSearch.tsx';
import { Pagination } from '../components/common/Pagination.tsx';
import { MOCK_DATASETS } from '../data/mockData.ts';
import { Database, Download, FileText, Info, ShieldAlert, ArrowRight, ExternalLink } from 'lucide-react';

interface DadosScreenProps {
  initialOpenedId?: string | null;
  showOverlay?: boolean;
  onNavigate: (screenId: string) => void;
}

export const DadosScreen: React.FC<DadosScreenProps> = ({
  initialOpenedId = null,
  showOverlay = false,
  onNavigate
}) => {
  const [openedId, setOpenedId] = useState<string | null>(initialOpenedId);
  const [overlayActive, setOverlayActive] = useState<boolean>(showOverlay);

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: openedId ? 'Dados para IA' : 'Bases e Dados para IA', screenId: openedId ? 'dados-catalogo' : undefined },
            ...(openedId ? [{ label: 'Ficha Técnica do Dataset' }] : [])
          ]} 
          onNavigate={onNavigate}
        />

        {/* Banner */}
        <BannerCompact
          category="DADOS PARA INTELIGÊNCIA ARTIFICIAL"
          title="Bases e Dados para Treinamento"
          description="Catálogo de bases governamentais abertas, corpus textuais, dados tabulares e conjuntos de imagens curados para desenvolvimento e validação de IA."
          icon="database"
        />

        {/* Overlay Popover Demonstrator if requested */}
        {overlayActive && (
          <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl shadow-lg flex items-start gap-3 animate-in fade-in">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-xs text-amber-900 uppercase">
                Overlay • Campo Volátil (Node #7230:125759)
              </h4>
              <p className="text-xs text-amber-800 mt-0.5">
                Dados sujeitos a atualização frequente (streaming ou lotes diários) que exigem reindexação periódica no pipeline de treinamento e governança contínua.
              </p>
            </div>
            <button 
              onClick={() => setOverlayActive(false)}
              className="text-xs font-bold text-amber-700 hover:underline"
            >
              Fechar
            </button>
          </div>
        )}

        {/* If viewing single dataset detail (Dados - aberto) */}
        {openedId ? (
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-bbsia-card p-6 sm:p-10 flex flex-col gap-8">
            <div className="flex flex-col gap-3 border-b border-gray-100 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#EDF5FF] text-[#1351B4] text-xs font-bold px-3 py-1 rounded-full">
                  Parquet / JSONL
                </span>
                <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-semibold">
                  Dados Abertos (CC0)
                </span>
                <span className="text-xs text-gray-400 font-mono">48.5 GB</span>
              </div>

              <h1 className="font-rawline font-bold text-2xl sm:text-4xl text-[#071D41]">
                Corpus de Jurisprudência Unificada Brasileira (CJUB)
              </h1>
              <p className="text-sm text-gray-600 font-medium">
                Publicado pelo Conselho Nacional de Justiça (CNJ)
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div>
                  <h3 className="font-rawline font-bold text-lg text-[#1351B4] mb-2">
                    Dicionário e Estrutura dos Dados
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    Contém mais de 12.4 milhões de acórdãos judiciais íntegros categorizados pelos ramos do direito (Administrativo, Tributário, Previdenciário, Penal e Civil). Todos os números de CPF, endereços e nomes de partes em processos de segredo de justiça foram anonimizados com técnica de Named Entity Recognition (NER).
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-xs font-mono space-y-1 text-gray-800">
                    <div>{`{ "id_acordao": "TRF1-2026-9812", "tribunal": "TRF-1", "ano": 2026,`}</div>
                    <div>{`  "classe_processual": "Recurso Inominado", "ementa": "...",`}</div>
                    <div>{`  "tags_tema": ["Previdenciário", "Benefício Rural"], "campo_volatil": false }`}</div>
                  </div>
                </div>

                {/* Botão de abrir overlay */}
                <button
                  onClick={() => setOverlayActive(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#155BCB] hover:underline self-start"
                >
                  <Info className="w-4 h-4" />
                  <span>Ver detalhes do Overlay de Campo Volátil</span>
                </button>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="bg-[#EDF5FF] p-6 rounded-2xl border border-[#C5D4EB] flex flex-col gap-3">
                  <button className="w-full bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all">
                    <Download className="w-4 h-4" />
                    <span>Baixar Dataset (.parquet)</span>
                  </button>
                  <button className="w-full border border-[#1351B4] text-[#1351B4] hover:bg-white/60 font-rawline font-bold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>Portal Dados.gov.br</span>
                  </button>
                </div>

                <button
                  onClick={() => setOpenedId(null)}
                  className="text-xs font-bold text-[#1351B4] hover:underline text-center mt-2"
                >
                  ← Voltar ao catálogo de dados
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Catálogo normal de dados */
          <>
            <TriadeSearch 
              placeholder="Buscar bases de dados, dicionários, formatos ou órgãos..."
              showViewToggle={false}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {MOCK_DATASETS.map((ds) => (
                <div
                  key={ds.id}
                  onClick={() => setOpenedId(ds.id)}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-bbsia-card hover:shadow-bbsia-elevated hover:border-[#1351B4]/40 transition-all flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-[#EDF5FF] text-[#1351B4] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {ds.format}
                      </span>
                      <span className="text-xs font-mono text-gray-500 font-semibold">{ds.size}</span>
                    </div>

                    <h3 className="font-rawline font-bold text-lg text-[#071D41] group-hover:text-[#1351B4] transition-colors mb-1">
                      {ds.title}
                    </h3>
                    <p className="text-xs text-[#71767A] mb-3">
                      {ds.organization}
                    </p>

                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4">
                      {ds.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {ds.tags.map(t => (
                        <span key={t} className="text-[11px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#155BCB]">
                    <span>{ds.records}</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Ver dataset <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Pagination totalItems={25} itemsPerPage={6} />
          </>
        )}

      </div>
    </div>
  );
};
