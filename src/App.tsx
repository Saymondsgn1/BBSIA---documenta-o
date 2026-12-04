import React, { useState, useEffect } from 'react';
import { DocsApp } from './docs/DocsApp.tsx';
import { Header } from './components/layout/Header.tsx';
import { Footer } from './components/layout/Footer.tsx';
import { ScreenSwitcher } from './components/layout/ScreenSwitcher.tsx';
import { HomeScreen } from './pages/HomeScreen.tsx';
import { RecursosScreen } from './pages/RecursosScreen.tsx';
import { RecursoDetalheScreen } from './pages/RecursoDetalheScreen.tsx';
import { ModelosScreen } from './pages/ModelosScreen.tsx';
import { ModeloDetalheScreen } from './pages/ModeloDetalheScreen.tsx';
import { SolucoesScreen } from './pages/SolucoesScreen.tsx';
import { SolucaoDetalheScreen } from './pages/SolucaoDetalheScreen.tsx';
import { SubmeterSolucaoScreen } from './pages/SubmeterSolucaoScreen.tsx';
import { DadosScreen } from './pages/DadosScreen.tsx';
import { BuscaScreen } from './pages/BuscaScreen.tsx';
import { JudiciarioScreen } from './pages/JudiciarioScreen.tsx';
import { NumerosBancoScreen } from './pages/NumerosBancoScreen.tsx';
import { DesafiosPublicosScreen } from './pages/DesafiosPublicosScreen.tsx';
import { ProblemasPublicosScreen } from './pages/ProblemasPublicosScreen.tsx';
import { DesafiosProblemasHubScreen } from './pages/DesafiosProblemasHubScreen.tsx';
import { InscreverProblemaScreen } from './pages/InscreverProblemaScreen.tsx';
import { VoluntarioScreen } from './pages/VoluntarioScreen.tsx';
import { AvisoPrivacidadeScreen } from './pages/AvisoPrivacidadeScreen.tsx';
import { FeedbackScreen } from './pages/FeedbackScreens.tsx';

function getInitialMode(): 'docs' | 'prototype' {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'prototipo') return 'prototype';
  }
  return 'docs';
}

