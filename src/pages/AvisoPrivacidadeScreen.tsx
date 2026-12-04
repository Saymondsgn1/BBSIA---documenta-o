import React from 'react';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

interface AvisoPrivacidadeScreenProps {
  onNavigate: (screenId: string) => void;
}

export const AvisoPrivacidadeScreen: React.FC<AvisoPrivacidadeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#FCFCFC] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-6">
        
        {/* Breadcrumb */}
        <Breadcrumb 
          items={[
            { label: 'Banco de Soluções', screenId: 'home-inicio' },
            { label: 'Aviso de Privacidade' }
          ]} 
          onNavigate={onNavigate}
        />

        {/* Content Box */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 border border-gray-200/90 shadow-bbsia-card flex flex-col gap-8 max-w-4xl mx-auto">
          
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2 text-[#1351B4] mb-1">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-rawline font-bold text-xs uppercase tracking-wider">
                GOVERNANÇA E LGPD
              </span>
            </div>
            <h1 className="font-rawline font-bold text-3xl sm:text-4xl text-[#071D41]">
              Aviso de Privacidade e Termos de Uso
            </h1>
            <p className="text-xs text-gray-500 mt-2">
              Última atualização: 18 de Outubro de 2026 • Versão 2.0 (Conformidade com a Lei Federal 13.709/2018)
            </p>
          </div>

          <div className="space-y-6 text-sm text-[#071D41]/90 leading-relaxed font-rawline">
            <section>
              <h2 className="font-bold text-lg text-[#1351B4] mb-2">1. Objetivo e Escopo</h2>
              <p>
                O Banco Brasileiro de Soluções de Inteligência Artificial (BBSIA) é uma plataforma pública sob coordenação da Escola Nacional de Administração Pública (ENAP) e do Ministério da Gestão e da Inovação em Serviços Públicos (MGI), destinada a catalogar, promover a reutilização e garantir transparência sobre algoritmos e inteligências artificiais empregadas na administração pública brasileira.
              </p>
            </section>

            <section>
              <h2 className="font-bold text-lg text-[#1351B4] mb-2">2. Princípio da Anonimização e Dados Sensíveis</h2>
              <p>
                Nenhuma solução cadastrada no BBSIA poderá conter dados pessoais de cidadãos nos seus repositórios públicos de código ou bases de demonstração. Todos os datasets disponibilizados passam por validação prévia de desidentificação e anonimização conforme o Art. 12 da LGPD.
              </p>
            </section>

            <section>
              <h2 className="font-bold text-lg text-[#1351B4] mb-2">3. Dados Coletados no Formulário</h2>
              <p>
                Os dados informados por servidores públicos no formulário de submissão (nome completo, cargo, e-mail institucional e telefone funcional) são coletados com base no Art. 7º, inciso III da LGPD para fins de comunicação oficial e verificação de autoria institucional.
              </p>
            </section>

            <section>
              <h2 className="font-bold text-lg text-[#1351B4] mb-2">4. Licenciamento e Propriedade Intelectual</h2>
              <p>
                Os códigos-fonte disponibilizados são licenciados sob modalidades de código aberto e Software Público Brasileiro, permitindo auditoria, estudo, cópia e aperfeiçoamento por qualquer órgão público ou cidadão.
              </p>
            </section>

            <section>
              <h2 className="font-bold text-lg text-[#1351B4] mb-2">5. Contato do Encarregado de Dados (DPO)</h2>
              <p>
                Para exercer seus direitos de titular de dados ou esclarecer dúvidas sobre este termo, envie uma mensagem para <strong>ia@enap.gov.br</strong> ou utilize a plataforma integrada Fala.BR.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-xs">
            <span className="text-gray-500">Documento público registrado sob licença Creative Commons.</span>
            <button 
              onClick={() => onNavigate('home-inicio')}
              className="bg-[#155BCB] hover:bg-[#1351B4] text-white font-bold px-6 py-2 rounded-full transition-colors"
            >
              Voltar ao Início
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
