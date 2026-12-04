import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Star, GitFork, ExternalLink, Download, FileText, CheckCircle2, ShieldCheck, Cpu, Code2 } from 'lucide-react';

interface RecursoDetalheScreenProps {
  onNavigate: (screenId: string) => void;
}

export const RecursoDetalheScreen: React.FC<RecursoDetalheScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Recursos Reutilizáveis', screenId: 'recursos-lista' },
            { label: 'Assistente Inteligente de Atendimento ao Cidadão' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Section Aberta Container */}
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-bbsia-card p-6 sm:p-10 flex flex-col gap-8">
          
          {/* Top Meta & Title */}
          <div className="flex flex-col gap-3 border-b border-gray-100 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#71767A]">
                EDUCAÇÃO
              </span>
              <div className="bg-[#EDF5FF] text-[#155BCB] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                Piloto em Validação
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
                <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
                <span>4.6 (28 avaliações)</span>
              </div>
              <span className="text-xs text-[#71767A] font-medium">v1.3</span>
              <span className="text-xs text-[#8D9297]">• Atualizado em Outubro/2026</span>
            </div>

            <h1 className="font-rawline font-bold text-2xl sm:text-4xl text-[#071D41] leading-tight">
              Assistente Inteligente de Atendimento ao Cidadão
            </h1>

            <p className="font-rawline text-sm text-[#71767A] font-medium">
              Desenvolvido pelo Ministério da Justiça e Segurança Pública
            </p>
          </div>

          {/* Grid Layout: Main info (Col 8) + Sidebar Actions (Col 4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Content (Col 8) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Resumo */}
              <div>
                <h2 className="font-rawline font-bold text-lg text-[#1351B4] mb-3">
                  Descrição Geral do Recurso
                </h2>
                <p className="text-sm text-[#071D41]/90 leading-relaxed">
                  Solução completa baseada em microsserviços para atendimento, triagem de dúvidas frequentes e autoatendimento com modelos de linguagem soberanos (LLM). O sistema inclui camada de anonimização prévia de dados sensíveis (LGPD), suporte a múltiplos canais (web, WhatsApp e Telegram) e painel analítico de resolutividade.
                </p>
              </div>

              {/* Tags Técnicas */}
              <div>
                <h3 className="font-rawline font-bold text-sm text-[#071D41] mb-2">
                  Capacidades e Tecnologias
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Processamento de Linguagem Natural', 'Python 3.11', 'PyTorch', 'Docker', 'FastAPI', 'PostgreSQL pgvector', 'RAG'].map((tech) => (
                    <span key={tech} className="bg-[#EDF5FF] text-[#155BCB] font-semibold text-xs px-3 py-1 rounded-full border border-blue-200/50">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Requisitos de Infraestrutura */}
              <div className="bg-[#FCFCFC] p-5 rounded-xl border border-gray-200">
                <h3 className="font-rawline font-bold text-sm text-[#1351B4] mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#1351B4]" />
                  <span>Requisitos Mínimos para Implantação</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#071D41]">
                  <div>• <strong>Processamento:</strong> 4 vCPUs ou GPU dedicada com 12GB VRAM</div>
                  <div>• <strong>Memória RAM:</strong> 16 GB mínimo recomendado</div>
                  <div>• <strong>Armazenamento:</strong> 50 GB SSD para embeddings e logs</div>
                  <div>• <strong>Ambiente:</strong> Linux Ubuntu 22.04 LTS / Docker Engine 24+</div>
                </div>
              </div>

              {/* Código de Exemplo de Deploy */}
              <div>
                <h3 className="font-rawline font-bold text-sm text-[#071D41] mb-2 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#1351B4]" />
                  <span>Instalação Rápida via Docker Compose</span>
                </h3>
                <div className="bg-[#071D41] text-white p-4 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed">
                  <pre>
{`# 1. Clonar o repositório público do BBSIA
git clone https://gitlab.softwarepublico.gov.br/bbsia/assistente-atendimento.git

# 2. Configurar as variáveis de ambiente
cp .env.example .env

# 3. Inicializar os containers com inferência local
docker compose up -d`}
                  </pre>
                </div>
              </div>

            </div>

            {/* Sidebar Actions & Metadata (Col 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Action Box */}
              <div className="bg-[#EDF5FF] p-6 rounded-2xl border border-[#C5D4EB] flex flex-col gap-3">
                <button className="w-full bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all">
                  <GitFork className="w-4 h-4" />
                  <span>Acessar Repositório (GitLab)</span>
                </button>
                <button className="w-full border border-[#1351B4] text-[#1351B4] hover:bg-white/60 font-rawline font-bold text-sm py-2.5 rounded-full flex items-center justify-center gap-2 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>Baixar Pacote de Deploy (.zip)</span>
                </button>
              </div>

              {/* Informações Institucionais */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col gap-3 text-xs text-[#071D41]">
                <h4 className="font-rawline font-bold text-sm text-[#071D41] mb-1">
                  Governança e Licença
                </h4>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Licença:</strong> Software Público Brasileiro (GPL v3)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span><strong>Nível de Soberania:</strong> 100% On-Premise / Nuvem Local</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1351B4] shrink-0" />
                  <span><strong>Documentação:</strong> Swagger OpenAPI v3.1</span>
                </div>
              </div>

              {/* Botão voltar */}
              <button 
                onClick={() => onNavigate('recursos-lista')}
                className="text-xs font-bold text-[#1351B4] hover:underline text-center"
              >
                ← Voltar para listagem de recursos
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