export function App() {
  const [appMode, setAppMode] = useState<'docs' | 'prototype'>(getInitialMode);
  const [currentScreenId, setCurrentScreenId] = useState<string>('home-inicio');
  const [isFixed1280, setIsFixed1280] = useState<boolean>(true);

  useEffect(() => {
    if (appMode === 'prototype') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentScreenId, appMode]);

  if (appMode === 'docs') {
    return (
      <DocsApp
        onOpenPrototype={() => {
          setAppMode('prototype');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  const renderActiveScreen = () => {
    switch (currentScreenId) {
      case 'home-inicio':
        return <HomeScreen onNavigate={setCurrentScreenId} />;
      case 'recursos-lista':
        return <RecursosScreen initialViewMode="list" onNavigate={setCurrentScreenId} />;
      case 'recursos-cards':
        return <RecursosScreen initialViewMode="grid" onNavigate={setCurrentScreenId} />;
      case 'recursos-aberto':
        return <RecursoDetalheScreen onNavigate={setCurrentScreenId} />;
      case 'modelos-v1':
        return <ModelosScreen variant="v1" onNavigate={setCurrentScreenId} />;
      case 'modelos-v2':
        return <ModelosScreen variant="v2" onNavigate={setCurrentScreenId} />;
      case 'modelos-aberto':
        return <ModeloDetalheScreen onNavigate={setCurrentScreenId} />;
      case 'solucoes-busca-v1':
        return <SolucoesScreen variant="v1" onNavigate={setCurrentScreenId} />;
      case 'solucoes-busca-v2':
        return <SolucoesScreen variant="v2" onNavigate={setCurrentScreenId} />;
      case 'solucoes-aberto':
        return <SolucaoDetalheScreen onNavigate={setCurrentScreenId} />;
      case 'submeter-etapa-1':
        return <SubmeterSolucaoScreen initialStep={1} onNavigate={setCurrentScreenId} />;
      case 'submeter-etapa-2':
        return <SubmeterSolucaoScreen initialStep={2} onNavigate={setCurrentScreenId} />;
      case 'submeter-etapa-3':
        return <SubmeterSolucaoScreen initialStep={3} onNavigate={setCurrentScreenId} />;
      case 'submeter-etapa-4':
        return <SubmeterSolucaoScreen initialStep={4} onNavigate={setCurrentScreenId} />;
      case 'submeter-etapa-5':
      case 'submeter-revisao':
        return <SubmeterSolucaoScreen initialStep={5} isExpandedReview={false} onNavigate={setCurrentScreenId} />;
      case 'submeter-revisao-aberto':
        return <SubmeterSolucaoScreen initialStep={5} isExpandedReview={true} onNavigate={setCurrentScreenId} />;
      case 'dados-catalogo':
        return <DadosScreen onNavigate={setCurrentScreenId} />;
      case 'dados-aberto':
        return <DadosScreen initialOpenedId="dat-1" onNavigate={setCurrentScreenId} />;
      case 'dados-overlay':
        return <DadosScreen initialOpenedId="dat-1" showOverlay={true} onNavigate={setCurrentScreenId} />;
      case 'busca-v1':
        return <BuscaScreen variant="v1" onNavigate={setCurrentScreenId} />;
      case 'busca-v2':
        return <BuscaScreen variant="v2" onNavigate={setCurrentScreenId} />;
      case 'judiciario-v1':
        return <JudiciarioScreen variant="v1" onNavigate={setCurrentScreenId} />;
      case 'judiciario-v2':
        return <JudiciarioScreen variant="v2" onNavigate={setCurrentScreenId} />;
      case 'numeros-banco':
        return <NumerosBancoScreen onNavigate={setCurrentScreenId} />;
      case 'desafios-publicos':
        return <DesafiosPublicosScreen onNavigate={setCurrentScreenId} />;
      case 'problemas-publicos-v1':
        return <ProblemasPublicosScreen variant="v1" onNavigate={setCurrentScreenId} />;
      case 'problemas-publicos-v2':
        return <ProblemasPublicosScreen variant="v2" onNavigate={setCurrentScreenId} />;
      case 'desafios-problemas-hub':
        return <DesafiosProblemasHubScreen onNavigate={setCurrentScreenId} />;
      case 'inscrever-problema':
        return <InscreverProblemaScreen onNavigate={setCurrentScreenId} />;
      case 'voluntario-formulario':
        return <VoluntarioScreen showModalInitially={false} onNavigate={setCurrentScreenId} />;
      case 'voluntario-modal':
        return <VoluntarioScreen showModalInitially={true} onNavigate={setCurrentScreenId} />;
      case 'aviso-privacidade':
        return <AvisoPrivacidadeScreen onNavigate={setCurrentScreenId} />;
      case 'feedback-sucesso':
        return <FeedbackScreen type="sucesso" onNavigate={setCurrentScreenId} />;
      case 'feedback-erro':
        return <FeedbackScreen type="erro" onNavigate={setCurrentScreenId} />;
      case 'feedback-carregando':
        return <FeedbackScreen type="carregando" onNavigate={setCurrentScreenId} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreenId} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center">
      <div className="w-full bg-[#071D41] text-white text-center py-1.5 px-4 text-[13px] font-rawline flex items-center justify-center gap-3">
        <span>Visualizando protótipo de telas do BBSIA</span>
        <button
          type="button"
          onClick={() => {
            setAppMode('docs');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-white bg-white/15 border border-white/40 rounded-full px-3 py-0.5 font-semibold hover:bg-white/25 transition-colors"
        >
          Voltar para a documentação
        </button>
      </div>
      <div
        className={`w-full transition-all duration-300 flex flex-col bg-white min-h-screen ${
          isFixed1280
            ? 'max-w-[1280px] shadow-2xl my-0 sm:my-3 border-x border-gray-300/60'
            : 'max-w-none'
        }`}
      >
        <Header currentScreenId={currentScreenId} onNavigate={setCurrentScreenId} />
        <main className="flex-1 w-full">{renderActiveScreen()}</main>
        <Footer onNavigate={setCurrentScreenId} />
      </div>
      <ScreenSwitcher
        currentScreenId={currentScreenId}
        onSelectScreen={setCurrentScreenId}
        isFixed1280={isFixed1280}
        onToggleFixed1280={() => setIsFixed1280(!isFixed1280)}
      />
    </div>
  );
}

export default App;
