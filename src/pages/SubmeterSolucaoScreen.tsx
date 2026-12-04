import React, { useState, useEffect } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Check, ChevronRight, ChevronDown, User, Target, Landmark, Share2, CheckSquare, FileText, Send } from 'lucide-react';

interface SubmeterSolucaoScreenProps {
  initialStep?: number;
  isExpandedReview?: boolean;
  onNavigate: (screenId: string) => void;
}

export const SubmeterSolucaoScreen: React.FC<SubmeterSolucaoScreenProps> = ({
  initialStep = 1,
  isExpandedReview = false,
  onNavigate
}) => {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    identificacao: isExpandedReview,
    solucao: isExpandedReview,
    soberania: isExpandedReview,
    compartilhamento: isExpandedReview,
    instrucoes: isExpandedReview,
  });

  useEffect(() => {
    setCurrentStep(initialStep);
  }, [initialStep]);

  const steps = [
    { num: 1, title: 'Identificação', nextLabel: 'Solução' },
    { num: 2, title: 'Uso e Soberania', nextLabel: 'Compartilhamento' },
    { num: 3, title: 'Compartilhamento', nextLabel: 'Solução' },
    { num: 4, title: 'Solução', nextLabel: 'Instruções' },
    { num: 5, title: 'Instruções', nextLabel: 'Revisão' },
  ];

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Formulário de submissão de solução' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Title */}
        <h1 className="font-rawline font-bold text-3xl sm:text-4xl text-[#071D41]">
          Formulário de submissão de solução
        </h1>

        {/* Stepper Progress Bar */}
        <div className="w-full bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs flex flex-col gap-4">
          
          <div className="flex items-center justify-between relative px-2 sm:px-8">
            {/* Horizontal Line behind circles */}
            <div className="absolute top-1/2 left-8 right-8 h-1 bg-gray-200 -translate-y-1/2 z-0" />
            
            {steps.map((st) => {
              const isPassed = currentStep > st.num;
              const isCurrent = currentStep === st.num;
              return (
                <button
                  key={st.num}
                  onClick={() => setCurrentStep(st.num)}
                  className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    isCurrent 
                      ? 'bg-[#155BCB] text-white ring-4 ring-blue-100 shadow-md' 
                      : isPassed 
                        ? 'bg-emerald-600 text-white' 
                        : 'bg-white border-2 border-gray-300 text-gray-400 group-hover:border-blue-400'
                  }`}>
                    {isPassed ? <Check className="w-5 h-5 stroke-[2.5]" /> : st.num}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold px-2">
            <span>Etapa {currentStep} de 5</span>
            <span>
              {currentStep < 5 ? `próximo: ${steps[currentStep]?.title || 'Revisão'}` : 'pronto para envio'}
            </span>
          </div>

        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-bbsia-card p-6 sm:p-10 flex flex-col gap-8">
          
          {/* ETAPA 1: Identificação */}
          {currentStep === 1 && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-150">
              <h2 className="font-rawline font-bold text-2xl text-[#1351B4]">
                1. Identificação
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Nome completo *</label>
                  <input type="text" defaultValue="Maria Joana da Silva" placeholder="Ex: Maria Joana da Silva" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Cargo *</label>
                  <input type="text" defaultValue="Analista de Dados Públicos" placeholder="Ex: Analista de Dados Públicos" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">E-mail institucional *</label>
                  <input type="email" defaultValue="maria.silva@justica.gov.br" placeholder="Ex: maria.silva@instituicao.gov.br" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Telefone *</label>
                  <input type="tel" defaultValue="(61) 98765-4321" placeholder="Ex: (11) 91234-5678" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Órgão / Entidade / Empresa *</label>
                  <input type="text" defaultValue="Ministério da Justiça e Segurança Pública" placeholder="Ex: Ministério da Ciência e Tecnologia" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Nível de governo *</label>
                  <select defaultValue="Federal" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]">
                    <option value="Federal">Federal</option>
                    <option value="Estadual">Estadual</option>
                    <option value="Municipal">Municipal</option>
                    <option value="Distrital">Distrital</option>
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-4 md:col-span-2">
                  <div className="col-span-1">
                    <label className="block text-xs font-bold text-[#071D41] mb-1.5">Estado (UF) *</label>
                    <input type="text" defaultValue="DF" placeholder="Ex: DF" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-[#071D41] mb-1.5">Cidade / Município *</label>
                    <input type="text" defaultValue="Brasília" placeholder="Ex: Brasília" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#1351B4]" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 2: Uso e Soberania */}
          {currentStep === 2 && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-150">
              <h2 className="font-rawline font-bold text-2xl text-[#1351B4]">
                2. Uso e Soberania
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Nível de Maturidade da Solução *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['Conceito / P&D', 'Piloto em Validação', 'Produção em Escala'].map((st, i) => (
                      <label key={st} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50/50">
                        <input type="radio" name="maturidade" defaultChecked={i === 1} className="text-[#1351B4]" />
                        <span className="text-xs font-semibold text-gray-800">{st}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Dependências de Infraestrutura e Nuvem *</label>
                  <select defaultValue="100% Local / On-premise" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                    <option>100% Local / On-premise (Soberania Total)</option>
                    <option>Nuvem Pública Soberana (Datacenter no Brasil)</option>
                    <option>API Externa / Multi-Cloud</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Tipos de Dados Processados *</label>
                  <textarea rows={3} defaultValue="Processa apenas dados públicos e manifestações desidentificadas sem dados pessoais sensíveis conforme a LGPD." className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-[#1351B4]" />
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 3: Compartilhamento */}
          {currentStep === 3 && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-150">
              <h2 className="font-rawline font-bold text-2xl text-[#1351B4]">
                3. Compartilhamento
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">URL do Repositório Git (Público ou Institucional) *</label>
                  <input type="url" defaultValue="https://gitlab.softwarepublico.gov.br/bbsia/solucao-atendimento" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Licença Aberta Adotada *</label>
                  <select defaultValue="GPL v3" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                    <option>Software Público Brasileiro (GPL v3)</option>
                    <option>Apache License 2.0</option>
                    <option>MIT License</option>
                    <option>Open Government License</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Documentação da API / Swagger</label>
                  <input type="url" defaultValue="https://api.justica.gov.br/docs" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 4: Solução */}
          {currentStep === 4 && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-150">
              <h2 className="font-rawline font-bold text-2xl text-[#1351B4]">
                4. A Solução
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Título da Solução *</label>
                  <input type="text" defaultValue="Assistente Inteligente de Atendimento ao Cidadão" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Qual problema público ela soluciona? *</label>
                  <textarea rows={3} defaultValue="Filas de espera de até 14 dias para respostas a dúvidas frequentes sobre serviços e requerimentos de direitos do cidadão." className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg p-3 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#071D41] mb-1.5">Descrição Técnica do Algoritmo e Pipeline *</label>
                  <textarea rows={3} defaultValue="Pipeline RAG composto por embeddings BERTimbau, base vetorial PostgreSQL pgvector e modelo Llama 3 8B ajustado para respostas com citação de fontes legais." className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg p-3 text-sm" />
                </div>
              </div>
            </div>
          )}

          {/* ETAPA 5: Instruções & Revisão */}
          {currentStep === 5 && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-rawline font-bold text-2xl text-[#1351B4]">
                    5. Instruções e Revisão Geral
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Conclua as instruções e confira todos os dados cadastrados antes de submeter para avaliação do comitê.
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('submeter-revisao-aberto')}
                  className="text-xs font-bold text-[#155BCB] hover:underline"
                >
                  Expandir todas as seções
                </button>
              </div>

              {/* Accordion de Revisão */}
              <div className="flex flex-col gap-3">
                {[
                  { key: 'identificacao', title: '1. Identificação do Responsável e Órgão', desc: 'Maria Joana da Silva • Ministério da Justiça e Segurança Pública (DF)' },
                  { key: 'soberania', title: '2. Uso, Soberania e Dados', desc: 'Piloto • 100% On-Premise / Soberania Local • Conformidade com LGPD' },
                  { key: 'compartilhamento', title: '3. Repositório e Licenças', desc: 'GitLab Software Público • Licença GPL v3 • Documentação OpenAPI' },
                  { key: 'solucao', title: '4. Descrição da Solução e Arquitetura', desc: 'Assistente Inteligente de Atendimento • RAG com BERTimbau e Llama 3' },
                  { key: 'instrucoes', title: '5. Requisitos e Instruções de Execução', desc: 'Docker Compose pré-configurado • Requisitos: 16GB RAM, Linux Ubuntu' },
                ].map((sec) => (
                  <div key={sec.key} className="border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggleSection(sec.key)}
                      className="w-full p-4 bg-gray-50 hover:bg-gray-100/80 flex items-center justify-between text-left transition-colors"
                    >
                      <div>
                        <h4 className="font-bold text-sm text-[#071D41]">{sec.title}</h4>
                        <p className="text-xs text-gray-500 mt-0.5">{sec.desc}</p>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${expandedSections[sec.key] ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedSections[sec.key] && (
                      <div className="p-4 bg-white text-xs text-gray-700 border-t border-gray-200 space-y-1">
                        <div>Informações revisadas e validadas conforme os critérios de catalogação do BBSIA.</div>
                        <div className="text-emerald-700 font-semibold flex items-center gap-1 mt-2">
                          <Check className="w-3.5 h-3.5" /> Pronto para submissão
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* Action Navigation Buttons */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(s => Math.max(1, s - 1))}
              disabled={currentStep === 1}
              className="border border-[#1351B4] text-[#1351B4] hover:bg-blue-50 disabled:opacity-40 disabled:pointer-events-none font-rawline font-bold text-sm px-8 py-2.5 rounded-full transition-colors"
            >
              Voltar
            </button>

            {currentStep < 5 ? (
              <button
                onClick={() => setCurrentStep(s => Math.min(5, s + 1))}
                className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm px-8 py-2.5 rounded-full shadow-sm transition-all active:scale-95 flex items-center gap-2"
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onNavigate('feedback-sucesso')}
                className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm px-8 py-2.5 rounded-full shadow-md transition-all active:scale-95 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submeter solução</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
