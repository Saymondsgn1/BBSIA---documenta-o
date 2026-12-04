import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { SolutionItem } from './SolutionCard.tsx';

interface SolutionListItemProps {
  item: SolutionItem;
  onClick?: () => void;
}

export const SolutionListItem: React.FC<SolutionListItemProps> = ({ item, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="w-full py-4 border-b border-[#C6CACE]/70 hover:bg-blue-50/40 px-2 rounded-md transition-colors cursor-pointer group flex flex-col gap-2"
    >
      {/* Top Row: Title + Tags + Rating + Version + Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        
        {/* Title */}
        <h3 className="font-rawline font-bold text-base text-[#155BCB] group-hover:text-[#1351B4] transition-colors truncate">
          {item.title}
        </h3>

        {/* Right Info: Tags, Rating, Version, Status */}
        <div className="flex items-center gap-3 shrink-0 flex-wrap">
          {/* Tags */}
          <div className="flex items-center gap-1.5">
            {item.tags.slice(0, 3).map((tag, idx) => (
              <span 
                key={idx}
                className="bg-[#EDF5FF] text-[#155BCB] font-semibold text-xs px-2.5 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-xs font-bold text-[#71767A]">
            <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
            <span>{item.rating.toFixed(1)}</span>
          </div>

          {/* Version */}
          <span className="text-xs font-bold text-[#71767A]">
            {item.version}
          </span>

          {/* Status pill */}
          <div className="bg-[#F0F0F0] text-[#71767A] text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8D9297]" />
            <span>{item.status}</span>
          </div>
        </div>

      </div>

      {/* Bottom Row: Description + Arrow */}
      <div className="flex items-center justify-between gap-4">
        <p className="font-rawline text-sm text-[#71767A] line-clamp-1 flex-1">
          {item.description}
        </p>

        <div className="text-[#155BCB] group-hover:translate-x-1 transition-transform shrink-0">
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </div>
      </div>

    </div>
  );
};
