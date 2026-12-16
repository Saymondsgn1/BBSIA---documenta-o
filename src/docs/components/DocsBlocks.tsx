import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { SeloBadge, SeloRow } from './SeloBadge.tsx';
import { DOC_CHAPTERS } from '../data/navigation.ts';
import { stripNavNumber } from '../data/treeHelpers.ts';

/* ---------- Em 30 segundos ---------- */
interface Em30SegundosCardProps {
  title?: string;
  selos?: string[];
  bulletsText: string;
  footerText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaUppercase?: boolean;
  illustrationSrc?: string;
  illustrationAlt?: string;
  onCtaClick?: () => void;
  onOpenLegend?: () => void;
}

export const Em30SegundosCard: React.FC<Em30SegundosCardProps> = ({
  title = 'Em 30 segundos',
  selos = ['ESSENCIAL'],
  bulletsText,
  footerText,
  ctaLabel,
  ctaHref,
  ctaUppercase = false,
  illustrationSrc,
  illustrationAlt,
  onCtaClick,
  onOpenLegend,
}) => {
  const lines = bulletsText.split('\n').filter((l) => l.trim().length > 0);

  if (illustrationSrc) {
    return (
      <section
        aria-label={title}
        className="rounded-[8px] bg-[#EDF5FF] p-6 sm:p-[32px] flex flex-col lg:flex-row items-center gap-6 lg:gap-[24px]"
      >
        <div className="shrink-0 flex justify-center">
          <img
            src={illustrationSrc}
            alt={illustrationAlt ?? ''}
            className="w-full max-w-[340px] lg:w-[384px] h-auto object-contain"
          />
        </div>

        <div className="flex-1 min-w-0 space-y-[16px]">
          <div className="flex flex-wrap items-center gap-[12px]">
            <h2 className="font-rawline font-bold text-[26px] sm:text-[32px] leading-[1.35] text-[#155BCB]">
              {title}
            </h2>
            <SeloRow selos={selos} />
          </div>
          <ul className="space-y-1.5 font-rawline font-medium text-[15px] sm:text-[16px] leading-[1.5] text-[#071D41]">
            {lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          {ctaLabel && (
            <div className="pt-1">
              {ctaHref ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className={`bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[14px] h-[36px] px-[20px] rounded-[19px] inline-flex items-center justify-center transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                    ctaUppercase ? 'uppercase' : ''
                  }`}
                >
                  <span>{ctaLabel}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onCtaClick}
                  className={`bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[14px] h-[36px] px-[20px] rounded-[19px] inline-flex items-center justify-center transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                    ctaUppercase ? 'uppercase' : ''
                  }`}
                >
                  <span>{ctaLabel}</span>
                </button>
              )}
            </div>
          )}
          {footerText && (
            <p className="font-rawline font-medium text-[14px] leading-[20px] text-[#3D4551] pt-1">
              {onOpenLegend ? (
                <button
                  type="button"
                  onClick={onOpenLegend}
                  className="text-left hover:underline text-[#3D4551] hover:text-[#1351B4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
                >
                  {footerText}
                </button>
              ) : (
                footerText
              )}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={title}
      className="rounded-[12px] bg-[#EDF5FF] p-6 space-y-[12px]"
    >
      <div className="flex flex-wrap items-center gap-[12px]">
        <h2 className="font-rawline font-bold text-[20px] leading-[28px] text-[#071D41]">
          {title}
        </h2>
        <SeloRow selos={selos} />
      </div>
      <ul className="space-y-1.5 font-rawline font-medium text-[15px] sm:text-[16px] leading-[24px] text-[#071D41]">
        {lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      {ctaLabel && (
        <div className="pt-1">
          {ctaHref ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className={`bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[14px] px-4 py-2 rounded-[20px] inline-flex items-center gap-1.5 transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                ctaUppercase ? 'uppercase' : ''
              }`}
            >
              <span>{ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onCtaClick}
              className={`bg-[#1351B4] hover:bg-[#0C326F] active:bg-[#071D41] text-white font-rawline font-semibold text-[14px] px-4 py-2 rounded-[20px] inline-flex items-center gap-1.5 transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C] ${
                ctaUppercase ? 'uppercase' : ''
              }`}
            >
              <span>{ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
      {footerText && (
        <p className="font-rawline font-medium text-[14px] leading-[20px] text-[#3D4551] pt-1">
          {onOpenLegend ? (
            <button
              type="button"
              onClick={onOpenLegend}
              className="text-left text-[#3D4551] hover:text-[#1351B4] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
            >
              {footerText}
            </button>
          ) : (
            footerText
          )}
        </p>
      )}
    </section>
  );
};

/* ---------- Editorial Classification Legend Bar (Cap 02 / Cap 03 / Home) ---------- */
export const EditorialLegendBar: React.FC<{
  id?: string;
  items: { label: string; desc: string }[];
}> = ({ id, items }) => {
  if (items.length === 0) return null;
  return (
    <section
      id={id}
      aria-label="Legenda editorial"
      className="scroll-mt-[96px] rounded-[12px] bg-[#EDF5FF] p-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {items.map((item) => (
          <div key={item.label} className="space-y-2">
            <SeloBadge label={item.label} />
            <p className="font-rawline font-medium text-[14px] leading-[21px] text-[#071D41]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ---------- Como ler esta documentação (Master Legend) ---------- */
export interface LegendGroup {
  title: string;
  items: { selo: string; description: string }[];
}

interface LegendMasterCardProps {
  id?: string;
  title: string;
  groups: LegendGroup[];
  evidenceNote: string;
}

export const LegendMasterCard: React.FC<LegendMasterCardProps> = ({
  id = 'como-ler-esta-documentacao',
  title,
  groups,
  evidenceNote,
}) => {
  return (
    <section
      id={id}
      className="scroll-mt-[96px] rounded-[12px] bg-[#EDF5FF] p-6 space-y-5"
    >
      <h2 className="font-rawline font-bold text-[20px] leading-[28px] text-[#071D41]">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((g, idx) => (
          <div key={idx} className="space-y-3">
            <h3 className="font-rawline font-bold text-[16px] text-[#071D41]">
              {g.title}
            </h3>
            <ul className="space-y-2.5">
              {g.items.map((item, j) => (
                <li key={j} className="flex items-center gap-3">
                  <SeloBadge label={item.selo} />
                  <span className="font-rawline font-medium text-[15px] text-[#071D41]">
                    {item.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="font-rawline font-medium text-[15px] leading-[22px] text-[#071D41] pt-3 border-t border-[#C5D4EB]">
        {evidenceNote}
      </p>
    </section>
  );
};

/* ---------- Chapter Hero + Arara + Index ---------- */
interface ChapterHeroProps {
  revision: string;
  title: string;
  titleColor?: 'blue' | 'dark';
  highlightLine?: string;
  subtitle: string;
  subtitleStyle?: 'bold' | 'medium' | 'muted';
  metaLine?: string;
  metaStyle?: 'muted' | 'kicker';
  tags?: string[];
  araraSrc?: string;
  araraAlt?: string;
  araraWidthClass?: string;
  em30Node?: React.ReactNode;
  tocTitle?: string;
  tocTitleColor?: 'dark' | 'blue';
  tocItems?: { id: string; label: string }[];
  onJumpToSection?: (id: string) => void;
}

const TAG_SEMANTIC_COLORS = ['text-[#1351B4]', 'text-[#256446]', 'text-[#947100]'];

export const ChapterHero: React.FC<ChapterHeroProps> = ({
  revision,
  title,
  titleColor = 'blue',
  highlightLine,
  subtitle,
  subtitleStyle = 'medium',
  metaLine,
  metaStyle = 'muted',
  tags,
  araraSrc,
  araraAlt,
  araraWidthClass,
  em30Node,
  tocTitle = 'Conteúdo',
  tocTitleColor = 'dark',
  tocItems = [],
  onJumpToSection,
}) => {
  const subtitleCls =
    subtitleStyle === 'bold'
      ? 'font-rawline font-bold text-[18px] sm:text-[20px] leading-[1.5] text-[#071D41]'
      : subtitleStyle === 'muted'
      ? 'font-rawline font-medium text-[16px] leading-[1.45] text-[#6B7280]'
      : 'font-rawline font-medium text-[16px] leading-[1.45] text-[#071D41]';

  const metaCls =
    metaStyle === 'kicker'
      ? 'font-rawline font-bold text-[12px] leading-[14px] tracking-[0.04em] uppercase text-[#155BCB]'
      : 'font-rawline font-medium text-[15px] sm:text-[16px] leading-[1.5] text-[#8D9297]';

  return (
    <div className="space-y-6 pb-8 border-b border-[#C6CACE]">
      <div className="w-full text-right font-rawline font-bold text-[14px] sm:text-[16px] text-[#155BCB]">
        {revision}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 lg:gap-10">
        <div className="space-y-3 flex-1 min-w-0">
          <h1
            className={`font-rawline font-bold text-[30px] sm:text-[36px] leading-[1.35] ${
              titleColor === 'dark' ? 'text-[#071D41]' : 'text-[#1351B4]'
            }`}
          >
            {title}
          </h1>
          {highlightLine && (
            <p className="font-rawline font-bold text-[18px] sm:text-[20px] leading-[1.45] text-[#155BCB]">
              {highlightLine}
            </p>
          )}
          <p className={subtitleCls}>{subtitle}</p>
          {metaLine && <p className={metaCls}>{metaLine}</p>}
          {tags && tags.length > 0 && (
            <p className="font-rawline font-semibold text-[13px] pt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              {tags.map((tag, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="text-[#8D9297]">·</span>}
                  <span className={TAG_SEMANTIC_COLORS[i % TAG_SEMANTIC_COLORS.length]}>{tag}</span>
                </React.Fragment>
              ))}
            </p>
          )}
        </div>
        {araraSrc && (
          <div className="shrink-0 flex justify-center md:justify-end">
            <img
              src={araraSrc}
              alt={araraAlt ?? ''}
              className={`${araraWidthClass ?? 'w-[200px] sm:w-[260px]'} h-auto object-contain rounded-[12px]`}
            />
          </div>
        )}
      </div>

      {em30Node}

      {tocItems.length > 0 && (
        <div className="space-y-[16px] pt-2">
          <h2
            className={`font-rawline font-bold text-[16px] ${
              tocTitleColor === 'blue' ? 'text-[#1351B4]' : 'text-[#071D41]'
            }`}
          >
            {tocTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
            {tocItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToSection?.(item.id)}
                className="text-left font-rawline font-medium text-[14px] text-[#155BCB] hover:underline py-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- Subsection Header ---------- */
interface SubsectionHeaderProps {
  id: string;
  kicker?: string;
  selos?: string[];
  title: string;
  lead?: string;
}

export const SubsectionHeader: React.FC<SubsectionHeaderProps> = ({
  id,
  kicker,
  selos,
  title,
  lead,
}) => {
  return (
    <div id={id} className="scroll-mt-[96px] space-y-2.5">
      {kicker && (
        <div className="font-rawline font-bold text-[12px] tracking-[0.08em] uppercase text-[#155BCB]">
          {kicker}
        </div>
      )}
      <SeloRow selos={selos} />
      <h2 className="font-rawline font-bold text-[24px] sm:text-[28px] leading-[1.25] text-[#071D41]">
        {title}
      </h2>
      {lead && (
        <p className="font-rawline font-medium text-[16px] leading-[25px] text-[#3D4551] w-full">
          {lead}
        </p>
      )}
    </div>
  );
};

/* ---------- DocsTable ---------- */
interface DocsTableProps {
  headers: string[];
  rows: string[][];
}

function renderCellContent(cell: string) {
  const p1Match = cell.match(/^(P1\s*·)\s*(.*)$/);
  if (p1Match) {
    return (
      <span className="font-semibold text-[#071D41]">
        <span className="font-bold text-[#B50909]">{p1Match[1]}</span> {p1Match[2]}
      </span>
    );
  }
  const p2Match = cell.match(/^(P2\s*·)\s*(.*)$/);
  if (p2Match) {
    return (
      <span className="font-semibold text-[#071D41]">
        <span className="font-bold text-[#947100]">{p2Match[1]}</span> {p2Match[2]}
      </span>
    );
  }
  return cell;
}

export const DocsTable: React.FC<DocsTableProps> = ({ headers, rows }) => {
  return (
    <div className="w-full overflow-x-auto rounded-[12px] border border-[#DFE1E2] bg-white">
      <table className="w-full border-collapse text-left font-rawline min-w-[600px]">
        <thead>
          <tr className="bg-[#EDF5FF] border-b border-[#C5D4EB]">
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 font-bold text-[13px] text-[#071D41] uppercase tracking-[0.03em]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#DFE1E2]">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-[#FCFCFC] transition-colors align-top">
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 text-[14px] leading-[21px] ${
                    cIdx === 0 ? 'font-semibold text-[#071D41] w-[26%]' : 'font-normal text-[#3D4551]'
                  }`}
                >
                  {renderCellContent(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ---------- PerspectiveCards (2 or 3 col cards) ---------- */
export interface CardItem {
  selos?: string[];
  category?: string;
  title: string;
  body: string;
  footer?: string;
}

export const PerspectiveGrid: React.FC<{ items: CardItem[]; cols?: 1 | 2 | 3 | 4 }> = ({
  items,
  cols = 2,
}) => {
  const colCls =
    cols === 1
      ? 'grid-cols-1'
      : cols === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : cols === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';
  return (
    <div className={`grid ${colCls} gap-4`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="rounded-[12px] border border-[#C5D4EB] bg-white p-5 space-y-2 flex flex-col justify-between"
        >
          <div className="space-y-2">
            {item.selos && <SeloRow selos={item.selos} />}
            {item.category && (
              <div className="font-rawline font-bold text-[11px] tracking-[0.07em] uppercase text-[#155BCB]">
                {item.category}
              </div>
            )}
            <h3 className="font-rawline font-bold text-[17px] leading-[24px] text-[#071D41]">
              {item.title}
            </h3>
            <p className="font-rawline font-normal text-[14px] leading-[21px] text-[#3D4551] whitespace-pre-line">
              {item.body}
            </p>
          </div>
          {item.footer && (
            <p className="font-rawline font-medium text-[12px] leading-[18px] text-[#565C65] pt-2 border-t border-[#F0F0F0]">
              {item.footer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

/* ---------- CalloutCard ---------- */
export const CalloutCard: React.FC<{
  title: string;
  body: string;
  selos?: string[];
  tone?: 'info' | 'warning' | 'neutral';
}> = ({ title, body, selos, tone = 'neutral' }) => {
  const toneCls =
    tone === 'warning'
      ? 'bg-[#FFF5C2]/55 border-[#DDAA01]'
      : tone === 'info'
      ? 'bg-[#EDF5FF] border-[#C5D4EB]'
      : 'bg-[#F8F8F8] border-[#DFE1E2]';

  return (
    <div className={`rounded-[12px] border p-5 space-y-2 ${toneCls}`}>
      <SeloRow selos={selos} />
      <h3 className="font-rawline font-bold text-[17px] leading-[24px] text-[#071D41]">
        {title}
      </h3>
      <p className="font-rawline font-medium text-[14px] sm:text-[15px] leading-[22px] text-[#3D4551]">
        {body}
      </p>
    </div>
  );
};

/* ---------- ChapterNavFooter (Previous / Next chapter) ---------- */
export const ChapterNavFooter: React.FC<{
  currentChapterId: string;
  onNavigate: (chapterId: string, sectionId?: string) => void;
}> = ({ currentChapterId, onNavigate }) => {
  const idx = DOC_CHAPTERS.findIndex((c) => c.id === currentChapterId);
  const prev = idx > 0 ? DOC_CHAPTERS[idx - 1] : null;
  const next = idx >= 0 && idx < DOC_CHAPTERS.length - 1 ? DOC_CHAPTERS[idx + 1] : null;

  return (
    <div className="pt-8 mt-10 border-t border-[#DFE1E2] grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prev ? (
        <button
          type="button"
          onClick={() => onNavigate(prev.id)}
          className="text-left p-4 rounded-[12px] border border-[#DFE1E2] hover:border-[#1351B4] hover:bg-[#1351B4]/[0.06] active:bg-[#1351B4]/[0.12] transition-colors duration-75 flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
        >
          <ArrowLeft className="w-5 h-5 text-[#1351B4] shrink-0" />
          <div>
            <div className="font-rawline text-[12px] font-semibold uppercase text-[#565C65]">
              Capítulo anterior
            </div>
            <div className="font-rawline font-bold text-[15px] text-[#071D41]">
              {stripNavNumber(prev.title)}
            </div>
          </div>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left p-4 rounded-[12px] border border-[#DFE1E2] hover:border-[#1351B4] hover:bg-[#1351B4]/[0.06] active:bg-[#1351B4]/[0.12] transition-colors duration-75 flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
        >
          <ArrowLeft className="w-5 h-5 text-[#1351B4] shrink-0" />
          <div>
            <div className="font-rawline text-[12px] font-semibold uppercase text-[#565C65]">
              Voltar
            </div>
            <div className="font-rawline font-bold text-[15px] text-[#071D41]">
              Início da documentação
            </div>
          </div>
        </button>
      )}

      {next && (
        <button
          type="button"
          onClick={() => onNavigate(next.id)}
          className="text-right p-4 rounded-[12px] border border-[#DFE1E2] hover:border-[#1351B4] hover:bg-[#1351B4]/[0.06] active:bg-[#1351B4]/[0.12] transition-colors duration-75 flex items-center justify-end gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
        >
          <div>
            <div className="font-rawline text-[12px] font-semibold uppercase text-[#565C65]">
              Próximo capítulo
            </div>
            <div className="font-rawline font-bold text-[15px] text-[#071D41]">
              {stripNavNumber(next.title)}
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#1351B4] shrink-0" />
        </button>
      )}
    </div>
  );
};
