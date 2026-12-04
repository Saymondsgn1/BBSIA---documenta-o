import React, { useState } from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Users, HeartHandshake, Check, X, ShieldCheck, Send } from 'lucide-react';

interface VoluntarioScreenProps {
  showModalInitially?: boolean;
  onNavigate: (screenId: string) => void;
}

export const VoluntarioScreen: React.FC<VoluntarioScreenProps> = ({
  showModalInitially = false,
  onNavigate
}) => {
  const [modalOpen, setModalOpen] = useState(showModalInitially);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Seja Voluntário(a)' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200/90 shadow-bbsia-card flex flex-col gap-8">
          <div className="border-b border-gray-100 pb-4">
            <span className="font-rawline font-bold text-xs uppercase tracking-wider text-[#1351B4]">
              PROGRAMA DE VOLUNTARIADO CÍVICO EM IA
            </span>
            <h1 className="font-rawline font-bold text-3xl text-[#071D41] mt-1">
              Cadastre-se como Voluntário(a) no BBSIA
            </h1>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Pesquisadores, cientistas de dados, engenheiros de software e especialistas de produto: contribua com seu conhecimento para auditar, replicar ou aprimorar soluções tecnológicas que beneficiam milhões de brasileiros.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setModalOpen(true); }} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Nome completo *</label>
                <input required type="text" placeholder="Seu nome completo" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">E-mail para contato *</label>
                <input required type="email" placeholder="seu.email@exemplo.com" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Perfil de Atuação Principal *</label>
                <select className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                  <option>Cientista de Dados / Machine Learning Engineer</option>
                  <option>Engenheiro(a) de Software / Backend / MLOps</option>
                  <option>Pesquisador(a) Acadêmico / Pós-graduando</option>
                  <option>Designer de Produto / UX / Acessibilidade</option>
                  <option>Advogado(a) / Especialista em LGPD e Governança de IA</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#071D41] mb-1.5">Perfil no GitHub / LinkedIn / Lattes</label>
                <input type="url" placeholder="https://github.com/seuusuario" className="w-full bg-[#FCFCFC] border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071D41] mb-1.5">Em quais áreas tem maior interesse em apoiar?</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-gray-700">
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" defaultChecked /> Auditoria de Viés e Ética</label>
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" defaultChecked /> Otimização e Deploy Local</label>
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" /> Criação de Datasets em PT-BR</label>
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" /> Mentoria a Órgãos Públicos</label>
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" /> Revisão de Documentação</label>
                <label className="flex items-center gap-2 p-2.5 border rounded-lg hover:bg-gray-50"><input type="checkbox" /> Fine-tuning de Modelos</label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#071D41] mb-1.5">Disponibilidade Semanal Estimada</label>
              <div className="flex gap-4 text-xs font-medium text-gray-700">
                <label className="flex items-center gap-2"><input type="radio" name="disp" defaultChecked /> 2 a 4 horas / semana</label>
                <label className="flex items-center gap-2"><input type="radio" name="disp" /> 5 a 8 horas / semana</label>
                <label className="flex items-center gap-2"><input type="radio" name="disp" /> Participação pontual em maratonas</label>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                type="submit"
                className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold text-sm px-8 py-3 rounded-full flex items-center gap-2 shadow-md transition-all active:scale-95"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Continuar e Assinar Termo de Adesão</span>
              </button>
            </div>
          </form>
        </div>

      </div>

      {/* Modal Termo de Voluntariado (Frame 2147241450 - Node #8738:214698) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 flex flex-col gap-5 border border-gray-200">
            
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1351B4]" />
                <h3 className="font-rawline font-bold text-base text-[#071D41]">
                  Termo de Adesão ao Voluntariado Cívico
                </h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto text-xs text-gray-600 space-y-3 p-3 bg-gray-50 rounded-xl leading-relaxed">
              <p>
                <strong>1. Natureza do Serviço:</strong> O serviço voluntário objeto deste termo é prestado de forma espontânea e não remunerada, nos termos da Lei Federal nº 9.608/1998, não gerando vínculo empregatício com a Administração Pública.
              </p>
              <p>
                <strong>2. Direitos Autorais e Licenças:</strong> Todo código, documentação e artefatos produzidos no âmbito dos projetos do BBSIA serão licenciados sob licença de software livre e código aberto (GPL v3, Apache 2.0 ou similar).
              </p>
              <p>
                <strong>3. Sigilo e Proteção de Dados:</strong> O voluntário compromete-se a zelar pelo sigilo e não divulgação de quaisquer informações protegidas por sigilo legal ou dados pessoais aos quais tenha acesso.
              </p>
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-gray-700">
              <input 
                type="checkbox" 
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5" 
              />
              <span>Declaro que li e concordo integralmente com os termos de adesão e compromisso voluntário no BBSIA.</span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-900"
              >
                Cancelar
              </button>
              <button
                disabled={!acceptedTerms}
                onClick={() => {
                  setModalOpen(false);
                  onNavigate('feedback-sucesso');
                }}
                className="bg-[#155BCB] hover:bg-[#1351B4] disabled:opacity-40 disabled:pointer-events-none text-white font-bold text-xs px-6 py-2.5 rounded-full shadow-sm transition-all"
              >
                Confirmar Adesão
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
