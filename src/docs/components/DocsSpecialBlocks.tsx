import React, { useState } from 'react';
import { ArrowRight, Maximize2, X, ChevronDown, Circle, Plus, Layers } from 'lucide-react';
import { SeloRow } from './SeloBadge.tsx';

/* ---------- 1. KPI Row (Cap 01.04) ---------- */
export const KpiRow: React.FC<{ items: { value: string; label: string }[] }> = ({ items }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    {items.map((kpi, i) => (
      <div
        key={i}
        className="rounded-[12px] border border-[#C5D4EB] bg-[#EDF5FF]/60 p-5 flex flex-col justify-center"
      >
        <div className="font-rawline font-extrabold text-[36px] sm:text-[42px] leading-tight text-[#1351B4]">
          {kpi.value}
        </div>
        <div className="font-rawline font-semibold text-[15px] text-[#071D41] mt-1">
          {kpi.label}
        </div>
      </div>
    ))}
  </div>
);

/* ---------- 2. Step Flow (Curadoria / F01 / J01 / Modelo / Ciclo) ---------- */
export const StepFlow: React.FC<{
  title?: string;
  steps: { tag?: string; title: string; desc: string }[];
}> = ({ title, steps }) => (
  <div className="rounded-[12px] border border-[#DFE1E2] bg-[#FCFCFC] p-5 space-y-4">
    {title && (
      <div className="font-rawline font-bold text-[12px] tracking-[0.08em] uppercase text-[#155BCB]">
        {title}
      </div>
    )}
    <div className="flex flex-col lg:flex-row items-stretch gap-3">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex-1 rounded-[10px] border border-[#C5D4EB] bg-white p-4 space-y-1.5">
            {step.tag && (
              <div className="font-rawline font-bold text-[11px] tracking-[0.06em] uppercase text-[#155BCB]">
                {step.tag}
              </div>
            )}
            <div className="font-rawline font-bold text-[16px] text-[#071D41]">
              {step.title}
            </div>
            <div className="font-rawline text-[13px] leading-[19px] text-[#3D4551] whitespace-pre-line">
              {step.desc}
            </div>
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center justify-center text-[#155BCB] shrink-0 py-1 lg:py-0">
              <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  </div>
);

/* ---------- 3. Sitemap Organogram Grid (Cap 02.01) ---------- */
export const SitemapGrid: React.FC<{
  rootTitle: string;
  rootSubtitle: string;
  groups: { title: string; items: { label: string; route: string }[] }[];
}> = ({ rootTitle, rootSubtitle, groups }) => (
  <div className="py-2">
    {/* Root card */}
    <div className="max-w-[440px] w-full mx-auto rounded-[10px] border-[1.5px] border-[#155BCB] bg-[#EDF5FF] px-6 py-4 text-center">
      <div className="font-rawline font-bold text-[16px] leading-[22px] text-[#155BCB]">
        {rootTitle}
      </div>
      {rootSubtitle && (
        <div className="font-rawline font-medium text-[13px] leading-[19px] text-[#071D41] mt-1">
          {rootSubtitle}
        </div>
      )}
    </div>

    {/* Organogram vertical stem + horizontal distribution (lg+) */}
    <div className="hidden lg:block" aria-hidden="true">
      <div className="w-[1.5px] h-6 bg-[#155BCB] mx-auto" />
      <div className="grid grid-cols-4 gap-4">
        {groups.map((_, i) => {
          const isFirst = i === 0;
          const isLast = i === groups.length - 1;
          return (
            <div key={i} className="relative h-6">
              {groups.length > 1 && (
                <div
                  className={`absolute top-0 h-[1.5px] bg-[#155BCB] ${
                    isFirst
                      ? 'left-1/2 -right-2'
                      : isLast
                      ? '-left-2 right-1/2'
                      : '-left-2 -right-2'
                  }`}
                />
              )}
              <div className="w-[1.5px] h-full bg-[#155BCB] mx-auto" />
            </div>
          );
        })}
      </div>
    </div>

    {/* Mobile / tablet vertical spacer */}
    <div className="h-4 lg:hidden" aria-hidden="true" />

    {/* Four destination group columns */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
      {groups.map((g, i) => (
        <div
          key={i}
          className="rounded-[10px] border-[1.5px] border-[#155BCB] bg-[#EDF5FF] p-5 space-y-4 flex flex-col"
        >
          <div className="font-rawline font-bold text-[12px] tracking-[0.06em] uppercase text-[#155BCB]">
            {g.title}
          </div>
          <ul className="space-y-3">
            {g.items.map((item, j) => (
              <li key={j} className="space-y-0.5">
                <div className="font-rawline font-bold text-[14px] leading-[19px] text-[#071D41]">
                  {item.label}
                </div>
                <div className="font-rawline font-medium text-[13px] leading-[18px] text-[#155BCB]">
                  {item.route}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

/* ---------- 4. Contribution Tree (Cap 02.04) ---------- */
export const ContributionTree: React.FC<{
  heading: string;
  branches: { condition: string; detail: string }[];
  footer: string;
}> = ({ heading, branches, footer }) => (
  <div className="rounded-[12px] border border-[#C5D4EB] bg-[#EDF5FF]/50 p-5 space-y-4">
    <div className="font-rawline font-bold text-[12px] tracking-[0.08em] uppercase text-[#155BCB]">
      {heading}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {branches.map((b, i) => (
        <div key={i} className="rounded-[10px] border border-[#C5D4EB] bg-white p-4 space-y-2">
          <div className="font-rawline font-bold text-[16px] text-[#071D41]">{b.condition}</div>
          <div className="font-rawline text-[14px] leading-[21px] text-[#3D4551] whitespace-pre-line">
            {b.detail}
          </div>
        </div>
      ))}
    </div>
    <p className="font-rawline font-medium text-[14px] text-[#071D41] pt-1">{footer}</p>
  </div>
);

/* ---------- 5. Solution Card Anatomy (Cap 03.04) ---------- */
export const SolutionDetailAnatomy: React.FC<{
  breadcrumb: string;
  meta: string;
  title: string;
  org: string;
  summary: string;
  blocks: { title: string; desc: string }[];
  actions: { label: string; desc: string }[];
  note: string;
}> = ({ breadcrumb, meta, title, org, summary, blocks, actions, note }) => (
  <div className="rounded-[12px] border border-[#C5D4EB] bg-white p-5 sm:p-6 space-y-5 shadow-sm">
    <div className="space-y-1.5 border-b border-[#DFE1E2] pb-4">
      <div className="font-rawline font-semibold text-[12px] text-[#155BCB]">{breadcrumb}</div>
      <div className="font-rawline text-[13px] text-[#565C65]">{meta}</div>
      <h3 className="font-rawline font-bold text-[24px] text-[#071D41]">{title}</h3>
      <div className="font-rawline font-semibold text-[14px] text-[#1351B4]">{org}</div>
      <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551] pt-1">{summary}</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {blocks.map((b, i) => (
        <div key={i} className="rounded-[8px] bg-[#F8F8F8] border border-[#DFE1E2] p-3.5 space-y-1">
          <div className="font-rawline font-bold text-[14px] text-[#071D41]">{b.title}</div>
          <div className="font-rawline text-[13px] text-[#3D4551]">{b.desc}</div>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {actions.map((a, i) => (
        <div key={i} className="rounded-[8px] bg-[#EDF5FF] border border-[#C5D4EB] p-3.5 space-y-1">
          <div className="font-rawline font-bold text-[14px] text-[#1351B4]">{a.label}</div>
          <div className="font-rawline text-[13px] text-[#3D4551]">{a.desc}</div>
        </div>
      ))}
    </div>
    <p className="font-rawline text-[13px] text-[#565C65]">{note}</p>
  </div>
);

/* ---------- 6. Color Swatch Helper & Token Catalog (DS 03) ---------- */
function extractHex(str: string): string | null {
  const m = str.match(/#[0-9A-Fa-f]{6,8}/);
  return m ? m[0] : null;
}

export const TokenCatalogTable: React.FC<{
  headers: string[];
  groups: { groupName: string; countLabel: string; rows: { token: string; light: string; dark: string }[] }[];
}> = ({ headers, groups }) => (
  <div className="w-full overflow-x-auto rounded-[12px] border border-[#DFE1E2] bg-white">
    <table className="w-full border-collapse text-left font-rawline min-w-[660px]">
      <thead>
        <tr className="bg-[#EDF5FF] border-b border-[#C5D4EB]">
          {headers.map((h, i) => (
            <th key={i} className="px-4 py-3 font-bold text-[13px] text-[#071D41] uppercase tracking-[0.03em]">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {groups.map((g, gIdx) => (
          <React.Fragment key={gIdx}>
            <tr className="bg-[#F8F8F8] border-y border-[#DFE1E2]">
              <td colSpan={2} className="px-4 py-2 font-bold text-[12px] tracking-[0.06em] uppercase text-[#071D41]">
                {g.groupName}
              </td>
              <td className="px-4 py-2 font-bold text-[12px] tracking-[0.06em] uppercase text-[#565C65] text-right">
                {g.countLabel}
              </td>
            </tr>
            {g.rows.map((r, rIdx) => {
              const hexL = extractHex(r.light);
              const hexD = extractHex(r.dark);
              return (
                <tr key={rIdx} className="border-b border-[#DFE1E2] last:border-b-0 hover:bg-[#FCFCFC]">
                  <td className="px-4 py-2.5 text-[13px] font-medium text-[#071D41]">{r.token}</td>
                  <td className="px-4 py-2.5 text-[13px] font-mono text-[#3D4551]">
                    <span className="inline-flex items-center gap-2">
                      {hexL && (
                        <span
                          className="w-4 h-4 rounded border border-[#C6CACE] shrink-0"
                          style={{ backgroundColor: hexL }}
                        />
                      )}
                      <span>{r.light}</span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-[13px] font-mono text-[#3D4551]">
                    <span className="inline-flex items-center gap-2">
                      {hexD && (
                        <span
                          className="w-4 h-4 rounded border border-[#C6CACE] shrink-0"
                          style={{ backgroundColor: hexD }}
                        />
                      )}
                      <span>{r.dark}</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </React.Fragment>
        ))}
      </tbody>
    </table>
  </div>
);

export const GovBrPaletteGrid: React.FC<{ items: { name: string; hex: string }[] }> = ({ items }) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
    {items.map((c, i) => {
      const hex = extractHex(c.hex) ?? '#FFFFFF';
      return (
        <div key={i} className="rounded-[10px] border border-[#DFE1E2] bg-white overflow-hidden">
          <div className="h-14 w-full border-b border-[#DFE1E2]" style={{ backgroundColor: hex }} />
          <div className="p-2.5 space-y-0.5">
            <div className="font-rawline font-semibold text-[12px] text-[#071D41] truncate" title={c.name}>
              {c.name}
            </div>
            <div className="font-mono text-[11px] text-[#565C65]">{c.hex}</div>
          </div>
        </div>
      );
    })}
  </div>
);

/* ---------- 7. Typography Table (DS 04) ---------- */
export const TypographyTable: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <div className="w-full overflow-x-auto rounded-[12px] border border-[#DFE1E2] bg-white">
    <table className="w-full border-collapse text-left font-rawline min-w-[600px]">
      <thead>
        <tr className="bg-[#EDF5FF] border-b border-[#C5D4EB]">
          {headers.map((h, i) => (
            <th key={i} className="px-4 py-3 font-bold text-[13px] text-[#071D41] uppercase tracking-[0.03em]">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[#DFE1E2]">
        {rows.map((r, i) => {
          const pxMatch = r[1]?.match(/\d+/);
          const sizePx = pxMatch ? Math.min(36, Math.max(12, parseInt(pxMatch[0], 10))) : 16;
          return (
            <tr key={i} className="hover:bg-[#FCFCFC]">
              <td className="px-4 py-3 font-bold text-[#071D41]" style={{ fontSize: `${sizePx}px`, lineHeight: 1.2 }}>
                {r[0]}
              </td>
              <td className="px-4 py-3 text-[14px] text-[#3D4551]">{r[1]}</td>
              <td className="px-4 py-3 text-[14px] text-[#3D4551]">{r[2]}</td>
              <td className="px-4 py-3 text-[14px] text-[#3D4551]">{r[3]}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

/* ---------- 8. DS 06 Component Specimens (Light vs Dark) ---------- */
export const ComponentSpecimens: React.FC<{
  buttonSpecimen: { title: string; lightLabel: string; lightBtn: string; darkLabel: string; darkBtn: string };
  filterSpecimen: { title: string; lightLabel: string; lightBtn: string; darkLabel: string; darkBtn: string };
  chipSpecimen: { title: string; lightLabel: string; lightChip: string; darkLabel: string; darkChip: string };
  menuSpecimen: { title: string; lightLabel: string; lightText: string; darkLabel: string; darkText: string };
  cardSpecimen: { title: string; lightLabel: string; lightTag: string; lightDesc: string; darkLabel: string; darkTag: string; darkDesc: string };
  bannerLight: { label: string; kicker: string; title: string; desc: string };
  bannerDark: { label: string; kicker: string; title: string; desc: string };
  headerLight: { label: string; brand: string; nav: string[]; cta1: string; cta2: string };
  headerDark: { label: string; brand: string; nav: string[]; cta1: string; cta2: string };
  iconLabels: [string, string];
}> = ({
  buttonSpecimen,
  filterSpecimen,
  chipSpecimen,
  menuSpecimen,
  cardSpecimen,
  bannerLight,
  bannerDark,
  headerLight,
  headerDark,
  iconLabels,
}) => (
  <div className="space-y-4">
    {/* Row 1: Button + Filter */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 space-y-3">
        <div className="font-rawline font-bold text-[14px] text-[#071D41]">{buttonSpecimen.title}</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[8px] bg-[#FCFCFC] border border-[#DFE1E2] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#565C65]">{buttonSpecimen.lightLabel}</div>
            <span className="inline-flex items-center justify-center px-5 h-[36px] rounded-[20px] bg-[#155BCB] text-white font-semibold text-[14px]">
              {buttonSpecimen.lightBtn}
            </span>
          </div>
          <div className="rounded-[8px] bg-[#13171F] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#C5D4EB]">{buttonSpecimen.darkLabel}</div>
            <span className="inline-flex items-center justify-center px-5 h-[36px] rounded-[20px] bg-[#155BCB] text-white font-semibold text-[14px]">
              {buttonSpecimen.darkBtn}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 space-y-3">
        <div className="font-rawline font-bold text-[14px] text-[#071D41]">{filterSpecimen.title}</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[8px] bg-[#FCFCFC] border border-[#DFE1E2] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#565C65]">{filterSpecimen.lightLabel}</div>
            <span className="inline-flex items-center justify-center px-4 h-[32px] rounded-[4px] border border-[#155BCB] text-[#155BCB] font-semibold text-[13px]">
              {filterSpecimen.lightBtn}
            </span>
          </div>
          <div className="rounded-[8px] bg-[#13171F] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#C5D4EB]">{filterSpecimen.darkLabel}</div>
            <span className="inline-flex items-center justify-center px-4 h-[32px] rounded-[4px] border border-[#73B3E7] text-[#73B3E7] font-semibold text-[13px]">
              {filterSpecimen.darkBtn}
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Row 2: Chip + Menu */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 space-y-3">
        <div className="font-rawline font-bold text-[14px] text-[#071D41]">{chipSpecimen.title}</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[8px] bg-[#FCFCFC] border border-[#DFE1E2] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#565C65]">{chipSpecimen.lightLabel}</div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4E5FF] text-[#155BCB] font-semibold text-[12px]">
              <Circle className="w-2.5 h-2.5 fill-current" />
              {chipSpecimen.lightChip}
            </span>
          </div>
          <div className="rounded-[8px] bg-[#13171F] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#C5D4EB]">{chipSpecimen.darkLabel}</div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#252F3E] text-[#A1D3FF] font-semibold text-[12px]">
              <Circle className="w-2.5 h-2.5 fill-current" />
              {chipSpecimen.darkChip}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 space-y-3">
        <div className="font-rawline font-bold text-[14px] text-[#071D41]">{menuSpecimen.title}</div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-[8px] bg-[#FCFCFC] border border-[#DFE1E2] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#565C65]">{menuSpecimen.lightLabel}</div>
            <span className="inline-flex items-center gap-1.5 text-[#071D41] font-semibold text-[14px]">
              {menuSpecimen.lightText}
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
          <div className="rounded-[8px] bg-[#13171F] p-4 space-y-2">
            <div className="text-[11px] font-bold text-[#C5D4EB]">{menuSpecimen.darkLabel}</div>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold text-[14px]">
              {menuSpecimen.darkText}
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Card specimen */}
    <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 space-y-3">
      <div className="font-rawline font-bold text-[14px] text-[#071D41]">{cardSpecimen.title}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-[10px] bg-[#FCFCFC] border border-[#DFE1E2] p-4 space-y-2">
          <div className="text-[11px] font-bold text-[#565C65]">{cardSpecimen.lightLabel}</div>
          <div className="rounded-[10px] bg-white border border-[#C5D4EB] p-4 shadow-sm space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EDF5FF] text-[#155BCB] font-bold text-[11px]">
              {cardSpecimen.lightTag}
            </span>
            <p className="text-[14px] text-[#071D41] leading-snug">{cardSpecimen.lightDesc}</p>
          </div>
        </div>
        <div className="rounded-[10px] bg-[#13171F] p-4 space-y-2">
          <div className="text-[11px] font-bold text-[#C5D4EB]">{cardSpecimen.darkLabel}</div>
          <div className="rounded-[10px] bg-[#252F3E] border border-[#345D96] p-4 space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#155BCB] text-white font-bold text-[11px]">
              {cardSpecimen.darkTag}
            </span>
            <p className="text-[14px] text-white leading-snug">{cardSpecimen.darkDesc}</p>
          </div>
        </div>
      </div>
    </div>

    {/* Banners Light & Dark (Figma Banner 3 - compacto 10020:3522 / 10020:3526) */}
    <div className="space-y-4">
      <div className="rounded-[8px] border border-[#DCE1E6] bg-white p-4 space-y-4">
        <div className="font-rawline text-[12px] font-bold text-[#1351B4]">{bannerLight.label}</div>
        <div className="rounded-[20px] bg-[#EDF5FF] border border-white px-6 sm:px-[40px] py-[24px] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-[12px] bg-white shadow-sm flex items-center justify-center text-[#1351B4] shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="font-rawline text-[11px] font-bold uppercase tracking-[0.04em] text-[#155BCB]">
                {bannerLight.kicker}
              </div>
              <div className="font-rawline font-bold text-[20px] leading-[28px] text-[#071D41]">
                {bannerLight.title}
              </div>
              <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551]">
                {bannerLight.desc}
              </p>
            </div>
          </div>
          <img
            src="/docs-assets/arara-cap02.png"
            alt=""
            className="w-[200px] sm:w-[240px] h-auto object-contain shrink-0"
          />
        </div>
      </div>

      <div className="rounded-[8px] border border-[#DCE1E6] bg-[#13171F] p-4 space-y-4">
        <div className="font-rawline text-[12px] font-bold text-[#98AFD2]">{bannerDark.label}</div>
        <div className="rounded-[20px] bg-[#13171F] border border-[#1351B4] px-6 sm:px-[40px] py-[24px] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-[12px] bg-[#252F3E] flex items-center justify-center text-[#81AEFC] shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="font-rawline text-[11px] font-bold uppercase tracking-[0.04em] text-[#81AEFC]">
                {bannerDark.kicker}
              </div>
              <div className="font-rawline font-bold text-[20px] leading-[28px] text-white">
                {bannerDark.title}
              </div>
              <p className="font-rawline text-[14px] leading-[21px] text-[#E1E7F1]">
                {bannerDark.desc}
              </p>
            </div>
          </div>
          <img
            src="/docs-assets/arara-cap02.png"
            alt=""
            className="w-[200px] sm:w-[240px] h-auto object-contain shrink-0"
          />
        </div>
      </div>
    </div>

    {/* Headers Light & Dark */}
    <div className="space-y-3">
      {[
        { data: headerLight, bg: 'bg-[#1351B4]', wrap: 'bg-white border-[#DFE1E2]', lbl: 'text-[#565C65]' },
        { data: headerDark, bg: 'bg-[#252F3E]', wrap: 'bg-[#13171F] border-[#252F3E]', lbl: 'text-[#C5D4EB]' },
      ].map((h, i) => (
        <div key={i} className={`rounded-[12px] border p-4 space-y-2 ${h.wrap}`}>
          <div className={`text-[11px] font-bold ${h.lbl}`}>{h.data.label}</div>
          <div className={`rounded-[8px] ${h.bg} text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3`}>
            <div className="flex items-center gap-3">
              <img src="/assets/logo-brand-mark.svg" alt="" className="w-6 h-4 object-contain" />
              <span className="font-medium text-[12px]">{h.data.brand}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[13px] font-semibold">
              {h.data.nav.map((n, j) => (
                <span key={j}>{n}</span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white text-[#1351B4] text-[12px] font-semibold inline-flex items-center gap-1">
                <Plus className="w-3 h-3" /> {h.data.cta1}
              </span>
              <span className="px-3 py-1 rounded-full border border-white text-white text-[12px] font-semibold">
                {h.data.cta2}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Icon labels */}
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-[12px] border border-[#DFE1E2] bg-white p-4 flex items-center justify-between">
        <span className="text-[12px] font-bold text-[#565C65]">{iconLabels[0]}</span>
        <img src="/assets/icon-search.svg" alt="Ícone linear Light" className="w-6 h-6" />
      </div>
      <div className="rounded-[12px] border border-[#252F3E] bg-[#13171F] p-4 flex items-center justify-between">
        <span className="text-[12px] font-bold text-[#C5D4EB]">{iconLabels[1]}</span>
        <img src="/assets/icon-search.svg" alt="Ícone linear Dark" className="w-6 h-6 invert brightness-200" />
      </div>
    </div>
  </div>
);

/* ---------- 9. Cap 04 Mockup Figure with Lightbox ---------- */
export const ScreenMockupFigure: React.FC<{
  title: string;
  caption: string;
  src: string;
}> = ({ title, caption, src }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure className="rounded-[12px] border border-[#C5D4EB] bg-[#F8F8F8] overflow-hidden flex flex-col">
        <div className="px-4 py-3 bg-white border-b border-[#DFE1E2] flex items-center justify-between gap-2">
          <div className="font-rawline font-bold text-[14px] text-[#071D41]">{title}</div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Ampliar ${title}`}
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#155BCB] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Ampliar</span>
          </button>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative group overflow-hidden bg-[#FCFCFC] max-h-[340px] flex items-start justify-center cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
        >
          <img
            src={src}
            alt={title}
            className="w-full h-auto object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>
        <figcaption className="px-4 py-2.5 bg-white border-t border-[#DFE1E2] font-rawline text-[13px] text-[#565C65]">
          {caption}
        </figcaption>
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 bg-[#071D41]/80 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-[12px] max-w-[1100px] w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#DFE1E2] flex items-center justify-between gap-4">
              <div>
                <div className="font-rawline font-bold text-[16px] text-[#071D41]">{title}</div>
                <div className="font-rawline text-[13px] text-[#565C65]">{caption}</div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar ampliação"
                className="p-2 rounded-[6px] hover:bg-[#F0F0F0] text-[#071D41] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto p-4 bg-[#F8F8F8] flex justify-center">
              <img src={src} alt={title} className="max-w-full h-auto rounded border border-[#DFE1E2]" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
