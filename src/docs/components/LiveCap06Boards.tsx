import React from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Home,
  LayoutGrid,
  ListFilter,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { DocNode, findChild, collectLeafStrings, isNodeObj } from '../data/treeHelpers.ts';
import { ExampleShowcaseCard } from './ExampleShowcaseCard.tsx';

interface LiveCap06BoardsProps {
  pranchasNode: { n: string; k?: DocNode[] };
}

const GOVBR_LINKS: Record<string, string> = {
  Cabeçalho: 'https://www.gov.br/ds/components/header',
  'Botão de ação': 'https://www.gov.br/ds/components/button',
  'Busca e filtros': 'https://www.gov.br/ds/components/input',
  'Chip de assunto': 'https://www.gov.br/ds/components/tag',
  'Cartão de resultado': 'https://www.gov.br/ds/components/card',
  'Localização na hierarquia': 'https://www.gov.br/ds/components/breadcrumb',
  Paginação: 'https://www.gov.br/ds/components/pagination',
  'Ícone de ação': 'https://www.gov.br/ds/fundamentos-visuais/iconografia',
};

const SurfaceRow: React.FC<{
  label: string;
  dark?: boolean;
  children: React.ReactNode;
}> = ({ label, dark = false, children }) => (
  <div
    className={`rounded-[8px] border p-3 space-y-2 ${
      dark
        ? 'bg-[#13171F] border-[#252F3E] text-white'
        : 'bg-white border-[#DFE1E2] text-[#071D41]'
    }`}
  >
    <div
      className={`font-rawline font-bold text-[10px] uppercase tracking-[0.06em] ${
        dark ? 'text-[#98AFD2]' : 'text-[#565C65]'
      }`}
    >
      {label}
    </div>
    <div>{children}</div>
  </div>
);

