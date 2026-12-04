import React from 'react';

const SELO_STYLES: Record<string, string> = {
  OBSERVADO: 'bg-[#D4E5FF] text-[#155BCB]',
  PROPOSTO: 'bg-[#EAF4DD] text-[#4C6424]',
  'A VALIDAR': 'bg-[#FFF5C2] text-[#947100]',
  ESSENCIAL: 'bg-[#155BCB] text-white',
  IMPORTANTE: 'bg-[#EDF5FF] text-[#071D41] border border-[#C5D4EB]',
  CONSULTA: 'bg-[#F0F0F0] text-[#3D4551]',
};

export function normalizeSelo(raw: string): string {
  return raw.replace(/^\[|\]$/g, '').trim().toUpperCase();
}

export const SeloBadge: React.FC<{ label: string }> = ({ label }) => {
  const key = normalizeSelo(label);
  const cls = SELO_STYLES[key] ?? 'bg-[#F0F0F0] text-[#3D4551]';
  return (
    <span
      className={`inline-flex items-center rounded-full px-[10px] py-[4px] font-rawline font-bold text-[12px] leading-[16px] tracking-[0.06em] uppercase whitespace-nowrap select-none ${cls}`}
    >
      {key}
    </span>
  );
};

export const SeloRow: React.FC<{ selos?: string[]; className?: string }> = ({ selos, className = '' }) => {
  if (!selos || selos.length === 0) return null;
  return (
    <div className={`flex flex-wrap items-center gap-[8px] ${className}`}>
      {selos.map((s, idx) => (
        <SeloBadge key={`${s}-${idx}`} label={s} />
      ))}
    </div>
  );
};
