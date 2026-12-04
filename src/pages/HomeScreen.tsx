import React from 'react';

interface HomeScreenProps {
  onNavigate: (screenId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white flex flex-col items-center w-full select-none" data-node-id="8391:260721" data-name="Início">
      
      {/* grid: w-[1280px], pb-[80px], gap-[70px] */}
      <div className="flex flex-col gap-[70px] items-center pb-[80px] w-full max-w-[1280px]" data-node-id="8391:260723" data-name="grid">
        
        {/* 1. HERO + CARD NÚMEROS (Frame 1000001931 - exact 1280px x 813px) */}
        <div className="flex flex-col h-[813px] items-start relative w-[1280px] shrink-0 overflow-hidden" data-node-id="8391:260724">
          <div className="h-[813px] overflow-hidden relative w-[1280px] shrink-0" data-node-id="8391:260725">
            
            {/* Background mesh gradient */}
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <div 
                className="absolute inset-0" 
                style={{
                  background: `
                    radial-gradient(ellipse 65% 55% at 85% 35%, rgba(0, 168, 150, 0.5) 0%, rgba(21, 91, 203, 0) 70%),
                    radial-gradient(ellipse 50% 50% at 70% 20%, rgba(56, 182, 255, 0.4) 0%, rgba(19, 81, 180, 0) 65%),
                    linear-gradient(135deg, #071D41 0%, #0B419C 25%, #1351B4 55%, #155BCB 80%, #008480 100%)
                  `
                }} 
              />
              {/* Fade to white overlay (exact Figma gradient: transparent at 42.974% -> pure white at 75.285%) */}
              <div 
                className="absolute inset-0" 
                style={{
                  backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0) 42.974%, #FFFFFF 75.285%)'
                }} 
              />
            </div>

            {/* Mascote 4: exact Figma position (left: 811px, top: 128px, w: 444px, h: 336px) */}
            <div className="absolute flex h-[336px] items-center justify-center left-[811px] top-[128px] w-[444px] pointer-events-none z-10" data-node-id="8391:260751">
              <img 
                src="/assets/mascote-arara.png" 
                alt="Mascote BBSIA" 
                className="w-full h-full object-contain drop-shadow-xl" 
              />
            </div>

            {/* Hero Left Content: exact Figma position (left: 0, top: 97px, w: 1278px, h: 394px, px: 70px) */}
            <div className="absolute flex flex-col h-[394px] items-start justify-center left-0 px-[70px] top-[97px] w-[1278px] z-20" data-node-id="8391:260727">
              <div className="flex flex-col gap-[40px] items-start justify-center w-[776px]" data-node-id="8391:260728">
                
                {/* Text Group (h: 166px, gap: 12px) */}
                <div className="flex flex-col gap-[12px] items-start w-full" data-node-id="8391:260729">
                  <div className="flex flex-col items-start w-full" data-node-id="8391:260730">
                    <h1 className="font-rawline font-bold text-[64px] text-white tracking-[-1.28px] leading-[1.1] whitespace-nowrap" data-node-id="8391:260732">
                      IA para o bem público.
                    </h1>
                  </div>
                  <p className="font-rawline font-semibold text-[20px] text-[#f4f4f4] leading-normal w-full" data-node-id="8391:260733">
                    Um ecossistema nacional que permite aos órgãos públicos encontrar, compartilhar, reutilizar e desenvolver soluções de Inteligência Artificial para resolver desafios de interesse público conjuntamente.
                  </p>
                </div>

                {/* Search + Buttons + Chips (w: 776px, gap: 24px) */}
                <div className="flex flex-col gap-[24px] items-start w-full" data-node-id="8391:260734">
                  
                  {/* Search Row (h: 40px, gap: 24px) */}
                  <div className="flex gap-[24px] items-start w-full" data-node-id="8391:260735">
                    
