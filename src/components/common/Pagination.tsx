import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

interface PaginationProps {
  totalItems?: number;
  itemsPerPage?: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  totalItems = 100,
  itemsPerPage = 10
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-6 py-8 text-xs font-rawline text-[#71767A] select-none">
      
      {/* Items per page selector */}
      <div className="flex items-center gap-2">
        <span>Exibir</span>
        <div className="relative">
          <select 
            defaultValue="10"
            className="appearance-none bg-white border border-gray-300 rounded px-2.5 py-1 pr-6 font-semibold text-[#071D41] focus:outline-none cursor-pointer"
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Range count */}
      <div className="font-medium text-[#71767A]">
        {startItem}-{endItem} de {totalItems} Itens
      </div>

      {/* Page selector */}
      <div className="flex items-center gap-2">
        <span>Página</span>
        <div className="relative">
          <select
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
            className="appearance-none bg-white border border-gray-300 rounded px-2.5 py-1 pr-6 font-semibold text-[#071D41] focus:outline-none cursor-pointer"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
              <option key={pg} value={pg}>{pg}</option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Nav Chevrons */}
      <div className="flex items-center gap-1">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          className="p-1 rounded text-[#1351B4] hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
        </button>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          className="p-1 rounded text-[#1351B4] hover:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
        >
          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

    </div>
  );
};