const SpecimenCabecalho: React.FC<{ dark?: boolean; isRef?: boolean }> = ({
  dark,
  isRef,
}) => {
  if (isRef) {
    return (
      <div className="rounded-[6px] border border-[#DFE1E2] bg-white px-3 py-2 flex items-center justify-between text-[11px] text-[#333333]">
        <div className="flex items-center gap-2 font-bold">
          <span className="text-[#1351B4]">gov.br</span>
          <span className="text-[#8D9297]">|</span>
          <span>Título do Sistema</span>
        </div>
        <div className="flex items-center gap-2 text-[#1351B4] font-semibold">
          <span>Acesso</span>
          <span className="rounded-full bg-[#1351B4] text-white px-2.5 py-0.5 text-[10px]">
            Entrar
          </span>
        </div>
      </div>
    );
  }
  return (
    <div
      className={`rounded-[6px] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-white ${
        dark ? 'bg-[#0B1A4B]' : 'bg-[#1351B4]'
      }`}
    >
      <div className="flex items-center gap-2">
        <img src="/assets/logo-brand-mark.svg" alt="" className="w-4 h-3 object-contain" />
        <span className="font-rawline font-medium text-[10px]">
          Banco Brasileiro de Soluções em IA
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-semibold text-[#FCFCFC]">
        <span className="underline">Início</span>
        <span>Soluções</span>
        <span>Recursos</span>
        <span>Dados</span>
        <span>Modelos</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="rounded-full bg-white text-[#1351B4] px-2.5 py-0.5 text-[9px] font-semibold">
          + Submeter
        </span>
        <span className="rounded-full border border-white px-2.5 py-0.5 text-[9px] font-semibold">
          Voluntário
        </span>
      </div>
    </div>
  );
};

const SpecimenBotao: React.FC<{ dark?: boolean; isRef?: boolean }> = ({ dark, isRef }) => {
  if (isRef) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#1351B4] text-white px-4 py-1.5 font-rawline font-semibold text-[11px]">
          Primário
        </span>
        <span className="rounded-full border border-[#1351B4] text-[#1351B4] px-4 py-1.5 font-rawline font-semibold text-[11px]">
          Secundário
        </span>
      </div>
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-4 py-1.5 font-rawline font-semibold text-[11px] ${
        dark
          ? 'border-[#81AEFC] text-[#81AEFC] bg-transparent'
          : 'border-white/90 bg-[#1351B4] text-white'
      }`}
    >
      Explorar Soluções
    </span>
  );
};

const SpecimenBuscaFiltros: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className="space-y-2">
    <div
      className={`rounded-full border flex items-center overflow-hidden ${
        dark ? 'bg-[#252F3E] border-[#345D96]' : 'bg-white border-[#DFE1E2]'
      }`}
    >
      <span className={`flex-1 px-3 py-1 text-[10px] italic ${dark ? 'text-[#98AFD2]' : 'text-[#8D9297]'}`}>
        Base, API, software público ou tipo de dado...
      </span>
      <span className="bg-[#155BCB] text-white font-bold text-[10px] px-3 py-1 inline-flex items-center gap-1">
        <Search className="w-3 h-3" />
        Buscar
      </span>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-[9px]">
      <div className="flex flex-wrap items-center gap-1">
        <SlidersHorizontal className="w-3 h-3 text-[#8D9297]" />
        {['Capacidade Técnica', 'Tema Prioritário', 'Órgão'].map((f) => (
          <span
            key={f}
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 ${
              dark
                ? 'border-[#345D96] text-[#98AFD2]'
                : 'border-[#C6CACE] text-[#565C65]'
            }`}
          >
            {f}
            <ChevronDown className="w-2.5 h-2.5" />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1 text-[#8D9297]">
        <LayoutGrid className="w-3 h-3" />
        <ListFilter className="w-3 h-3" />
      </div>
    </div>
  </div>
);

const SpecimenChip: React.FC<{ dark?: boolean; isRef?: boolean }> = ({ dark, isRef }) => {
  if (isRef) {
    return (
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-[#1351B4] text-white px-2.5 py-0.5 text-[10px] font-semibold">
          Tag padrão
        </span>
        <span className="rounded-full bg-[#D4E5FF] text-[#1351B4] px-2.5 py-0.5 text-[10px] font-semibold">
          Filtro ativo
        </span>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
          dark ? 'bg-[#252F3E] text-[#A1D3FF]' : 'bg-[#D4E5FF] text-[#155BCB]'
        }`}
      >
        • Piloto
      </span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
          dark ? 'bg-[#43573A] text-[#EAF4DD]' : 'bg-[#EAF4DD] text-[#4C6424]'
        }`}
      >
        Open Source
      </span>
    </div>
  );
};

const SpecimenCardResultado: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div
    className={`rounded-[6px] border p-3 space-y-1.5 ${
      dark ? 'bg-[#252F3E] border-[#345D96]' : 'bg-white border-[#DFE1E2]'
    }`}
  >
    <div className="flex items-start justify-between gap-2">
      <div>
        <div
          className={`font-rawline font-bold text-[13px] underline ${
            dark ? 'text-[#81AEFC]' : 'text-[#155BCB]'
          }`}
        >
          LibreSign
        </div>
        <div className={`text-[10px] ${dark ? 'text-[#98AFD2]' : 'text-[#71767A]'}`}>
          Ministério da Justiça
        </div>
      </div>
      <span className="rounded-full bg-[#EAF4DD] text-[#4C6424] px-2 py-0.5 text-[9px] font-semibold">
        BR
      </span>
    </div>
    <p className={`text-[10px] ${dark ? 'text-[#E1E7F1]' : 'text-[#3D4551]'}`}>
      Assinatura eletrônica e fluxo documental integrado com software público.
    </p>
    <div className="pt-1 border-t border-current/10 flex items-center justify-between text-[10px]">
      <span className="inline-flex items-center gap-1 font-bold">
        <Star className="w-3 h-3 fill-[#FFCD07] text-[#FFCD07]" />
        4.6 · v1.3
      </span>
      <ArrowRight className={`w-3.5 h-3.5 ${dark ? 'text-[#81AEFC]' : 'text-[#155BCB]'}`} />
    </div>
  </div>
);

const SpecimenBreadcrumb: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className="flex items-center gap-1.5 text-[11px] font-rawline">
    <Home className={`w-3.5 h-3.5 ${dark ? 'text-[#81AEFC]' : 'text-[#1351B4]'}`} />
    <ChevronRight className="w-3 h-3 text-[#8D9297]" />
    <span className={dark ? 'text-[#81AEFC]' : 'text-[#1351B4]'}>Recursos reutilizáveis</span>
    <ChevronRight className="w-3 h-3 text-[#8D9297]" />
    <span className={dark ? 'text-[#E1E7F1]' : 'text-[#565C65]'}>Assistente Inteligente</span>
  </div>
);

const SpecimenPaginacao: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
    <span className={dark ? 'text-white font-semibold' : 'text-[#565C65] font-semibold'}>
      Exibir 10 itens · 1–10 de 42
    </span>
    <div className="flex items-center gap-1.5 font-semibold">
      <ChevronLeft className={`w-3.5 h-3.5 ${dark ? 'text-[#81AEFC]' : 'text-[#155BCB]'}`} />
      <span className="w-5 h-5 rounded-full bg-[#155BCB] text-white inline-flex items-center justify-center">
        1
      </span>
      <span className={dark ? 'text-[#98AFD2]' : 'text-[#565C65]'}>2</span>
      <span className={dark ? 'text-[#98AFD2]' : 'text-[#565C65]'}>3</span>
      <ChevronRight className={`w-3.5 h-3.5 ${dark ? 'text-[#81AEFC]' : 'text-[#155BCB]'}`} />
    </div>
  </div>
);

