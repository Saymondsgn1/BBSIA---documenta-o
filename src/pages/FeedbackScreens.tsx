import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { ArrowLeft, RefreshCw, AlertTriangle, CheckCircle2, Home } from 'lucide-react';

interface FeedbackScreenProps {
  type: 'sucesso' | 'erro' | 'carregando';
  onNavigate: (screenId: string) => void;
}

export const FeedbackScreen: React.FC<FeedbackScreenProps> = ({ type, onNavigate }) => {
  
  // 1. TELA DE SUCESSO (Node #8319:159521)
  if (type === 'sucesso') {
    return (
      <div className="w-full bg-[#FCFCFC] min-h-[75vh] flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-[1280px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 sm:p-14 border border-gray-200/90 shadow-bbsia-card">
          
          {/* Left Text & Actions (Col 7) */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <h1 className="font-rawline font-bold text-4xl sm:text-5xl text-[#1351B4] tracking-tight leading-tight">
              Obrigada por contribuir!
            </h1>
            
            <p className="font-rawline text-base sm:text-lg text-[#071D41]/90 leading-relaxed max-w-xl">
              Recebemos suas respostas com sucesso e elas logo serão processadas, agradecemos sua disponibilidade!
            </p>

            <div className="pt-2">
              <span className="font-rawline text-sm font-semibold text-[#71767A] block mb-4">
                Enquanto isso você pode:
              </span>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('home-inicio')}
                  className="border border-[#1351B4] text-[#1351B4] hover:bg-blue-50 font-rawline font-bold text-sm px-7 py-3 rounded-full transition-colors"
                >
                  Ler notícias
                </button>
                <button
                  onClick={() => onNavigate('solucoes-busca-v1')}
                  className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-rawline font-bold text-sm px-7 py-3 rounded-full shadow-sm transition-all"
                >
                  Continuar navegando pelas soluções
                </button>
              </div>
            </div>
          </div>

          {/* Right Mascot Arara Azul Thumbs Up (Col 5) */}
          <div className="md:col-span-5 flex items-center justify-center relative">
            <div className="relative w-72 h-80 flex items-center justify-center">
              {/* Mascot SVG rendering thumbs up with happy expression */}
              <svg className="w-full h-full drop-shadow-2xl" viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Glowing light orb */}
                <circle cx="130" cy="140" r="90" fill="#2670E8" fillOpacity="0.15" filter="blur(25px)" />
                
                {/* Body & Wings */}
                <ellipse cx="130" cy="160" rx="48" ry="65" fill="#1351B4" />
                <path d="M100 150C100 120 160 120 160 150C160 190 100 190 100 150Z" fill="#2670E8" />

                {/* Left Arm & Thumbs Up */}
                <path d="M85 140C65 125 50 110 55 100C60 90 75 105 90 125L85 140Z" fill="#155BCB" />
                <circle cx="52" cy="100" r="9" fill="#1351B4" />
                <rect x="50" y="88" width="6" height="15" rx="3" fill="#155BCB" />
                <circle cx="53" cy="88" r="3.5" fill="#FFCD07" />

                {/* Right Arm & Thumbs Up */}
                <path d="M175 140C195 125 210 110 205 100C200 90 185 105 170 125L175 140Z" fill="#155BCB" />
                <circle cx="208" cy="100" r="9" fill="#1351B4" />
                <rect x="204" y="88" width="6" height="15" rx="3" fill="#155BCB" />
                <circle cx="207" cy="88" r="3.5" fill="#FFCD07" />

                {/* Head */}
                <circle cx="130" cy="85" r="42" fill="#1351B4" />

                {/* Eyes White Patch */}
                <ellipse cx="115" cy="80" rx="14" ry="16" fill="#FCFCFC" />
                <ellipse cx="145" cy="80" rx="14" ry="16" fill="#FCFCFC" />
                
                {/* Eyes Pupils */}
                <circle cx="118" cy="78" r="7" fill="#071D41" />
                <circle cx="116" cy="76" r="2.5" fill="white" />
                <circle cx="142" cy="78" r="7" fill="#071D41" />
                <circle cx="140" cy="76" r="2.5" fill="white" />

                {/* Smiling open beak */}
                <path d="M120 88C120 80 140 80 140 88C140 108 130 125 130 125C130 125 120 108 120 88Z" fill="#071D41" />
                <path d="M123 100C123 94 137 94 137 100C137 114 130 122 130 122C130 122 123 114 123 100Z" fill="#FFCD07" />
                <ellipse cx="130" cy="104" rx="4" ry="3" fill="#D97706" />

                {/* Feet */}
                <ellipse cx="115" cy="225" rx="10" ry="4" fill="#4B5563" />
                <ellipse cx="145" cy="225" rx="10" ry="4" fill="#4B5563" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // 2. TELA DE ERRO (Node #8354:166295)
  if (type === 'erro') {
    return (
      <div className="w-full bg-[#FCFCFC] min-h-[75vh] flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-2xl w-full mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-bbsia-card text-center flex flex-col items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shadow-inner">
            <AlertTriangle className="w-10 h-10 stroke-[2]" />
          </div>

          <div>
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
              ERRO DE REQUISIÇÃO • CÓDIGO 404 / 500
            </span>
            <h1 className="font-rawline font-bold text-3xl sm:text-4xl text-[#071D41]">
              Ops! Algo deu errado ao carregar o conteúdo
            </h1>
            <p className="font-rawline text-sm text-gray-600 mt-3 max-w-md mx-auto leading-relaxed">
              O recurso solicitado não pôde ser localizado ou os servidores de dados temporários estão em manutenção.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('home-inicio')}
              className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-sm px-7 py-3 rounded-full flex items-center gap-2 shadow-sm transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Voltar para o Início</span>
            </button>
            <button
              onClick={() => onNavigate('recursos-lista')}
              className="border border-gray-300 hover:bg-gray-50 text-[#071D41] font-bold text-sm px-6 py-3 rounded-full transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Tentar Novamente</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. TELA DE CARREGAMENTO (Node #8391:261289)
  return (
    <div className="w-full bg-[#FCFCFC] min-h-[75vh] flex items-center justify-center p-6">
      <div className="max-w-xl w-full mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-bbsia-card text-center flex flex-col items-center gap-6">
        
        {/* Animated Double Ring Spinner */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
          <div className="absolute inset-0 rounded-full border-4 border-[#1351B4] border-t-transparent animate-spin" />
        </div>

        <div>
          <h2 className="font-rawline font-bold text-2xl text-[#071D41]">
            Carregando soluções e dados públicos...
          </h2>
          <p className="text-xs text-gray-500 mt-2">
            Consultando repositórios do BBSIA e catalogando instâncias ativas. Por favor, aguarde um momento.
          </p>
        </div>

        {/* Skeleton Placeholders */}
        <div className="w-full space-y-3 pt-2">
          <div className="h-4 bg-gray-100 rounded-full w-3/4 mx-auto animate-pulse" />
          <div className="h-4 bg-gray-100 rounded-full w-1/2 mx-auto animate-pulse" />
        </div>

        <button
          onClick={() => onNavigate('home-inicio')}
          className="text-xs font-bold text-[#1351B4] hover:underline pt-2"
        >
          Cancelar e voltar para a Home
        </button>
      </div>
    </div>
  );
};
