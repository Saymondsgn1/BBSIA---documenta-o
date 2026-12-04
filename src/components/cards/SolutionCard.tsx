import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

export interface SolutionItem {
  id: string;
  category: string;
  status: string;
  statusColor?: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  rating: number;
  version: string;
}

interface SolutionCardProps {
  item: SolutionItem;
  onClick?: () => void;
}

export const SolutionCard: React.FC<SolutionCardProps> = ({ item, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-md p-5 border border-gray-200/90 shadow-bbsia-card hover:shadow-bbsia-elevated hover:border-[#1351B4]/40 transition-all flex flex-col justify-between cursor-pointer group"
    >
      <div>
        {/* Top Header: Category & Status */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#71767A]">
            {item.category}
          </span>
          <div className="bg-[#F0F0F0] text-[#71767A] text-[11px] font-semibold px-2.5 py-0.5 rounded flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8D9297]" />
            <span>{item.status}</span>
          </div>
        </div>

        {/* Title & Organization */}
        <h3 className="font-rawline font-bold text-[17px] leading-snug text-[#1351B4] group-hover:text-[#155BCB] transition-colors mb-1">
          {item.title}
        </h3>
        <p className="font-rawline text-xs text-[#71767A] mb-3">
          {item.organization}
        </p>

        {/* Description */}
        <p className="font-rawline text-xs text-[#1B1B1B]/90 line-clamp-2 leading-relaxed mb-4">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {item.tags.map((tag, idx) => (
            <span 
              key={idx}
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                idx === 0 
                  ? 'bg-[#EDF5FF] text-[#155BCB]' 
                  : 'border border-[#155BCB]/40 text-[#155BCB] bg-transparent'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer: Rating, Divider, Version & Arrow */}
      <div className="pt-3 border-t border-[#CCCCCC]/60 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs font-bold text-[#71767A]">
          {/* Star Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
            <span>{item.rating.toFixed(1)}</span>
          </div>

          <div className="w-px h-3.5 bg-[#CCCCCC]" />

          {/* Version */}
          <span>{item.version}</span>
        </div>

        {/* Arrow Button */}
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-[#1351B4] group-hover:translate-x-1 transition-transform">
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </div>
      </div>

    </div>
  );
};
