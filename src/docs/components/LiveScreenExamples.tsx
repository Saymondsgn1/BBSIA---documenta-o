import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Bot,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Globe,
  Heart,
  Home,
  Info,
  Landmark,
  Layers,
  MessageSquare,
  Plus,
  Scale,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  SquarePen,
  Star,
} from 'lucide-react';
import {
  CAP03_COMPONENT_BY_MOCKUP_ID,
  CardSolucaoCompactoExample,
} from './LiveComponentExamples.tsx';

/* ---------- Shared Mini UI Primitives for Live Screen Reproductions ---------- */

const MiniBbsiaHeader: React.FC<{
  active?: string;
  compact?: boolean;
}> = ({ active = 'Início', compact = false }) => (
  <div
    className={`w-full bg-[#1351B4] text-white flex flex-wrap items-center justify-between gap-2 ${
      compact ? 'px-3 py-2' : 'px-4 sm:px-6 py-2.5'
    }`}
  >
    <div className="flex items-center gap-2 min-w-0">
      <img
        src="/assets/logo-brand-mark.svg"
        alt="BBSIA"
        className="w-5 h-3.5 object-contain shrink-0"
      />
      <span
        className={`font-rawline font-medium text-white truncate ${
          compact ? 'text-[9px]' : 'text-[11px]'
        }`}
      >
        Banco Brasileiro de Soluções em IA
      </span>
    </div>

    <div
      className={`hidden sm:flex items-center ${
        compact ? 'gap-2.5 text-[9px]' : 'gap-4 text-[11px]'
      } font-rawline font-semibold`}
    >
      {['Início', 'Soluções', 'Recursos', 'Dados', 'Modelos'].map((nav) => (
        <span
          key={nav}
          className={
            nav === active
              ? 'text-white border-b border-white pb-0.5'
              : 'text-white/90'
          }
        >
          {nav}
        </span>
      ))}
    </div>

    <div className="flex items-center gap-1.5 shrink-0">
      <span
        className="w-4 h-4 rounded-full border border-white/60 inline-flex items-center justify-center text-[9px]"
        aria-hidden="true"
      >
        ◐
      </span>
      <span
        className={`rounded-full bg-white text-[#1351B4] font-rawline font-semibold inline-flex items-center gap-1 ${
          compact ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-[10px]'
        }`}
      >
        <Plus className="w-2.5 h-2.5" />
        Submeter solução
      </span>
      <span
        className={`rounded-full border border-white text-white font-rawline font-semibold ${
          compact ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-[10px]'
        }`}
      >
        Seja voluntário (a)
      </span>
    </div>
  </div>
);

const MiniBreadcrumb: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-rawline text-[#155BCB]">
    <Home className="w-3 h-3 text-[#155BCB]" />
    {items.map((item, i) => (
      <React.Fragment key={i}>
        <ChevronRight className="w-3 h-3 text-[#8D9297]" />
        <span className={i === items.length - 1 ? 'text-[#71767A]' : 'font-medium'}>
          {item}
        </span>
      </React.Fragment>
    ))}
  </div>
);