                    {/* Bar-searchbar (w: 545px, h: 40px) */}
                    <div className="w-[545px] h-[40px] rounded-[9999px] flex items-center overflow-hidden drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] bg-white shrink-0" data-node-id="8391:260736">
                      <input 
                        type="text" 
                        placeholder="Base, API, software público ou tipo de dado..."
                        className="flex-1 h-full px-[28px] font-rawline italic text-[12px] text-[#071D41] placeholder:text-[rgba(141,146,151,0.75)] focus:outline-none"
                      />
                      <button 
                        onClick={() => onNavigate('busca-v1')}
                        className="bg-[#155bcb] hover:bg-[#1351b4] h-full px-[32px] py-[10px] rounded-r-[42px] flex items-center justify-center gap-[6px] shrink-0 cursor-pointer transition-colors"
                      >
                        <img src="/assets/icon-search.svg" alt="" className="w-[16px] h-[16px]" />
                        <span className="font-rawline font-bold text-[16px] text-white whitespace-nowrap leading-none">
                          Buscar
                        </span>
                      </button>
                    </div>

                    {/* Botão Explorar Soluções (w: 207px, h: 40px) */}
                    <button 
                      onClick={() => onNavigate('solucoes-busca-v1')}
                      className="w-[207px] h-[40px] border border-white border-solid rounded-[20px] pl-[22px] pr-[24px] pt-[10px] pb-[12px] flex items-center justify-center gap-[8px] drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                      data-node-id="8391:260737"
                    >
                      <img src="/assets/icon-microscope.svg" alt="" className="w-[16px] h-[16px]" />
                      <span className="font-rawline font-semibold text-[16px] text-white whitespace-nowrap">
                        Explorar Soluções
                      </span>
                    </button>

                  </div>

                  {/* Chips-cases (gap: 8px, h: 24px) */}
                  <div className="flex gap-[8px] items-center w-full" data-node-id="8391:260738">
                    <button 
                      onClick={() => onNavigate('solucoes-busca-v1')}
                      className="bg-white/10 hover:bg-white/20 h-[24px] px-[16px] rounded-[20px] flex items-center justify-center font-rawline font-bold text-[12px] text-white text-center whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Soluções
                    </button>
                    <button 
                      onClick={() => onNavigate('recursos-lista')}
                      className="bg-white/10 hover:bg-white/20 h-[24px] px-[16px] rounded-[20px] flex items-center justify-center font-rawline font-bold text-[12px] text-white text-center whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Recursos
                    </button>
                    <button 
                      onClick={() => onNavigate('dados-catalogo')}
                      className="bg-white/10 hover:bg-white/20 h-[24px] px-[16px] rounded-[20px] flex items-center justify-center font-rawline font-bold text-[12px] text-white text-center whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Dados
                    </button>
                    <button 
                      onClick={() => onNavigate('modelos-v1')}
                      className="bg-white/10 hover:bg-white/20 h-[24px] px-[16px] rounded-[20px] flex items-center justify-center font-rawline font-bold text-[12px] text-white text-center whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Modelos
                    </button>
                  </div>

                </div>

              </div>
            </div>

            {/* Card-números home: exact Figma position (left: 0, top: 547px, w: 1278px, h: 266px, px: 70px) */}
            <div className="absolute left-0 top-[547px] w-[1278px] px-[70px] flex flex-col items-center justify-center drop-shadow-[0px_4px_7.5px_rgba(0,0,0,0.06)] z-20" data-node-id="8391:260752">
              <div className="gap-x-[99px] gap-y-[40px] grid grid-cols-4 grid-rows-2 text-[#155bcb] w-full py-[8px]">
                
