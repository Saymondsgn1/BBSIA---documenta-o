import React from 'react';

interface HeaderProps {
  currentScreenId?: string;
  onNavigate?: (screenId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentScreenId, onNavigate }) => {
  return (
    <header className="w-full bg-[#1351b4] text-white select-none">
      <div className="max-w-[1280px] mx-auto px-[40px] py-[17px] flex items-center justify-between h-[74px]">
        
        {/* Left: Brand Logo & Title */}
        <div 
          className="flex items-center gap-[16px] cursor-pointer group"
          onClick={() => onNavigate?.('home-inicio')}
        >
          <div className="h-[18px] w-[29.25px] relative shrink-0">
            <img 
              alt="Logo BBSIA" 
              className="block w-full h-full object-contain" 
              src="/assets/logo-brand-mark.svg" 
            />
          </div>
          <span className="font-rawline font-medium text-[12px] leading-normal text-white whitespace-nowrap">
            Banco Brasileiro de Soluções em IA
          </span>
        </div>

        {/* Center: Main Nav Links */}
        <nav className="hidden md:flex items-center gap-[24px]">
          <button 
            onClick={() => onNavigate?.('home-inicio')}
            className={`font-rawline font-semibold text-[16px] transition-colors py-1 hover:text-[#FFCD07] ${
              currentScreenId === 'home-inicio' ? 'text-white border-b-2 border-[#FFCD07]' : 'text-[#fcfcfc]'
            }`}
          >
            Início
          </button>
          <button 
            onClick={() => onNavigate?.('solucoes-busca-v1')}
            className={`font-rawline font-semibold text-[16px] transition-colors py-1 hover:text-[#FFCD07] ${
              currentScreenId?.startsWith('solucoes') ? 'text-white border-b-2 border-[#FFCD07]' : 'text-[#fcfcfc]'
            }`}
          >
            Soluções
          </button>
          <button 
            onClick={() => onNavigate?.('recursos-lista')}
            className={`font-rawline font-semibold text-[16px] transition-colors py-1 hover:text-[#FFCD07] ${
              currentScreenId?.startsWith('recursos') ? 'text-white border-b-2 border-[#FFCD07]' : 'text-[#fcfcfc]'
            }`}
          >
            Recursos
          </button>
          <button 
            onClick={() => onNavigate?.('dados-catalogo')}
            className={`font-rawline font-semibold text-[16px] transition-colors py-1 hover:text-[#FFCD07] ${
              currentScreenId?.startsWith('dados') ? 'text-white border-b-2 border-[#FFCD07]' : 'text-[#fcfcfc]'
            }`}
          >
            Dados
          </button>
          <button 
            onClick={() => onNavigate?.('modelos-v1')}
            className={`font-rawline font-semibold text-[16px] transition-colors py-1 hover:text-[#FFCD07] ${
              currentScreenId?.startsWith('modelos') ? 'text-white border-b-2 border-[#FFCD07]' : 'text-[#fcfcfc]'
            }`}
          >
            Modelos
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-[12px]">
          {/* Contrast Mode / Adjust Button */}
          <button 
            title="Alternar Contraste"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2V4a8 8 0 1 0 0 16z" />
            </svg>
          </button>

          {/* Submeter solução CTA */}
          <button 
            onClick={() => onNavigate?.('submeter-etapa-1')}
            className="bg-white text-[#1351b4] hover:bg-blue-50 font-rawline font-semibold text-[16px] h-[39px] pl-[22px] pr-[24px] rounded-[20px] flex items-center justify-center gap-[8px] shadow-sm transition-all active:scale-[0.98]"
          >
            <img src="/assets/icon-add.svg" alt="" className="w-[16px] h-[16px]" />
            <span>Submeter solução</span>
          </button>

          {/* Seja voluntário CTA */}
          <button 
            onClick={() => onNavigate?.('voluntario-formulario')}
            className="hidden sm:inline-flex border border-white text-white hover:bg-white/10 font-rawline font-semibold text-[16px] h-[39px] pl-[22px] pr-[24px] rounded-[20px] items-center justify-center transition-all active:scale-[0.98]"
          >
            Seja voluntário (a)
          </button>
        </div>

      </div>
    </header>
  );
};