const MiniSolutionCard: React.FC<{
  category?: string;
  compact?: boolean;
}> = ({ category = 'EDUCAÇÃO', compact = false }) => (
  <div
    className={`rounded-[6px] bg-white border border-[#DFE1E2] flex flex-col justify-between ${
      compact ? 'p-2.5 space-y-1.5' : 'p-3 space-y-2'
    }`}
  >
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-1">
        <span className="font-rawline font-bold text-[8px] uppercase text-[#71767A]">
          {category}
        </span>
        <span className="inline-flex items-center gap-1 rounded bg-[#F0F0F0] px-1.5 py-0.5 text-[8px] font-semibold text-[#71767A]">
          <span className="w-1 h-1 rounded-full bg-[#8D9297]" />
          Piloto
        </span>
      </div>
      <div className="font-rawline font-bold text-[10px] leading-[13px] text-[#1351B4]">
        Assistente Inteligente De Atendimento Ao Cidadão
      </div>
      <div className="font-rawline text-[8px] text-[#8D9297]">
        Ministério da Justiça
      </div>
      <p className="font-rawline text-[8px] leading-[11px] text-[#3D4551]">
        Lorem ipsum dolor sit amet consectetur. Vitae duis quisque purus arcu malesuada amet scelerisque sociis.
      </p>
      <div className="flex flex-wrap gap-1 pt-0.5">
        {['Imagem computacional', 'Pytorch', 'Docker', 'Docker'].map((t, i) => (
          <span
            key={i}
            className="rounded-full bg-[#EDF5FF] px-1.5 py-0.5 text-[7px] font-semibold text-[#155BCB]"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
    <div className="pt-1.5 border-t border-[#E5E9F0] flex items-center justify-between text-[8px] text-[#71767A]">
      <span className="inline-flex items-center gap-1.5 font-bold">
        <span className="inline-flex items-center gap-0.5">
          <Star className="w-2.5 h-2.5 fill-[#FFCD07] text-[#FFCD07]" />
          4.6
        </span>
        <span className="text-[#CCCCCC]">|</span>
        <span>v1.3</span>
      </span>
      <ArrowRight className="w-2.5 h-2.5 text-[#155BCB]" />
    </div>
  </div>
);

const MiniStepper: React.FC = () => (
  <div className="space-y-1.5">
    <div className="flex items-center justify-between gap-1">
      {[1, 2, 3, 4, 5].map((step, i) => (
        <React.Fragment key={step}>
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
              step < 5
                ? 'border-[1.5px] border-[#155BCB] text-[#155BCB] bg-white'
                : 'bg-[#155BCB] text-white'
            }`}
          >
            {step < 5 ? <Check className="w-3.5 h-3.5" /> : '5'}
          </div>
          {i < 4 && <div className="flex-1 h-[1.5px] bg-[#155BCB]" />}
        </React.Fragment>
      ))}
    </div>
    <div className="font-rawline text-[9px] text-[#8D9297]">Etapa 5 de 5</div>
  </div>
);

const MiniFilterStrip: React.FC = () => (
  <div className="flex flex-wrap items-center justify-between gap-2 text-[9px]">
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="inline-flex items-center gap-1 text-[#71767A] font-semibold">
        <SlidersHorizontal className="w-3 h-3 text-[#8D9297]" />
        Filtros:
      </span>
      {[
        'Capacidade Técnica',
        'Tema Prioritário',
        'Fase da Política',
        'Maturidade',
        'Órgão',
      ].map((f) => (
        <span
          key={f}
          className="inline-flex items-center gap-1 rounded-full bg-white border border-[#C6CACE] px-2 py-0.5 text-[#565C65]"
        >
          <span>{f}</span>
          <ChevronDown className="w-2.5 h-2.5" />
        </span>
      ))}
    </div>
    <span className="font-rawline font-bold text-[#155BCB] underline">
      Limpar Filtros
    </span>
  </div>
);

/* ---------- 11 Cap 04 Live Screen Examples ---------- */

/**
 * 1. Cap 04.03 · Exemplo · abertura da Home (node 10372:2897)
 */
export const HomeAberturaScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] overflow-hidden border border-[#C5D4EB] bg-white shadow-[0_2px_10px_rgba(7,29,65,0.08)]">
    <MiniBbsiaHeader active="Início" />

    <div
      className="relative px-6 sm:px-10 py-10 sm:py-12 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6"
      style={{
        background:
          'radial-gradient(ellipse 65% 60% at 85% 35%, rgba(0,168,150,0.45) 0%, rgba(21,91,203,0) 70%), radial-gradient(ellipse 50% 50% at 70% 20%, rgba(56,182,255,0.35) 0%, rgba(19,81,180,0) 65%), linear-gradient(135deg, #071D41 0%, #0B419C 30%, #1351B4 62%, #0E8F98 100%)',
      }}
    >
      <div className="max-w-[660px] space-y-5 z-10">
        <div className="space-y-2">
          <h5 className="font-rawline font-extrabold text-[30px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-white">
            IA para o bem público.
          </h5>
          <p className="font-rawline font-medium text-[14px] sm:text-[16px] leading-[22px] text-white/95">
            Um ecossistema nacional que permite aos órgãos públicos encontrar, compartilhar, reutilizar e desenvolver soluções de Inteligência Artificial para resolver desafios de interesse público conjuntamente.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[240px] max-w-[460px] rounded-full bg-white flex items-center overflow-hidden shadow-sm">
            <input
              type="text"
              readOnly
              tabIndex={-1}
              aria-label="Campo ilustrativo de busca na Home"
              placeholder="Base, API, software público ou tipo de dado..."
              className="flex-1 min-w-0 px-4 py-2 font-rawline italic text-[11px] text-[#071D41] placeholder:text-[#8D9297] focus:outline-none"
            />
            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              className="bg-[#155BCB] text-white font-rawline font-bold text-[12px] px-5 py-2 inline-flex items-center gap-1.5 shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              Buscar
            </button>
          </div>
          <span className="rounded-full border border-white/90 text-white font-rawline font-semibold text-[12px] px-4 py-2 inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Explorar Soluções
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Soluções', 'Recursos', 'Dados', 'Modelos'].map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-white/25 backdrop-blur-xs text-white font-rawline font-semibold text-[11px] px-3 py-1"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <img
        src="/assets/mascote-arara.png"
        alt="Mascote Arara BBSIA"
        className="w-[180px] sm:w-[240px] h-auto object-contain shrink-0 drop-shadow-xl"
      />
    </div>
  </div>
);

/**
 * 2. Cap 04.04 · Busca no banco V1 · Com resultados (node 10389:41860)
 */
export const BuscaV1ScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] overflow-hidden border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)]">
    <MiniBbsiaHeader active="Recursos" compact />
    <div className="p-4 space-y-3 text-[#071D41]">
      <MiniBreadcrumb items={['Recursos reutilizáveis']} />

      <div className="space-y-1">
        <div className="font-rawline font-bold text-[15px]">Buscar no banco</div>
        <p className="font-rawline text-[10px] text-[#565C65]">
          Um só campo para soluções de IA, dados públicos e bases reutilizáveis. pesquise pelo problema que você tem em mãos, mesmo sem saber o nome da solução.
        </p>
      </div>

      <div className="rounded-full border border-[#DFE1E2] bg-white flex items-center overflow-hidden shadow-xs">
        <span className="flex-1 px-3 py-1 text-[10px] text-[#071D41]">API</span>
        <span className="bg-[#155BCB] text-white font-bold text-[10px] px-3.5 py-1.5 inline-flex items-center gap-1">
          <Search className="w-3 h-3" />
          Buscar
        </span>
      </div>

      <div className="flex flex-wrap gap-1">
        {['Cases de IA', 'Modelos', 'Prompts', 'APIS', 'Guias', 'Frameworks', 'Eventos'].map(
          (c) => (
            <span
              key={c}
              className="rounded-full bg-[#EDF5FF] text-[#155BCB] px-2 py-0.5 font-semibold text-[8px]"
            >
              {c}
            </span>
          )
        )}
      </div>

      <MiniFilterStrip />

      {/* Institutional shortcut cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {[
          { org: 'Judiciário', count: '555 soluções', icon: Scale },
          { org: 'Ministério do Trabalho', count: '7 soluções', icon: Building2 },
          { org: 'AGU', count: '7 soluções', icon: Landmark },
          { org: 'Receita Federal Brasileira', count: '10 soluções', icon: Landmark },
          { org: 'IBICT', count: '7 soluções', icon: Building2 },
        ].map(({ org, count, icon: Icon }) => (
          <div
            key={org}
            className="rounded-[4px] bg-[#EDF5FF]/70 border border-[#D4E5FF] p-2 space-y-1"
          >
            <Icon className="w-3 h-3 text-[#155BCB]" />
            <div className="font-rawline font-bold text-[9px] text-[#1351B4] leading-tight truncate">
              {org}
            </div>
            <div className="text-[8px] text-[#71767A]">{count}</div>
          </div>
        ))}
      </div>

      {/* Soluções de IA */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-rawline font-bold text-[11px] text-[#1351B4]">
            Soluções de IA <span className="font-normal text-[9px] text-[#8D9297]">23 resultados</span>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <MiniSolutionCard compact />
          <MiniSolutionCard compact />
          <MiniSolutionCard compact />
        </div>
        <div className="text-right font-rawline font-bold text-[9px] text-[#155BCB] underline">
          Ver todos os dados
        </div>
      </div>

      {/* Modelos */}
      <div className="space-y-1.5">
        <div className="font-rawline font-bold text-[11px] text-[#1351B4]">
          Modelos <span className="font-normal text-[9px] text-[#8D9297]">23 resultados</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            { name: 'Manacá-1B', org: 'LNCC — Instituto de IA, em cooperação com NII/LLM-jp (Japão)', iconBg: 'bg-[#F5F6F7]' },
            { name: 'Mistral 3', org: 'Mistral AI (França)', iconBg: 'bg-[#FFF3E0]' },
          ].map((m) => (
            <div
              key={m.name}
              className="rounded-[6px] border border-[#DFE1E2] bg-white p-2 flex items-center gap-2.5"
            >
              <div
                className={`w-10 h-10 rounded-[4px] ${m.iconBg} border border-[#E5E9F0] flex items-center justify-center shrink-0`}
              >
                <Bot className="w-5 h-5 text-[#71767A]" />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="font-rawline font-bold text-[10px] text-[#155BCB] underline">
                  {m.name}
                </div>
                <div className="text-[8px] text-[#8D9297] truncate">{m.org}</div>
                <div className="flex gap-1">
                  {['Cases de IA', 'Modelos', 'Eventos'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#EDF5FF] text-[#155BCB] px-1.5 py-0.5 text-[7px] font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-right font-rawline font-bold text-[9px] text-[#155BCB] underline">
          Ver todos os Modelos
        </div>
      </div>

      {/* Recursos de IA */}
      <div className="space-y-1.5">
        <div className="font-rawline font-bold text-[11px] text-[#1351B4]">
          Recursos de IA <span className="font-normal text-[9px] text-[#8D9297]">23 resultados</span>
        </div>
        <div className="divide-y divide-[#DFE1E2] border-y border-[#DFE1E2]">
          {[
            { title: 'Lorem ipsum dolor sit amet Lorem ipsum', status: 'Piloto', bg: 'bg-[#FFF5C2] text-[#947100]' },
            { title: 'Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet', status: 'MVP', bg: 'bg-[#FFF5C2] text-[#947100]' },
            { title: 'Lorem ipsum dolor sit amet Lorem', status: 'Escalado', bg: 'bg-[#FFF5C2] text-[#947100]' },
          ].map((r, i) => (
            <div key={i} className="py-1.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-rawline font-bold text-[9px] text-[#155BCB] truncate">
                  {r.title}
                </div>
                <div className="text-[8px] text-[#8D9297] truncate">
                  Unificar o atendimento da Secretaria de Gestão de Pessoas, com autonomia para o servidor · Prefeitura de Joinville
                </div>
              </div>
              <span className={`rounded px-1.5 py-0.5 text-[7px] font-bold shrink-0 ${r.bg}`}>
                • {r.status}
              </span>
            </div>
          ))}
        </div>
        <div className="text-right font-rawline font-bold text-[9px] text-[#155BCB] underline">
          Ver todos os recursos
        </div>
      </div>
    </div>
  </div>
);

/**
 * 3. Cap 04.04 · Busca no banco V2 · Sem resultados (node 10389:41987)
 */
export const BuscaV2ScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] overflow-hidden border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)]">
    <MiniBbsiaHeader active="Recursos" compact />
    <div className="p-4 space-y-4 text-[#071D41]">
      <MiniBreadcrumb items={['Recursos reutilizáveis']} />

      <div className="space-y-1">
        <div className="font-rawline font-bold text-[15px]">Buscar no banco</div>
        <p className="font-rawline text-[10px] text-[#565C65]">
          Um só campo para soluções de IA, dados públicos e bases reutilizáveis. pesquise pelo problema que você tem em mãos, mesmo sem saber o nome da solução.
        </p>
      </div>

      <div className="rounded-full border border-[#DFE1E2] bg-white flex items-center overflow-hidden shadow-xs">
        <span className="flex-1 px-3 py-1 text-[10px] text-[#071D41]">API</span>
        <span className="bg-[#155BCB] text-white font-bold text-[10px] px-3.5 py-1.5 inline-flex items-center gap-1">
          <Search className="w-3 h-3" />
          Buscar
        </span>
      </div>

      <div className="py-10 text-center space-y-2 border-b border-[#DFE1E2]">
        <div className="font-rawline font-bold text-[22px] text-[#071D41]">
          0 problemas publicados
        </div>
        <div className="font-rawline text-[12px] text-[#565C65]">
          Nenhum problema publicado no momento.
        </div>
        <div className="pt-1">
          <span className="inline-flex items-center rounded-full border border-[#155BCB] px-4 py-1 font-rawline font-semibold text-[11px] text-[#155BCB]">
            Voltar para a página inicial
          </span>
        </div>
      </div>
    </div>
  </div>
);

/**
 * 4. Cap 04.05 · Catálogo geral em grade (node 10372:3071)
 */
export const CatalogoGradeScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 space-y-4 text-[#071D41]">
    {/* 3 highlighted cards */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      <MiniSolutionCard compact />
      <MiniSolutionCard compact />
      <MiniSolutionCard compact />
    </div>

    {/* Section header + sort + filters */}
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-rawline font-bold text-[13px] text-[#1351B4]">
            Todas as soluções
          </div>
          <div className="text-[9px] text-[#8D9297]">42 soluções encontradas</div>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-[#71767A]">
          <span>Ordenar por:</span>
          <span className="inline-flex items-center gap-1 rounded border border-[#C6CACE] px-2 py-0.5 text-[#071D41] font-semibold">
            Relevância <ChevronDown className="w-2.5 h-2.5" />
          </span>
        </div>
      </div>

      <MiniFilterStrip />
    </div>

    {/* 3x2 grid */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <MiniSolutionCard key={n} compact />
      ))}
    </div>

    {/* Pagination */}
    <div className="flex items-center justify-center gap-2 pt-1 text-[10px] font-semibold text-[#71767A]">
      <ChevronLeft className="w-3.5 h-3.5 text-[#155BCB]" />
      <span className="w-5 h-5 rounded-full bg-[#155BCB] text-white inline-flex items-center justify-center">
        1
      </span>
      {[2, 3, 4, 5, 6].map((p) => (
        <span key={p} className="px-1">
          {p}
        </span>
      ))}
      <span>...</span>
      <span>40</span>
      <ChevronRight className="w-3.5 h-3.5 text-[#155BCB]" />
    </div>
  </div>
);

/**
 * 5. Cap 04.05 · Catálogo geral em lista (node 10372:3076)
 */
export const CatalogoListaScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 space-y-4 text-[#071D41]">
    {/* 3 highlighted cards remain grid */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
      <MiniSolutionCard compact />
      <MiniSolutionCard compact />
      <MiniSolutionCard compact />
    </div>

    {/* Header + sort + filters */}
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-rawline font-bold text-[13px] text-[#1351B4]">
            Todas as soluções
          </div>
          <div className="text-[9px] text-[#8D9297]">42 soluções encontradas</div>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-[#71767A]">
          <span>Ordenar por:</span>
          <span className="inline-flex items-center gap-1 rounded border border-[#C6CACE] px-2 py-0.5 text-[#071D41] font-semibold">
            Relevância <ChevronDown className="w-2.5 h-2.5" />
          </span>
        </div>
      </div>

      <MiniFilterStrip />
    </div>

    {/* 6 horizontal compact list rows */}
    <div className="divide-y divide-[#DFE1E2] border-t border-[#DFE1E2]">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="py-2 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-rawline font-bold text-[10px] text-[#1351B4]">
              Assistente Inteligente De Atendimento Ao cidadão
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {['Imagem computacional', 'Python', 'Lorem ipsum', 'Lorem ipsum'].map(
                (t, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-[#EDF5FF] text-[#155BCB] px-1.5 py-0.5 text-[7px] font-semibold"
                  >
                    {t}
                  </span>
                )
              )}
              <span className="inline-flex items-center gap-0.5 text-[8px] font-bold text-[#71767A] ml-1">
                <Star className="w-2.5 h-2.5 fill-[#FFCD07] text-[#FFCD07]" />
                4.6
              </span>
              <span className="text-[8px] text-[#71767A]">v1.3</span>
              <span className="rounded bg-[#F0F0F0] text-[#71767A] px-1.5 py-0.5 text-[7px] font-semibold">
                • Piloto
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 text-[9px] text-[#71767A]">
            <span className="truncate">
              Lorem ipsum dolor sit amet consectetur. Vitae duis quisque purus arcu malesuada amet scelerisque sociis.
            </span>
            <ArrowRight className="w-3 h-3 text-[#155BCB] shrink-0" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * 6. Cap 04.06 · Condições de uso de um modelo · BERTimbau (node 10372:3131)
 */
export const FichaModeloBertimbauScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 space-y-4 text-[#071D41]">
    <MiniBreadcrumb items={['Modelos', 'Modelo - aberto']} />

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Main left column */}
      <div className="lg:col-span-8 space-y-3">
        <div className="rounded-[8px] border border-[#E5E9F0] p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-rawline font-bold text-[9px] uppercase text-[#71767A]">
              LOREM IPSUM
            </span>
            <span className="rounded bg-[#EAF4DD] text-[#4C6424] px-2 py-0.5 font-semibold text-[9px]">
              Open Source
            </span>
          </div>
          <div>
            <div className="font-rawline font-bold text-[16px] text-[#071D41]">
              BERTimbau
            </div>
            <div className="text-[9px] text-[#8D9297]">
              NeuralMind (Pesquisa Em Parceria Com A UniCamp)
            </div>
          </div>
          <p className="text-[10px] leading-[15px] text-[#3D4551]">
            Encoder BERT em português do Brasil para classificação de texto, reconhecimento de entidades, buscas semânticas. — Não gera texto nem conversa. Leve, roda em CPU e segue sendo o Encoder pt-BR mais usado.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Imagem computacional', 'Imagem computacional'].map((t, i) => (
              <span
                key={i}
                className="rounded-full bg-[#EDF5FF] text-[#155BCB] px-2 py-0.5 text-[9px] font-semibold"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 text-[10px] leading-[15px] text-[#3D4551]">
          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Quando faz sentido usar
            </h5>
            <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
              <li>Classificação, triagem e roteamento de documentos e manifestações em português.</li>
              <li>Extração de entidades (nomes, órgãos, locais) e busca semântica com ajuste fino.</li>
            </ul>
          </div>

          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Para colocar em uso
            </h5>
            <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
              <li>Exige fine-turning para a tarefa alvo (não funciona por instrução).</li>
              <li>Roda em CPU, treino do ajuste fino em GPU modesta.</li>
            </ul>
          </div>

          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Infraestrutura e variantes
            </h5>
            <p className="mt-0.5">
              Não presumir que toda tabela alcança município, que toda série tem a mesma periodicidade ou que todos os períodos existem — essas propriedades pertencem ao agregado e vêm dos metadados da própria API.
            </p>
          </div>

          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Infraestrutura e variantes
            </h5>
            <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
              <li>
                Execução com infraestrutura própria — <strong>Possível — Computador local</strong>
              </li>
              <li>
                BERTimbau base (110M) — <strong>Porte pequeno — Computador local</strong>
              </li>
              <li>
                BERTimbau large (335M) — <strong>Porte pequeno — Computador local</strong>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Modalidade e idiomas
            </h5>
            <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
              <li>Entrada: texto — Saída: Texto</li>
              <li>Português: Declarado na fonte</li>
            </ul>
          </div>

          <div>
            <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
              Licença e nível de abertura
            </h5>
            <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
              <li>Nível de abertura: Open source</li>
              <li>Licença do modelo/pesos: MIT — licença OSI — uso comercial e modificações livres</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right sidebar */}
      <div className="lg:col-span-4 space-y-3 text-[10px]">
        <div className="flex items-center gap-1.5 text-[#155BCB]">
          {[Heart, Bell, Share2].map((Icon, i) => (
            <span
              key={i}
              className="w-6 h-6 rounded-full border border-[#155BCB] flex items-center justify-center"
            >
              <Icon className="w-3 h-3" />
            </span>
          ))}
        </div>

        <div className="space-y-0.5">
          <div className="text-[8px] font-bold uppercase text-[#8D9297]">
            AVALIAÇÃO DA COMUNIDADE
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-rawline font-extrabold text-[18px] text-[#071D41]">
              4.8
            </span>
            <span className="text-[9px] text-[#8D9297]">/ 5.0</span>
          </div>
          <div className="text-[9px] text-[#8D9297]">241 avaliações</div>
        </div>

        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="w-full rounded-full bg-[#155BCB] text-white font-rawline font-bold text-[10px] py-1.5 px-3 inline-flex items-center justify-center gap-1"
        >
          <ExternalLink className="w-3 h-3" />
          Acessar fonte oficial
        </button>

        <div className="space-y-1.5 pt-1">
          <div className="text-[8px] font-bold uppercase text-[#8D9297]">
            RESUMO DO MODELO
          </div>
          {[
            { icon: Cpu, k: 'Tipo de modelo', v: 'Embedding' },
            { icon: Star, k: 'Finalidade', v: 'Busca semântica em documentos oficiais' },
            { icon: Building2, k: 'Provedor', v: 'Órgão · Coordenação de IA' },
            { icon: Calendar, k: 'Versão', v: '1.2 (15/09/2026)' },
            { icon: AlertTriangle, k: 'Nível de risco (AIE)', v: 'Moderado' },
            { icon: Layers, k: 'Modalidades', v: 'Texto' },
            { icon: Globe, k: 'Idiomas', v: 'Português (pt-BR)' },
            { icon: MessageSquare, k: 'Contexto', v: '512 tokens' },
            { icon: ShieldCheck, k: 'Revisão humana', v: 'Sim (equipe técnica)' },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="flex items-start justify-between gap-2 text-[9px]">
              <span className="inline-flex items-center gap-1 text-[#71767A] shrink-0">
                <Icon className="w-2.5 h-2.5" />
                {k}
              </span>
              <span className="font-semibold text-[#071D41] text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/**
 * 7. Cap 04.06 · Leitura operacional de dados · IBAMA (node 10372:3136)
 */
export const FichaDadosIbamaScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 space-y-4 text-[#071D41]">
    <MiniBreadcrumb items={['Recursos reutilizáveis', 'Libresign']} />

    {/* Header block */}
    <div className="rounded-[8px] border border-[#E5E9F0] p-3.5 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-rawline font-bold text-[13px] text-[#071D41]">
          IBAMA — Dados Abertos De Fiscalização E Gestão Ambiental
        </span>
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-[#D4E5FF] text-[#155BCB] px-2 py-0.5 text-[9px] font-semibold">
            Parcial
          </span>
          <span className="rounded bg-[#EAF4DD] text-[#4C6424] px-2 py-0.5 text-[9px] font-semibold">
            Nível 1 • Ingestão direta
          </span>
        </div>
      </div>
      <div className="text-[9px] text-[#8D9297]">Fonte Primária Oficial</div>
      <div className="text-[10px] text-[#3D4551]">
        Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis — IBAMA
      </div>
    </div>

    {/* Key-value specification table */}
    <div className="rounded-[6px] border border-[#DFE1E2] overflow-hidden text-[10px] leading-[14px]">
      {[
        [
          'Forma de acesso',
          'Portal CKAN próprio com API padrão e sem chave. Cada conjunto traz os mesmos dados em CSV, JSON e XML — os três formatos, o que é raro e dispensa conversão.',
        ],
        [
          'Autenticação',
          'Nenhuma — medido na API e no download de um arquivo.',
        ],
        [
          'Licença / termo',
          '“Outra (Aberta)” — license_id “other-open”, isopen verdadeiro, declarado nos metadados do CKAN. É licença aberta genérica: a abertura está afirmada, mas sem instrumento nominal (CC-BY, ODbL)...',
        ],
        [
          'Granularidade',
          'Auto de infração, termo de embargo e autorização individuais. Com CPF ou CNPJ do autuado, município, data e enquadramento legal. Nos conjuntos florestais, transporte e conversão de produto.',
        ],
        [
          'Cadência',
          'Por conjunto. O conjunto de termos de embargo teve metadado modificado em 01/09/2026 — seis dias antes da verificação, o que indica manutenção ativa.',
        ],
        [
          'Restrição legal',
          'Autos de infração e embargos trazem nome e CPF de pessoas naturais autuadas. São publicidade ativa da atividade fiscalizatória, mas continuam sendo dado pessoal ligado a acusação administrativa.',
        ],
        [
          'Limite técnico',
          'O metadado do CKAN aponta para recursos que NÃO EXISTEM, e o número foi medido: no conjunto de termos de embargo, 21 dos 24 recursos responderam e 3 estão quebrados.',
        ],
      ].map(([label, desc]) => (
        <div
          key={label}
          className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#DFE1E2] last:border-b-0"
        >
          <div className="sm:col-span-4 bg-[#EDF5FF]/60 px-3 py-2 font-rawline font-semibold text-[#071D41] flex items-center gap-1">
            <span>{label}</span>
            {['Licença / termo', 'Cadência', 'Limite técnico'].includes(label) && (
              <Info className="w-3 h-3 text-[#155BCB] shrink-0" />
            )}
          </div>
          <div className="sm:col-span-8 px-3 py-2 text-[#3D4551] bg-white">
            {desc}
          </div>
        </div>
      ))}
    </div>

    <div className="space-y-2 text-[10px] leading-[15px] text-[#3D4551]">
      <div>
        <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
          O que esta fonte permite fazer
        </h5>
        <p className="mt-0.5">
          Fonte-base de contextualização estatística territorial: séries históricas, comparação de localidades e enriquecimento de outras bases com variáveis econômicas, sociais e demográficas. A principal vantagem são os identificadores territoriais oficiais do IBGE.
        </p>
      </div>
      <div>
        <h5 className="font-rawline font-bold text-[11px] text-[#155BCB]">
          Cuidados para uso por IA
        </h5>
        <p className="mt-0.5">
          Não presumir que toda tabela alcança município, que toda série tem a mesma periodicidade ou que todos os períodos existem — essas propriedades pertencem ao agregado e vêm dos metadados da própria API.
        </p>
      </div>
    </div>
  </div>
);

/**
 * 8. Cap 04.08 · Revisão em resumo (node 10372:3275)
 */
export const RevisaoResumoScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 sm:p-5 space-y-4 text-[#071D41]">
    <MiniBreadcrumb
      items={['Banco de Soluções', 'Assistente Inteligente de Atendimento Ao Cidadão']}
    />

    <div className="font-rawline font-bold text-[16px] text-[#071D41]">
      Formulário de submissão de solução
    </div>

    <MiniStepper />

    <div className="flex items-start justify-between gap-2">
      <div>
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          5. Revise as informações
        </h5>
        <p className="text-[10px] text-[#565C65]">
          Confira os dados preenchidos em cada etapa. Para corrigir alguma informação, clique em <strong>Editar</strong> nessa seção e você voltará à etapa correspondente.
        </p>
      </div>
      <SquarePen className="w-4 h-4 text-[#155BCB] shrink-0" />
    </div>

    {/* Block 1 */}
    <div className="rounded-[6px] border border-[#DFE1E2] overflow-hidden">
      <div className="bg-[#EDF5FF] px-3 py-1.5 flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-[#155BCB] text-white text-[9px] font-bold inline-flex items-center justify-center">
          1
        </span>
        <span className="font-rawline font-bold text-[11px] text-[#071D41]">
          Identificação
        </span>
      </div>
      <div className="p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[9px]">
        {[
          ['NOME COMPLETO *', 'Ex: Ana Silva'],
          ['CARGO *', 'Ex: Analista de tecnologia'],
          ['E-MAIL INSTITUCIONAL *', 'Ex: ana.silva@orgao.gov.br'],
          ['TELEFONE *', 'Ex: (61) 99999-0000'],
          ['ÓRGÃO / ENTIDADE / EMPRESA *', 'Ex: Secretaria de Governo Digital'],
          ['NÍVEL DE GOVERNO *', 'Ex: Federal'],
          ['ESTADO (UF) *', 'Ex: DF'],
          ['CIDADE / MUNICÍPIO *', 'Ex: Brasília'],
        ].map(([lbl, val]) => (
          <div key={lbl} className="border-b border-[#F0F0F0] pb-1.5">
            <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
              {lbl}
            </div>
            <div className="text-[#071D41]">{val}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Block 2 */}
    <div className="rounded-[6px] border border-[#DFE1E2] overflow-hidden">
      <div className="bg-[#EDF5FF] px-3 py-1.5 flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-[#155BCB] text-white text-[9px] font-bold inline-flex items-center justify-center">
          2
        </span>
        <span className="font-rawline font-bold text-[11px] text-[#071D41]">
          Solução
        </span>
      </div>
      <div className="p-3 space-y-2 text-[9px]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-b border-[#F0F0F0] pb-1.5">
          <div>
            <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
              NOME CURTO DA SOLUÇÃO *
            </div>
            <div>Ex: Assistente de Atendimento ao Cidadão</div>
          </div>
          <div>
            <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
              ÁREA DE ATUAÇÃO *
            </div>
            <div>Ex: Atendimento ao cidadão</div>
          </div>
          <div>
            <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
              TIPO DE ATIVO *
            </div>
            <div>Ex: Agente de IA</div>
          </div>
        </div>
        <div className="border-b border-[#F0F0F0] pb-1.5">
          <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
            TECNOLOGIA UTILIZADA (OPCIONAL)
          </div>
          <div className="italic text-[#71767A]">
            Ex: Processamento de linguagem natural
          </div>
        </div>
        <div className="border-b border-[#F0F0F0] pb-1.5">
          <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
            EM UMA FRASE, QUE PROBLEMA ELA RESOLVE? *
          </div>
          <div>Ex: Reduz o tempo de espera para esclarecer dúvidas sobre serviços públicos.</div>
        </div>
        <div>
          <div className="text-[7px] font-semibold uppercase text-[#8D9297]">
            COMO ELA FUNCIONA? (OPCIONAL)
          </div>
          <div className="italic text-[#71767A]">
            Ex: Interpreta perguntas e consulta uma base de conhecimento para orientar o cidadão.
          </div>
        </div>
      </div>
    </div>
  </div>
);

/**
 * 9. Cap 04.08 · Revisão aberta (node 10372:3280)
 */
export const RevisaoAbertaScreenExample: React.FC = () => (
  <div className="w-full rounded-[8px] border border-[#DFE1E2] bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 sm:p-5 space-y-4 text-[#071D41]">
    <MiniBreadcrumb
      items={['Banco de Soluções', 'Assistente Inteligente de Atendimento Ao Cidadão']}
    />

    <div className="font-rawline font-bold text-[16px] text-[#071D41]">
      Formulário de submissão de solução
    </div>

    <MiniStepper />

    <div className="flex items-start justify-between gap-2">
      <div>
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          5. Revise as informações
        </h5>
        <p className="text-[10px] text-[#565C65]">
          Confira os dados preenchidos em cada etapa. Para corrigir alguma informação, clique em <strong>Editar</strong> nessa seção e você voltará à etapa correspondente.
        </p>
      </div>
      <SquarePen className="w-4 h-4 text-[#C6CACE] shrink-0" />
    </div>

    {/* Editable Section 1 */}
    <div className="rounded-[6px] border border-[#DFE1E2] overflow-hidden">
      <div className="bg-[#EDF5FF] px-3 py-1.5 flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-[#155BCB] text-white text-[9px] font-bold inline-flex items-center justify-center">
          1
        </span>
        <span className="font-rawline font-bold text-[11px] text-[#071D41]">
          Identificação
        </span>
      </div>
      <div className="p-3 space-y-2.5 text-[9px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            ['Nome completo *', 'Ana Silva'],
            ['Cargo *', 'Analista de tecnologia'],
            ['E-mail institucional *', 'ana.silva@orgao.gov.br'],
            ['Telefone *', '(61) 99999-0000'],
            ['Órgão / Entidade / Empresa *', 'Secretaria de Governo Digital'],
            ['Nível de governo *', 'Federal'],
          ].map(([label, val]) => (
            <div key={label} className="space-y-1">
              <div className="font-semibold text-[#071D41]">{label}</div>
              <div className="rounded-[4px] border border-[#C6CACE] bg-white px-2.5 py-1.5 text-[#3D4551]">
                {val}
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-3 space-y-1">
            <div className="font-semibold text-[#071D41]">Estado (UF) *</div>
            <div className="rounded-[4px] border border-[#C6CACE] bg-white px-2.5 py-1.5 text-[#3D4551]">
              DF
            </div>
          </div>
          <div className="sm:col-span-9 space-y-1">
            <div className="font-semibold text-[#071D41]">Cidade / Município *</div>
            <div className="rounded-[4px] border border-[#C6CACE] bg-white px-2.5 py-1.5 text-[#3D4551]">
              Brasília
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Editable Section 2 */}
    <div className="rounded-[6px] border border-[#DFE1E2] overflow-hidden">
      <div className="bg-[#EDF5FF] px-3 py-1.5 flex items-center gap-2">
        <span className="w-4 h-4 rounded-full bg-[#155BCB] text-white text-[9px] font-bold inline-flex items-center justify-center">
          2
        </span>
        <span className="font-rawline font-bold text-[11px] text-[#071D41]">
          Solução
        </span>
      </div>
      <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[9px]">
        {[
          ['Nome curto da solução *', 'Ex: Plataforma de aprendizado para crianças'],
          ['Área de atuação *', 'Ex: Educação'],
          ['Tipo de ativo *', ''],
          ['Tecnologia utilizada (opcional)', ''],
        ].map(([label, ph]) => (
          <div key={label} className="space-y-1">
            <div className="font-semibold text-[#071D41]">{label}</div>
            <div className="rounded-[4px] border border-[#C6CACE] bg-white px-2.5 py-1.5 text-[#8D9297] italic min-h-[26px]">
              {ph || '—'}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/**
 * 10. Cap 04.09 · Tela · Inscrever um problema (node 10391:42540)
 */
export const InscreverProblemaScreenExample: React.FC = () => (
  <div className="w-full max-w-[740px] mx-auto rounded-[8px] overflow-hidden border border-[#DFE1E2] bg-white shadow-[0_2px_10px_rgba(7,29,65,0.08)] text-[#071D41]">
    <MiniBbsiaHeader active="Início" compact />

    <div className="p-5 sm:p-6 space-y-5">
      <MiniBreadcrumb items={['Recursos reutilizáveis']} />

      {/* Banner */}
      <div className="rounded-[12px] bg-[#EDF5FF] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-rawline font-bold text-[9px] uppercase tracking-[0.06em] text-[#565C65]">
            TUDO COMEÇA COM ELE
          </div>
          <div className="font-rawline font-bold text-[18px] text-[#155BCB]">
            Inscrever um problema
          </div>
          <p className="font-rawline text-[11px] leading-[16px] text-[#565C65] max-w-[400px]">
            Tem um desafio na gestão pública? Descreva-o aqui, sem termos técnicos. O BBSIA analisa e conecta seu problema a universidades e parceiros para encontrar a solução.
          </p>
        </div>
        <img
          src="/assets/mascote-arara.png"
          alt=""
          className="w-[100px] h-auto object-contain shrink-0"
        />
      </div>

      {/* O problema */}
      <div className="space-y-3">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          O problema
        </h5>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">
            Qual o problema? <span className="text-[#B50909]">*</span>
          </div>
          <div className="text-[9px] text-[#71767A]">
            Descreva como explicaria a um colega: o que acontece, para quem, com que frequência. Sem termos técnicos...
          </div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-2.5 text-[10px] italic text-[#8D9297] min-h-[54px]">
            Ex: Facilita o acesso a conteúdos educacionais digitais
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">Contexto (opcional)</div>
          <div className="text-[9px] text-[#71767A]">
            Quem sofre com isso, qual o impacto, o que já foi tentado, que dados existem.
          </div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-2.5 text-[10px] italic text-[#8D9297] min-h-[54px]">
            Ex: &quot;Organiza vídeos e textos para facilitar o aprendizado&quot;, &quot;Analisa respostas para sugerir melhorias&quot;
          </div>
        </div>
      </div>

      {/* Onde ele acontece */}
      <div className="space-y-2.5">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Onde ele acontece
        </h5>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">
            Órgão ou instituição <span className="text-[#B50909]">*</span>
          </div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297]">
            Digite o órgão ou instituição...
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            ['Nível de governo *', 'Selecione'],
            ['UF *', 'Selecione'],
            ['Área (opcional)', 'Se não souber, deixe em branco — a coordenação classifica.'],
          ].map(([lbl, ph]) => (
            <div key={lbl} className="space-y-1">
              <div className="font-semibold text-[10px]">{lbl}</div>
              <div className="rounded-[4px] border border-[#C6CACE] px-2.5 py-1.5 text-[10px] italic text-[#8D9297] flex items-center justify-between gap-1">
                <span className="truncate">{ph}</span>
                <ChevronDown className="w-3 h-3 text-[#155BCB] shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quem está inscrevendo */}
      <div className="space-y-2.5">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Quem está inscrevendo
        </h5>
        {[
          ['Nome completo *', 'Digite seu nome.'],
          ['E-mail *', 'Para a coordenação falar com você sobre este problema.'],
          ['Telefone com DDD (opcional)', 'Digite seu telefone'],
          ['Cargo ou função (opcional)', 'Digite seu cargo ou função'],
        ].map(([lbl, ph]) => (
          <div key={lbl} className="space-y-1">
            <div className="font-semibold text-[10px]">{lbl}</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297]">
              {ph}
            </div>
          </div>
        ))}
      </div>

      {/* Publicar o problema */}
      <div className="space-y-2">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Publicar o problema (opcional)
        </h5>
        <label className="flex items-start gap-2 text-[9px] text-[#3D4551]">
          <input type="checkbox" readOnly className="mt-0.5" />
          <span>
            Autorizo a publicação da descrição e do contexto do problema no catálogo do BBSIA, <strong>sem meu nome e meu contato</strong>, para que outras pessoas possam propor ideias ou soluções. A coordenação lê o texto antes de publicar.
          </span>
        </label>
        <label className="flex items-start gap-2 text-[9px] text-[#3D4551]">
          <input type="checkbox" readOnly className="mt-0.5" />
          <span>
            Li e concordo com o aviso de privacidade: meus dados de contato serão usados pela coordenação do BBSIA apenas para tratar este problema. *
          </span>
        </label>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <span className="rounded-full border border-[#155BCB] text-[#155BCB] font-rawline font-semibold text-[11px] px-4 py-1.5">
          Voltar
        </span>
        <span className="rounded-full bg-[#155BCB] text-white font-rawline font-semibold text-[11px] px-4 py-1.5">
          Inscrever problema
        </span>
      </div>
    </div>
  </div>
);

/**
 * 11. Cap 04.10 · Tela · Seja voluntário(a) no BBSIA (node 10391:42663)
 */
export const VoluntarioScreenExample: React.FC = () => (
  <div className="w-full max-w-[740px] mx-auto rounded-[8px] overflow-hidden border border-[#DFE1E2] bg-white shadow-[0_2px_10px_rgba(7,29,65,0.08)] text-[#071D41]">
    <MiniBbsiaHeader active="Início" compact />

    <div className="p-5 sm:p-6 space-y-5">
      <MiniBreadcrumb items={['Recursos reutilizáveis']} />

      {/* Banner */}
      <div className="rounded-[12px] bg-[#EDF5FF] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-rawline font-bold text-[9px] uppercase tracking-[0.06em] text-[#565C65]">
            HÁ DOIS PAPÉIS, E VOCÊ PODE ESCOLHER UM OU OS DOIS NO FORMULÁRIO:
          </div>
          <div className="font-rawline font-bold text-[18px] text-[#155BCB]">
            Seja voluntário(a) no BBSIA
          </div>
          <p className="font-rawline text-[10px] leading-[15px] text-[#565C65] max-w-[430px]">
            Revisor(a) — avaliar as soluções submetidas ao banco. Toda solução passa por revisão por pares. Neste momento, essa função é para técnicos do governo e pessoas indicadas. Embaixador(a) — representar o BBSIA na sua instituição ou região, ou cuidar de um tema: reunir cursos e materiais, revisar conteúdo, apoiar quem está começando. Não é preciso ser da área técnica.
          </p>
        </div>
        <img
          src="/assets/mascote-arara.png"
          alt=""
          className="w-[100px] h-auto object-contain shrink-0"
        />
      </div>

      {/* Quem é você */}
      <div className="space-y-2.5">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Quem é você
        </h5>
        {[
          ['Nome completo *', 'Digite seu nome...'],
          ['E-mail *', 'Canal formal de contato'],
        ].map(([lbl, ph]) => (
          <div key={lbl} className="space-y-1">
            <div className="font-semibold text-[10px]">{lbl}</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297]">
              {ph}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-7 space-y-1">
            <div className="font-semibold text-[10px]">Telefone com DDD (opcional)</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297] truncate">
              Preferencialmente WhatsApp. Usado para articulação entre voluntários...
            </div>
          </div>
          <div className="sm:col-span-5 space-y-1">
            <div className="font-semibold text-[10px]">UF *</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297] flex items-center justify-between">
              <span>Selecione</span>
              <ChevronDown className="w-3 h-3 text-[#155BCB]" />
            </div>
          </div>
        </div>
        {[
          ['Instituição onde trabalha ou atua *', ''],
          ['Cargo ou função *', ''],
        ].map(([lbl]) => (
          <div key={lbl} className="space-y-1">
            <div className="font-semibold text-[10px]">{lbl}</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] min-h-[26px]" />
          </div>
        ))}
      </div>

      {/* Como você quer participar */}
      <div className="space-y-3">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Como você quer participar
        </h5>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">Papel *</div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297] flex items-center justify-between">
            <span>Selecione</span>
            <ChevronDown className="w-3 h-3 text-[#155BCB]" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="font-semibold text-[10px]">Em que você pode contribuir? *</div>
          <div className="text-[9px] italic text-[#71767A]">Marque quantas opções quiser.</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[9px] text-[#3D4551]">
            {[
              'Avaliação de soluções',
              'Curadoria de soluções',
              'Pesquisa e produção de conhecimento',
              'Apoio a eventos e apresentações',
              'Divulgação do BBSIA',
              'Produção e revisão de conteúdo',
              'Articulação institucional',
              'Formação e capacitação',
              'Prospecção de novas soluções',
              'Apoio a organizações que queiram cadastrar soluções',
              'Mobilização de organizações e comunidades',
              'Outra',
            ].map((opt) => (
              <label key={opt} className="flex items-center gap-1.5">
                <input type="checkbox" readOnly />
                <span className="truncate">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="font-semibold text-[10px]">Como você prefere contribuir? *</div>
          <div className="text-[9px] italic text-[#71767A]">Marque quantas opções quiser.</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[9px] text-[#3D4551]">
            {[
              'Atividades assíncronas',
              'Capacitações',
              'Não tenho preferência',
              'Atividades presenciais na minha região',
              'Eventos e apresentações',
              'Reuniões online',
            ].map((opt) => (
              <label key={opt} className="flex items-center gap-1.5">
                <input type="checkbox" readOnly />
                <span className="truncate">{opt}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-5 space-y-1">
            <div className="font-semibold text-[10px]">Quanto tempo você teria *</div>
            <div className="rounded-[4px] border border-[#C6CACE] px-2.5 py-1.5 text-[10px] italic text-[#8D9297] flex items-center justify-between">
              <span>Selecione</span>
              <ChevronDown className="w-3 h-3 text-[#155BCB]" />
            </div>
          </div>
          <div className="sm:col-span-7 space-y-1">
            <div className="font-semibold text-[10px]">
              Qual é sua disponibilidade institucional para participar? *
            </div>
            <div className="rounded-[4px] border border-[#C6CACE] px-2.5 py-1.5 text-[9px] italic text-[#8D9297] flex items-center justify-between gap-1">
              <span className="truncate">
                Ajuda a coordenação a planejar prazos. Nenhuma resposta desqualifica sua inscrição.
              </span>
              <ChevronDown className="w-3 h-3 text-[#155BCB] shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Sua relação com tecnologia */}
      <div className="space-y-2.5">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Sua relação com tecnologia
        </h5>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">
            Qual frase melhor descreve sua relação com tecnologia hoje? *
          </div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297]">
            Digite o órgão ou instituição.
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">
            Com quais atividades ou áreas você já tem familiaridade? *
          </div>
          <div className="text-[9px] italic text-[#71767A]">
            Marque todas as que se aplicam. Não é preciso ser da área técnica para ser voluntário.
          </div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-1.5 text-[10px] italic text-[#8D9297] flex items-center justify-between">
            <span>Selecione</span>
            <ChevronDown className="w-3 h-3 text-[#155BCB]" />
          </div>
        </div>
      </div>

      {/* Mais alguma coisa? */}
      <div className="space-y-2">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Mais alguma coisa?
        </h5>
        <div className="space-y-1">
          <div className="font-semibold text-[10px]">Observações (opcional)</div>
          <div className="rounded-[4px] border border-[#C6CACE] px-3 py-2 text-[10px] italic text-[#8D9297] min-h-[44px]">
            Há algo sobre sua experiência, disponibilidade ou forma de contribuição que gostaria que soubéssemos?
          </div>
        </div>
      </div>

      {/* Antes de enviar */}
      <div className="space-y-2.5">
        <h5 className="font-rawline font-bold text-[13px] text-[#155BCB]">
          Antes de enviar
        </h5>
        <div className="rounded-[6px] bg-[#FAF3D1] border border-[#E5D383] p-3 flex items-start gap-2.5 text-[9px] leading-[14px] text-[#071D41]">
          <AlertTriangle className="w-4 h-4 text-[#947100] shrink-0 mt-0.5" />
          <p>
            <strong>Atenção.</strong> A participação como pessoa voluntária no BBSIA <strong>não prevê remuneração, bolsa, ajuda de custo ou qualquer outro tipo de pagamento.</strong> A inscrição demonstra interesse em contribuir e <strong>não gera obrigação de participar</strong> de atividades futuras: os convites são feitos conforme as necessidades do projeto e a disponibilidade que você informou.
          </p>
        </div>

        <div className="space-y-1.5 text-[9px] text-[#565C65]">
          <label className="flex items-center gap-2">
            <input type="checkbox" readOnly />
            <span>Li e entendi que a participação é voluntária e não prevê remuneração de nenhum tipo. *</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" readOnly />
            <span>Autorizo o contato da coordenação do BBSIA sobre atividades de voluntariado. *</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" readOnly />
            <span>
              Li e concordo com o <span className="text-[#155BCB] underline">aviso de privacidade</span>. *
            </span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <span className="rounded-full border border-[#155BCB] text-[#155BCB] font-rawline font-semibold text-[11px] px-4 py-1.5">
            Voltar
          </span>
          <span className="rounded-full bg-[#155BCB] text-white font-rawline font-semibold text-[11px] px-4 py-1.5">
            Enviar inscrição
          </span>
        </div>
      </div>
    </div>
  </div>
);

export const LIVE_EXAMPLE_BY_MOCKUP_ID: Record<string, React.FC> = {
  ...CAP03_COMPONENT_BY_MOCKUP_ID,
  '10058:23617': HomeAberturaScreenExample,
  '10372:2897': HomeAberturaScreenExample,
  '10389:41860': BuscaV1ScreenExample,
  '10389:41987': BuscaV2ScreenExample,
  '10058:23791': CatalogoGradeScreenExample,
  '10372:3071': CatalogoGradeScreenExample,
  '10058:23796': CatalogoListaScreenExample,
  '10372:3076': CatalogoListaScreenExample,
  '10058:23851': FichaModeloBertimbauScreenExample,
  '10372:3131': FichaModeloBertimbauScreenExample,
  '10058:23856': FichaDadosIbamaScreenExample,
  '10372:3136': FichaDadosIbamaScreenExample,
  '10058:23995': RevisaoResumoScreenExample,
  '10372:3275': RevisaoResumoScreenExample,
  '10058:24000': RevisaoAbertaScreenExample,
  '10372:3280': RevisaoAbertaScreenExample,
  '10391:42540': InscreverProblemaScreenExample,
  '10391:42663': VoluntarioScreenExample,
};

export { CardSolucaoCompactoExample };