const SpecimenIconeAcao: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div className="flex items-center gap-3">
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
        dark ? 'text-[#81AEFC]' : 'text-[#155BCB]'
      }`}
    >
      <span>Abrir detalhe</span>
      <ArrowRight className="w-4 h-4" />
    </span>
    <span
      className={`w-7 h-7 rounded-full border inline-flex items-center justify-center ${
        dark ? 'border-[#81AEFC] text-[#81AEFC]' : 'border-[#155BCB] text-[#155BCB]'
      }`}
      aria-label="Avançar"
    >
      <ArrowRight className="w-3.5 h-3.5" />
    </span>
  </div>
);

export const LiveCap06Boards: React.FC<LiveCap06BoardsProps> = ({ pranchasNode }) => {
  const boardNames = [
    'Cabeçalho',
    'Botão de ação',
    'Busca e filtros',
    'Chip de assunto',
    'Cartão de resultado',
    'Localização na hierarquia',
    'Paginação',
    'Ícone de ação',
  ];

  const renderSpecimenSet = (key: string) => {
    switch (key) {
      case 'Cabeçalho':
        return (
          <div className="space-y-2">
            <SurfaceRow label="Referência GOV.BR · Header">
              <SpecimenCabecalho isRef />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenCabecalho />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenCabecalho dark />
            </SurfaceRow>
          </div>
        );
      case 'Botão de ação':
        return (
          <div className="space-y-2">
            <SurfaceRow label="Referência GOV.BR · Button">
              <SpecimenBotao isRef />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenBotao />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenBotao dark />
            </SurfaceRow>
          </div>
        );
      case 'Busca e filtros':
        return (
          <div className="space-y-2">
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenBuscaFiltros />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenBuscaFiltros dark />
            </SurfaceRow>
          </div>
        );
      case 'Chip de assunto':
        return (
          <div className="space-y-2">
            <SurfaceRow label="Referência GOV.BR · Tag">
              <SpecimenChip isRef />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenChip />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenChip dark />
            </SurfaceRow>
          </div>
        );
      case 'Cartão de resultado':
        return (
          <div className="space-y-2">
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenCardResultado />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenCardResultado dark />
            </SurfaceRow>
          </div>
        );
      case 'Localização na hierarquia':
        return (
          <div className="space-y-2">
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenBreadcrumb />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenBreadcrumb dark />
            </SurfaceRow>
          </div>
        );
      case 'Paginação':
        return (
          <div className="space-y-2">
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenPaginacao />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenPaginacao dark />
            </SurfaceRow>
          </div>
        );
      case 'Ícone de ação':
        return (
          <div className="space-y-2">
            <SurfaceRow label="BBSIA · Tema claro">
              <SpecimenIconeAcao />
            </SurfaceRow>
            <SurfaceRow label="BBSIA · Tema escuro" dark>
              <SpecimenIconeAcao dark />
            </SurfaceRow>
          </div>
        );
      default:
        return null;
    }
  };

  const composicoesNode = findChild(pranchasNode, 'Composições próprias e navegação');
  const composicoesBlocks = composicoesNode
    ? (composicoesNode.k ?? []).filter((c) => isNodeObj(c))
    : [];

  const mudancasNode = findChild(
    pranchasNode,
    'Mudanças de cor entre instâncias correspondentes'
  );
  const mudancasHeading =
    mudancasNode?.k?.find((c): c is string => typeof c === 'string') ??
    'Quando a estrutura se mantém e a cor muda';
  const mudancasRows = mudancasNode
    ? (mudancasNode.k ?? []).filter((c) => isNodeObj(c))
    : [];

  return (
    <div className="space-y-8">
      {/* 8 Two-Column Comparative Component Boards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {boardNames.map((key) => {
          const boardNode = findChild(pranchasNode, key);
          if (!boardNode) return null;
          const strs = collectLeafStrings(boardNode);
          const title = key;
          const linkText = strs.find((s) => s.startsWith('Consultar '));
          const explanation =
            strs.find(
              (s) =>
                s !== strs[0] &&
                s !== linkText &&
                s.length > 45 &&
                !s.startsWith('Referência') &&
                !s.startsWith('BBSIA tema')
            ) ?? '';

          return (
            <ExampleShowcaseCard key={key} title={title}>
              <div className="space-y-3">
                {renderSpecimenSet(key)}
                {explanation && (
                  <p className="font-rawline text-[13px] leading-[19px] text-[#3D4551] pt-1">
                    {explanation}
                  </p>
                )}
                {linkText && GOVBR_LINKS[key] && (
                  <div>
                    <a
                      href={GOVBR_LINKS[key]}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-rawline font-semibold text-[13px] text-[#1351B4] hover:underline"
                    >
                      <span>{linkText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </ExampleShowcaseCard>
          );
        })}
      </div>

      {/* Wide Board 9: Composições próprias e navegação */}
      {composicoesNode && (
        <ExampleShowcaseCard
          title="Composições próprias e navegação"
          caption={
            composicoesNode.k?.find(
              (c): c is string =>
                typeof c === 'string' && c !== 'Composições próprias e navegação'
            ) ?? undefined
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {composicoesBlocks.map((blk, i) => {
              const s = collectLeafStrings(blk);
              const title = s[0] ?? (isNodeObj(blk) ? blk.n : '');
              const note = s[s.length - 1] ?? '';
              return (
                <div
                  key={i}
                  className="rounded-[10px] border border-[#C5D4EB] bg-white p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="font-rawline font-bold text-[14px] text-[#071D41]">
                      {title}
                    </div>
                    <SurfaceRow label="Tema claro">
                      {i === 0 ? (
                        <div className="rounded bg-[#EDF5FF] px-3 py-2 flex items-center justify-between text-[10px] text-[#071D41] font-semibold">
                          <span>Sobre o projeto · IA pública</span>
                          <Plus className="w-3 h-3 text-[#1351B4]" />
                        </div>
                      ) : i === 1 ? (
                        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-semibold text-[#1351B4]">
                          <span className="rounded bg-[#EDF5FF] px-2 py-1">Soluções</span>
                          <span className="rounded bg-[#EDF5FF] px-2 py-1">Modelos</span>
                        </div>
                      ) : (
                        <div className="space-y-1 text-[9px]">
                          <div className="font-semibold text-[#071D41]">1. Identificação</div>
                          <div className="rounded border border-[#C6CACE] px-2 py-1 text-[#8D9297]">
                            Nome completo *
                          </div>
                        </div>
                      )}
                    </SurfaceRow>
                    <SurfaceRow label="Tema escuro" dark>
                      {i === 0 ? (
                        <div className="rounded bg-[#252F3E] px-3 py-2 flex items-center justify-between text-[10px] text-white font-semibold">
                          <span>Sobre o projeto · IA pública</span>
                          <Plus className="w-3 h-3 text-[#81AEFC]" />
                        </div>
                      ) : i === 1 ? (
                        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-semibold text-[#81AEFC]">
                          <span className="rounded bg-[#252F3E] px-2 py-1">Soluções</span>
                          <span className="rounded bg-[#252F3E] px-2 py-1">Modelos</span>
                        </div>
                      ) : (
                        <div className="space-y-1 text-[9px]">
                          <div className="font-semibold text-white">1. Identificação</div>
                          <div className="rounded border border-[#345D96] bg-[#252F3E] px-2 py-1 text-[#98AFD2]">
                            Nome completo *
                          </div>
                        </div>
                      )}
                    </SurfaceRow>
                  </div>
                  <p className="font-rawline text-[12px] leading-[18px] text-[#3D4551]">
                    {note}
                  </p>
                </div>
              );
            })}
          </div>
        </ExampleShowcaseCard>
      )}

      {/* Wide Board 10: Mudanças de cor entre instâncias correspondentes */}
      {mudancasNode && (
        <ExampleShowcaseCard title={mudancasHeading}>
          <div className="space-y-3">
            {mudancasRows.map((row, idx) => {
              const s = collectLeafStrings(row);
              const title = s[0] ?? (isNodeObj(row) ? row.n : '');
              const source = s[1] ?? '';
              const claroText = s.find((x) => x.startsWith('Claro')) ?? '';
              const escuroText = s.find((x) => x.startsWith('Escuro')) ?? '';
              const sampleLbl = s.find((x, j) => j > 2 && !x.startsWith('Claro') && !x.startsWith('Escuro')) ?? title;

              return (
                <div
                  key={idx}
                  className="rounded-[10px] border border-[#C5D4EB] bg-white p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center"
                >
                  <div className="lg:col-span-4 space-y-0.5">
                    <div className="font-rawline font-bold text-[14px] text-[#071D41]">
                      {title}
                    </div>
                    <div className="font-rawline text-[12px] text-[#565C65]">
                      {source}
                    </div>
                  </div>
                  <div className="lg:col-span-4 rounded-[8px] border border-[#DFE1E2] bg-[#FCFCFC] px-3 py-2 space-y-1">
                    <div className="font-mono text-[11px] text-[#3D4551]">{claroText}</div>
                    <div className="font-rawline font-semibold text-[12px] text-[#1351B4]">
                      {sampleLbl}
                    </div>
                  </div>
                  <div className="lg:col-span-4 rounded-[8px] bg-[#13171F] px-3 py-2 space-y-1 text-white">
                    <div className="font-mono text-[11px] text-[#98AFD2]">{escuroText}</div>
                    <div className="font-rawline font-semibold text-[12px] text-[#81AEFC]">
                      {sampleLbl}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ExampleShowcaseCard>
      )}
    </div>
  );
};
