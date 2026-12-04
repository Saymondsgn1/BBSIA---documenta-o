import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  screenId?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (screenId: string) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, onNavigate }) => {
  return (
    <nav className="flex items-center gap-2 py-4 text-[13px] font-rawline text-[#71767A]" aria-label="Breadcrumb">
      {/* Home Icon */}
      <button 
        onClick={() => onNavigate?.('home-inicio')}
        className="text-[#1351B4] hover:text-[#071D41] transition-colors flex items-center"
        title="Início"
      >
        <Home className="w-4 h-4" />
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-[#8D9297]" />
            {isLast || !item.screenId ? (
              <span className={`truncate max-w-[320px] ${isLast ? 'text-[#71767A] font-medium' : 'text-[#1351B4]'}`}>
                {item.label}
              </span>
            ) : (
              <button
                onClick={() => onNavigate?.(item.screenId!)}
                className="text-[#1351B4] hover:underline transition-colors"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