                {/* Row 1: Col 1 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">599</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Soluções</p>
                    <p>mapeadas</p>
                  </div>
                </div>

                {/* Row 1: Col 2 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">25</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Soluções</p>
                    <p>publicadas</p>
                  </div>
                </div>

                {/* Row 1: Col 3 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">23</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Recursos</p>
                    <p>reutilizáveis</p>
                  </div>
                </div>

                {/* Row 1: Col 4 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">8</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Modelos</p>
                    <p>abertos</p>
                  </div>
                </div>

                {/* Row 2: Col 1 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">25</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Fontes de</p>
                    <p>dados públicas</p>
                  </div>
                </div>

                {/* Row 2: Col 2 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">25</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Fontes de</p>
                    <p>dados públicas</p>
                  </div>
                </div>

                {/* Row 2: Col 3 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">25</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Fontes de</p>
                    <p>dados públicas</p>
                  </div>
                </div>

                {/* Row 2: Col 4 */}
                <div className="flex flex-col gap-[12px] items-center text-center">
                  <p className="font-rawline font-bold text-[48px] leading-[45px]">25</p>
                  <div className="font-rawline font-medium text-[20px] opacity-80 leading-[24px]">
                    <p className="mb-0">Fontes de</p>
                    <p>dados públicas</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* 2. SOLUÇÕES EM USO (exact 1280px x 324px, px: 70px) */}
        <div className="flex flex-col items-start px-[70px] w-[1280px] shrink-0" data-node-id="8391:260753" data-name="session - soluções em uso">
          <div className="flex items-center justify-between w-full h-[324px]" data-node-id="8391:260754">
            
            {/* Left Column (w: 310px, h: 287px) */}
            <div className="flex flex-col h-[287px] items-start justify-between w-[310px] shrink-0" data-node-id="8391:260755">
              <div className="flex flex-col gap-[24px] items-start justify-center w-full" data-node-id="8391:260756">
                <p className="font-rawline font-bold text-[32px] text-[#155bcb] leading-[30px] w-full" data-node-id="8391:260757">
                  Soluções em uso
                </p>
                <h2 className="font-rawline font-bold text-[36px] leading-[45px] text-[#071d41] w-full" data-node-id="8391:260758">
                  IAs que geram impacto no <span className="text-[#155bcb]">Brasil</span>
                </h2>
              </div>

              {/* Ver todas as soluções */}
              <div 
                onClick={() => onNavigate('solucoes-busca-v1')}
                className="flex gap-[16px] items-center cursor-pointer group" 
                data-node-id="8391:260759"
              >
                <span className="font-inter font-bold text-[16px] text-[#155bcb] tracking-[0.3px] leading-[24px]">
                  Ver todas as soluções
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#155bcb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>

            {/* 3 Solution Cards (w: 250px, h: 324px each) */}
            {[1, 2, 3].map((idx) => (
              <div 
                key={idx}
                onClick={() => onNavigate('solucoes-aberto')}
                className="bg-white border border-[rgba(198,202,206,0.4)] drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] flex flex-col justify-between p-[16px] rounded-[4px] shrink-0 w-[250px] h-[324px] cursor-pointer hover:border-[#155bcb]/50 transition-all group"
                data-node-id={`card-${idx}`}
              >
                {/* Main Top */}
                <div className="flex flex-col gap-[12px] w-full">
                  
                  {/* Header: Área + Chip-status */}
                  <div className="flex items-center justify-between w-full">
                    <span className="font-rawline font-bold text-[12px] text-[rgba(141,146,151,0.75)] leading-[14px]">
                      Educação
                    </span>
                    <div className="bg-[#f0f0f0] rounded-[4px] px-[12px] pb-[4px] pt-[2px] flex items-center gap-[4px]">
                      <span className="w-[6px] h-[6px] rounded-full bg-[rgba(141,146,151,0.75)]" />
                      <span className="font-rawline font-semibold text-[12px] text-[rgba(141,146,151,0.75)] leading-none">
                        Piloto
                      </span>
                    </div>
                  </div>

                  {/* Título & Órgão */}
                  <div className="flex flex-col gap-[4px] w-full">
                    <h3 className="font-rawline font-bold text-[18px] text-[#155bcb] leading-snug group-hover:text-[#1351b4] transition-colors">
                      Assistente Inteligente de Atendimento ao Cidadão
                    </h3>
                    <p className="font-rawline font-medium text-[12px] text-[rgba(141,146,151,0.75)] leading-normal">
                      Ministério da Justiça
                    </p>
                  </div>

                </div>

                {/* Descrição & Tags */}
                <div className="flex flex-col gap-[8px] w-full">
                  <p className="font-rawline font-medium text-[12px] text-[#071d41] leading-normal line-clamp-2">
                    Lorem ipsum dolor sit amet consectetur. Vitae duis quisque purus arcu malesuada amet scelerisque sociis.
                  </p>
                  <div className="flex flex-wrap gap-[4px] h-[46px] w-full">
                    <span className="bg-[#edf5ff] text-[#155bcb] font-rawline font-semibold text-[12px] px-[12px] pt-[2px] pb-[4px] rounded-full whitespace-nowrap">
                      Imagem computacional
                    </span>
                    <span className="bg-[#edf5ff] text-[#155bcb] font-rawline font-semibold text-[12px] px-[12px] pt-[2px] pb-[4px] rounded-full whitespace-nowrap">
                      Pytorch
                    </span>
                    <span className="bg-[#edf5ff] text-[#155bcb] font-rawline font-semibold text-[12px] px-[12px] pt-[2px] pb-[4px] rounded-full whitespace-nowrap">
                      Docker
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-[4px] w-full border-t border-gray-100">
                  <div className="flex gap-[16px] items-center">
                    <div className="flex items-center gap-[4px]">
                      <span className="text-[#ffcd07] text-[12px]">★</span>
                      <span className="font-rawline font-bold text-[16px] text-[rgba(141,146,151,0.75)]">
                        4.6
                      </span>
                    </div>
                    <div className="w-px h-[17px] bg-[#c6cace]" />
                    <span className="font-rawline font-bold text-[16px] text-[rgba(141,146,151,0.75)]">
                      v1.3
                    </span>
                  </div>
                  <div className="text-[#155bcb] group-hover:translate-x-1 transition-transform">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

        {/* 3. SOBRE O PROJETO BANNER (exact 1129px x 443px) */}
        <div className="bg-[#edf5ff] border border-transparent rounded-[20px] shadow-[0px_1px_6px_0px_rgba(51,51,51,0.16)] flex h-[443px] items-center overflow-hidden py-[40px] w-[1129px] shrink-0" data-node-id="8391:260767">
          <div className="flex flex-1 h-[402px] items-center justify-between px-[70px] w-full">
            
            {/* Left text column */}
            <div className="flex flex-col gap-[32px] items-start w-[540px] shrink-0">
              <div className="flex flex-col gap-[24px] items-start w-full">
                <p className="font-rawline font-bold text-[32px] text-[#155bcb] leading-normal">
                  Sobre o projeto
                </p>
                <h2 className="font-rawline font-bold text-[36px] text-[#071d41] leading-[45px] w-[540px]">
                  Banco nacional reúne soluções de inteligência artificial para o setor público
                </h2>
              </div>

              <div className="flex flex-col gap-[32px] items-start w-full">
                <p className="font-rawline font-normal text-[20px] text-[#071d41] leading-[24px] w-full">
                  Plataforma recebe projetos e ideias de órgãos públicos e instituições para ampliar o compartilhamento e a cooperação na utilização de tecnologias na gestão governamental.
                </p>

                {/* Botão Ver notícia */}
                <button 
                  onClick={() => onNavigate('desafios-problemas-hub')}
                  className="bg-[#155bcb] hover:bg-[#1351b4] text-white font-rawline font-semibold text-[16.8px] h-[39px] pl-[22px] pr-[24px] pt-[10px] pb-[9px] rounded-[20px] flex items-center justify-center gap-[8px] cursor-pointer transition-all shrink-0"
                >
                  <span>Ver notícia</span>
                  <img src="/assets/icon-arrow.svg" alt="" className="w-[16px] h-[16px]" />
                </button>
              </div>
            </div>

            {/* Right photo illustration */}
            <div className="h-[449px] w-[524px] relative shrink-0 overflow-hidden">
              <img 
                src="/assets/sobre-projeto-photo.png" 
                alt="Sobre o projeto" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
              <div 
                className="absolute inset-0 pointer-events-none" 
                style={{
                  backgroundImage: 'linear-gradient(89.04deg, rgb(237, 245, 255) 0.7%, rgba(237, 245, 255, 0.91) 9.6%, rgba(237, 245, 255, 0) 42.6%)'
                }}
              />
            </div>

          </div>
        </div>

        {/* 4. VALORES DA INICIATIVA (exact 1280px x 440px, px: 64px) */}
        <div className="flex flex-col gap-[32px] items-start justify-center px-[64px] w-[1280px] shrink-0" data-node-id="8391:260768">
          <div className="flex flex-col font-rawline font-bold gap-[24px] items-start justify-center shrink-0">
            <p className="text-[32px] text-[#155bcb] leading-normal">
              O que orienta o banco
            </p>
            <h2 className="text-[36px] text-[#071d41] leading-normal">
              Os valores da iniciativa
            </h2>
          </div>

          {/* 3 Cards (gap: 35px) */}
          <div className="flex gap-[35px] items-start w-full">
            
            {/* Card 1 */}
            <div className="bg-white border border-transparent drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] flex flex-col gap-[24px] h-[290px] items-start p-[24px] rounded-[4px] w-[356px] shrink-0">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <p className="font-rawline font-bold text-[20px] text-[#155bcb] leading-normal">
                  Comece pelo problema
                </p>
                <p className="font-rawline font-medium text-[16px] text-[rgba(141,146,151,0.75)] leading-normal">
                  Para construír a solução
                </p>
              </div>
              <p className="font-rawline font-medium text-[16px] text-[#071d41] leading-normal w-full">
                Descreva o desafio que você enfrenta ou a oportunidade que identificou. As contribuições são organizadas pelo problema que procuram resolver, não pela tecnologia utilizada.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-transparent drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] flex flex-col gap-[24px] h-[290px] items-start p-[24px] rounded-[4px] w-[356px] shrink-0">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <p className="font-rawline font-bold text-[20px] text-[#155bcb] leading-normal">
                  O que a solução resolve fica público
                </p>
                <p className="font-rawline font-medium text-[16px] text-[rgba(141,146,151,0.75)] leading-normal">
                  Zelamos pela transparência
                </p>
              </div>
              <p className="font-rawline font-medium text-[16px] text-[#071d41] leading-normal w-full">
                Cada solução publicada abre com o problema que ela endereça — é a primeira linha do catálogo, antes de qualquer detalhe técnico. Assim outro órgão encontra pelo problema que tem em mãos, não pelo nome do sistema.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-transparent drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] flex flex-col gap-[24px] h-[290px] items-start p-[24px] rounded-[4px] w-[356px] shrink-0">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <p className="font-rawline font-bold text-[20px] text-[#155bcb] leading-normal">
                  O que a solução resolve fica público
                </p>
                <p className="font-rawline font-medium text-[16px] text-[rgba(141,146,151,0.75)] leading-normal">
                  Para o bem do público
                </p>
              </div>
              <p className="font-rawline font-medium text-[16px] text-[#071d41] leading-normal w-full">
                Cada iniciativa informa seu nível de reutilização e dependência tecnológica. O objetivo é facilitar a adoção responsável e a transparência sobre infraestrutura e serviços utilizados.
              </p>
            </div>

          </div>
        </div>

        {/* 5. SUBMETER SOLUÇÃO (Sections-impacto - exact 1280px x 836px, px: 70px) */}
        <div className="flex flex-col items-center px-[70px] w-[1280px] shrink-0" data-node-id="8391:260769" data-name="Sections-impacto">
          <div className="flex flex-col gap-[32px] items-start w-[1140px] shrink-0" data-node-id="8391:260770">
            
            {/* Heading 2 */}
            <div className="flex flex-col gap-[16px] items-start w-full" data-node-id="8391:260772">
              <div className="flex flex-col font-rawline font-bold gap-[36px] items-start w-full" data-node-id="8391:260774">
                <p className="text-[32px] text-[#155bcb] leading-normal" data-node-id="8391:260775">
                  Submeter solução
                </p>
                <h2 className="text-[36px] text-[#071d41] leading-[45px] w-[730px]" data-node-id="8391:260776">
                  Veja como é fácil submeter a sua solução
                </h2>
              </div>
              <p className="font-rawline font-normal text-[20px] text-[#071d41] leading-[28px] w-full" data-node-id="8391:260777">
                Compartilhe sua solução de IA para promover a reutilização de tecnologia, fomentar a colaboração entre instituições e agregar valor público aos dados e algoritmos desenvolvidos.
              </p>
            </div>

            {/* Stepper + Cards + CTA */}
            <div className="flex flex-col gap-[32px] items-center w-full" data-node-id="8391:260778">
              
              {/* Session-progress: w: 1131px, h: 67px, py: 12px */}
              <div className="flex gap-[16px] items-center py-[12px] shrink-0" data-node-id="8391:260779">
                
                {/* Step 1 */}
                <div className="bg-white border-[3px] border-[#1351b4] flex items-center justify-center p-[10px] rounded-[125px] size-[43px] shrink-0">
                  <span className="font-rawline font-semibold text-[16px] text-[#1351b4] text-center">1</span>
                </div>
                <div className="h-px w-[197px] shrink-0">
                  <img src="/assets/linha-progress.svg" alt="" className="block w-full h-full" />
                </div>

                {/* Step 2 */}
                <div className="bg-white border-[3px] border-[#1351b4] flex items-center justify-center p-[10px] rounded-[125px] size-[43px] shrink-0">
                  <span className="font-rawline font-semibold text-[16px] text-[#1351b4] text-center">2</span>
                </div>
                <div className="h-px w-[197px] shrink-0">
                  <img src="/assets/linha-progress.svg" alt="" className="block w-full h-full" />
                </div>

                {/* Step 3 */}
                <div className="bg-white border-[3px] border-[#1351b4] flex items-center justify-center p-[10px] rounded-[125px] size-[43px] shrink-0">
                  <span className="font-rawline font-semibold text-[16px] text-[#1351b4] text-center">3</span>
                </div>
                <div className="h-px w-[197px] shrink-0">
                  <img src="/assets/linha-progress.svg" alt="" className="block w-full h-full" />
                </div>

                {/* Step 4 */}
                <div className="bg-white border-[3px] border-[#1351b4] flex items-center justify-center p-[10px] rounded-[125px] size-[43px] shrink-0">
                  <span className="font-rawline font-semibold text-[16px] text-[#1351b4] text-center">4</span>
                </div>
                <div className="h-px w-[197px] shrink-0">
                  <img src="/assets/linha-progress.svg" alt="" className="block w-full h-full" />
                </div>

                {/* Step 5 */}
                <div className="bg-white border-[3px] border-[#1351b4] flex items-center justify-center p-[10px] rounded-[125px] size-[43px] shrink-0">
                  <span className="font-rawline font-semibold text-[16px] text-[#1351b4] text-center">5</span>
                </div>

              </div>

              {/* Card - step-by-step - ilustrations (w: 1140px, flex items-start justify-between) */}
              <div className="flex items-start justify-between w-[1140px] shrink-0" data-node-id="7152:87196">
                
                {/* Card 1: Identificação (w: 162px, p: 12px) */}
                <div 
                  onClick={() => onNavigate('submeter-etapa-1')}
                  className="bg-white flex flex-col gap-[6px] items-center p-[12px] w-[162px] shrink-0 cursor-pointer group"
                >
                  <div className="bg-[#edf5ff] rounded-[500px] size-[139px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img src="/assets/icon-user-search.svg" alt="Identificação" className="size-[48px]" />
                  </div>
                  <div className="flex flex-col gap-[6px] items-center text-center w-full leading-[21.06px]">
                    <p className="font-rawline font-bold text-[18px] text-[#071d41] w-full">
                      Identificação
                    </p>
                    <p className="font-rawline font-normal text-[14px] text-[rgba(141,146,151,0.75)] w-full">
                      Nesta etapa, você informa quem está enviando a solução e a instituição que representa. Esses dados identificam o responsável e permitem entrar em contato.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center pt-[57px] shrink-0">
                  <img src="/assets/icon-right-line.svg" alt="" className="size-[24px]" />
                </div>

                {/* Card 2: A solução (w: 162px, p: 12px) */}
                <div 
                  onClick={() => onNavigate('submeter-etapa-2')}
                  className="bg-white flex flex-col gap-[6px] items-center p-[12px] w-[162px] shrink-0 cursor-pointer group"
                >
                  <div className="bg-[#edf5ff] rounded-[500px] size-[139px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img src="/assets/icon-bulb.svg" alt="A solução" className="size-[48px]" />
                  </div>
                  <div className="flex flex-col gap-[6px] items-center text-center w-full leading-[21.06px]">
                    <p className="font-rawline font-bold text-[18px] text-[#071d41] w-full">
                      A solução
                    </p>
                    <p className="font-rawline font-normal text-[14px] text-[rgba(141,146,151,0.75)] w-full">
                      Aqui, você apresenta sua solução para que outras pessoas entendam o que ela faz e qual problema resolve.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center pt-[57px] shrink-0">
                  <img src="/assets/icon-right-line.svg" alt="" className="size-[24px]" />
                </div>

                {/* Card 3: Uso e soberania (w: 162px, px: 12px) */}
                <div 
                  onClick={() => onNavigate('submeter-etapa-3')}
                  className="bg-white flex flex-col gap-[6px] items-center px-[12px] w-[162px] shrink-0 cursor-pointer group"
                >
                  <div className="bg-[#edf5ff] rounded-[500px] size-[139px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img src="/assets/icon-gov.svg" alt="Uso e soberania" className="size-[48px]" />
                  </div>
                  <div className="flex flex-col gap-[6px] items-center text-center w-full leading-[21.06px]">
                    <p className="font-rawline font-bold text-[18px] text-[#071d41] w-full">
                      Uso e Soberania
                    </p>
                    <p className="font-rawline font-normal text-[14px] text-[rgba(141,146,151,0.75)] w-full">
                      Aqui, você informa o estágio atual da solução, se alguém além da equipe já a usou e se outro órgão pode reutilizá-la. Isso ajuda a entender se ela está pronta para uso e quais são suas dependências.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center pt-[57px] shrink-0">
                  <img src="/assets/icon-right-line.svg" alt="" className="size-[24px]" />
                </div>

                {/* Card 4: Compartilhamento (w: 162px, px: 12px) */}
                <div 
                  onClick={() => onNavigate('submeter-etapa-4')}
                  className="bg-white flex flex-col gap-[6px] items-center px-[12px] w-[162px] shrink-0 cursor-pointer group"
                >
                  <div className="bg-[#edf5ff] rounded-[500px] size-[139px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img src="/assets/icon-share.svg" alt="Compartilhamento" className="size-[48px]" />
                  </div>
                  <div className="flex flex-col gap-[6px] items-center text-center w-full leading-[21.06px]">
                    <p className="font-rawline font-bold text-[18px] text-[#071d41] w-full">
                      Compartilhamento
                    </p>
                    <p className="font-rawline font-normal text-[14px] text-[rgba(141,146,151,0.75)] w-full">
                      Nesta etapa, você indica onde conhecer a solução e se a instituição aceita compartilhar código, documentação e conhecimento para que outros possam adaptá-la e ampliá-la como código aberto.
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center pt-[57px] shrink-0">
                  <img src="/assets/icon-right-line.svg" alt="" className="size-[24px]" />
                </div>

                {/* Card 5: Revisão (w: 162px, px: 12px) */}
                <div 
                  onClick={() => onNavigate('submeter-revisao')}
                  className="bg-white flex flex-col gap-[6px] items-center px-[12px] w-[162px] shrink-0 cursor-pointer group"
                >
                  <div className="bg-[#edf5ff] rounded-[500px] size-[139px] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img src="/assets/icon-check.svg" alt="Revisão" className="size-[48px]" />
                  </div>
                  <div className="flex flex-col gap-[6px] items-center text-center w-full leading-[21.06px]">
                    <p className="font-rawline font-bold text-[18px] text-[#071d41] w-full">
                      Revisão
                    </p>
                    <div className="font-rawline font-normal text-[14px] text-[rgba(141,146,151,0.75)] w-full">
                      <p className="mb-0">Antes de enviar, você confere os dados de todas as etapas para evitar informações incorretas.</p>
                      <p>Se necessário, basta editar na seção correspondente para voltar àquela etapa.</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom CTA Button (w: 1140px, flex justify-end) */}
              <div className="flex justify-end w-[1140px]" data-node-id="8391:260781">
                <button 
                  onClick={() => onNavigate('submeter-etapa-1')}
                  className="bg-[#155bcb] hover:bg-[#1351b4] text-white font-rawline font-semibold text-[16px] h-[38px] w-[209px] rounded-[20px] px-[24px] pt-[10px] pb-[12px] flex items-center justify-center gap-[8px] drop-shadow-[0px_1px_3px_rgba(51,51,51,0.16)] cursor-pointer transition-all shrink-0"
                  data-node-id="8391:260782"
                >
                  <img src="/assets/icon-add.svg" alt="" className="w-[16px] h-[16px]" />
                  <span className="whitespace-nowrap">Submeter solução</span>
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* 6. PARTICIPANTES (exact 1280px x 322px, px: 70px) */}
        <div className="flex flex-col gap-[16px] items-center px-[70px] w-[1280px] shrink-0" data-node-id="8391:260783" data-name="Card-participantes">
          <div className="w-[1140px] h-[44px] flex items-center" data-node-id="8391:260784">
            <h2 className="font-rawline font-bold text-[32px] text-[#155bcb]">
              Participantes
            </h2>
          </div>

          <div className="flex flex-col gap-[32px] w-[1140px] h-[262px] justify-center" data-node-id="8391:260786">
            
            {/* Row 1: Ministério da Justiça, ANATEL, CIIA (h: 111px) */}
            <div className="flex items-center justify-between h-[111px] w-full" data-node-id="8391:260788">
              
              {/* Ministério da Justiça (w: 265px, h: 63px) */}
              <div className="flex items-center gap-[10px] w-[265px] h-[63px]">
                <div className="w-[190px] h-[63px] flex items-center justify-center">
                  <img src="/assets/logo-justica.png" alt="Ministério da Justiça" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="w-[72px] h-[51px] flex items-center justify-center">
                  <img src="/assets/logo-bandeira.png" alt="Bandeira do Brasil" className="max-h-full max-w-full object-contain" />
                </div>
              </div>

              {/* ANATEL (w: 254px, h: 74px) */}
              <div className="w-[254px] h-[74px] flex items-center justify-center">
                <img src="/assets/logo-anatel.png" alt="ANATEL" className="max-h-full max-w-full object-contain" />
              </div>

              {/* CIIA (w: 167px, h: 60px) */}
              <div className="w-[167px] h-[60px] flex items-center justify-center">
                <img src="/assets/logo-ciia.png" alt="CIIA" className="max-h-full max-w-full object-contain" />
              </div>

            </div>

            {/* Row 2: CNJ, IBICT, ENAP, UnB (h: 119px) */}
            <div className="flex items-center justify-between h-[119px] w-full" data-node-id="8391:260799">
              
              {/* CNJ (w: 212px, h: 64px) */}
              <div className="w-[212px] h-[64px] flex items-center justify-center">
                <img src="/assets/logo-cnj.png" alt="CNJ" className="max-h-full max-w-full object-contain" />
              </div>

              {/* IBICT (w: 174px, h: 73px) */}
              <div className="w-[174px] h-[73px] flex items-center justify-center">
                <img src="/assets/logo-ibict.svg" alt="IBICT" className="max-h-full max-w-full object-contain" />
              </div>

              {/* ENAP (w: 193px, h: 30px) */}
              <div className="w-[193px] h-[30px] flex items-center justify-center">
                <img src="/assets/logo-enap.svg" alt="ENAP" className="max-h-full max-w-full object-contain" />
              </div>

              {/* UnB (w: 205px, h: 52px) */}
              <div className="w-[205px] h-[52px] flex items-center justify-center">
                <img src="/assets/logo-unb.png" alt="UnB" className="max-h-full max-w-full object-contain" />
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
