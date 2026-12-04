import React from 'react';

interface FooterProps {
  onNavigate?: (screenId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#071d41] text-white border-t-2 border-[#c6cace] select-none">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center">
        
        {/* Top: Gov.br Logo */}
        <div className="w-full pt-[24px] px-[40px] flex items-start">
          <div 
            className="cursor-pointer" 
            onClick={() => onNavigate?.('home-inicio')}
          >
            <div className="h-[37px] w-[102px]">
              <img 
                alt="Gov.br" 
                className="w-full h-full object-contain pointer-events-none" 
                src="/assets/govbr-logo.png" 
              />
            </div>
          </div>
        </div>

        {/* Middle: 4 Navigation Lists */}
        <div className="w-full pt-[48px] px-[128px]">
          <div className="flex flex-wrap gap-y-[24px] items-start justify-between w-full">
            
            {/* Col 1: PÁGINAS */}
            <div className="flex flex-col items-start w-[180px]">
              <div className="px-[8px] py-[12px] w-full">
                <p className="font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                  PÁGINAS
                </p>
              </div>
              <button 
                onClick={() => onNavigate?.('home-inicio')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate?.('solucoes-busca-v1')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Soluções
              </button>
              <button 
                onClick={() => onNavigate?.('recursos-lista')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Recursos reutilizáveis
              </button>
              <button 
                onClick={() => onNavigate?.('dados-catalogo')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Dados para IA
              </button>
              <button 
                onClick={() => onNavigate?.('modelos-v1')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Modelos abertos
              </button>
              <button 
                onClick={() => onNavigate?.('judiciario-v1')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Judiciário
              </button>
            </div>

            {/* Col 2: INFORMAÇÕES */}
            <div className="flex flex-col items-start w-[180px]">
              <div className="px-[8px] py-[12px] w-full">
                <p className="font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                  INFORMAÇÕES
                </p>
              </div>
              <button 
                onClick={() => onNavigate?.('desafios-publicos')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Desafios públicos
              </button>
              <button 
                onClick={() => onNavigate?.('problemas-publicos-v1')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Problemas públicos
              </button>
              <button 
                onClick={() => onNavigate?.('desafios-problemas-hub')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Como funciona
              </button>
              <button 
                onClick={() => onNavigate?.('aviso-privacidade')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Aviso de privacidade
              </button>
            </div>

            {/* Col 3: PARTICIPE */}
            <div className="flex flex-col items-start w-[180px]">
              <div className="px-[8px] py-[12px] w-full">
                <p className="font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                  PARTICIPE
                </p>
              </div>
              <button 
                onClick={() => onNavigate?.('desafios-publicos')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Desafios públicos
              </button>
              <button 
                onClick={() => onNavigate?.('problemas-publicos-v1')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Problemas públicos
              </button>
              <button 
                onClick={() => onNavigate?.('voluntario-formulario')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Seja voluntário
              </button>
              <button 
                onClick={() => onNavigate?.('recursos-lista')} 
                className="px-[8px] py-[12px] text-left text-[14px] text-[#c5d4eb] hover:text-white transition-colors h-[24px] flex items-center"
              >
                Sugerir recurso
              </button>
            </div>

            {/* Col 4: CONTATOS */}
            <div className="flex flex-col items-start w-[180px]">
              <div className="px-[8px] py-[20px] w-full">
                <p className="font-rawline font-semibold text-[11.67px] text-white uppercase tracking-wider">
                  CONTATOS
                </p>
              </div>
              <div className="px-[8px] py-[16px] w-full">
                <a 
                  href="mailto:ia@enap.gov.br" 
                  className="font-rawline text-[14px] text-[#c5d4eb] hover:underline underline cursor-pointer"
                >
                  ia@enap.gov.br
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Secondary Info: Acesso à Informação */}
        <div className="w-full px-[40px] py-[24px] flex justify-end">
          <div className="h-[48px] w-[114px]">
            <img 
              alt="Acesso à Informação" 
              className="w-full h-full object-contain pointer-events-none" 
              src="/assets/acesso-informacao.png" 
            />
          </div>
        </div>

        {/* Bottom License Row */}
        <div className="w-full relative border-t border-white/20 py-[14px] text-center">
          <p className="text-[11.67px] text-white font-rawline">
            Todo o conteúdo deste site está publicado sob a licença{' '}
            <a 
              href="https://creativecommons.org/licenses/by-nd/3.0/deed.pt_BR" 
              target="_blank" 
              rel="noreferrer"
              className="underline text-white hover:text-blue-200"
            >
              Creative Commons Atribuição-SemDerivações 3.0 Não Adaptada
            </a>
            .
          </p>
        </div>

      </div>
    </footer>
  );
};
