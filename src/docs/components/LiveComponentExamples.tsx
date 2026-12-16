import React from 'react';
import {
  ArrowRight,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Heart,
  History,
  Layers,
  LayoutGrid,
  Link2,
  ListFilter,
  Scale,
  Search,
  Share2,
  SlidersHorizontal,
  Star,
  Tag as TagIcon,
  User,
  Wrench,
} from 'lucide-react';

const ModelCubeIllustration: React.FC = () => (
  <svg
    viewBox="0 0 80 80"
    className="w-16 h-16"
    fill="none"
    aria-hidden="true"
  >
    {/* Top face */}
    <path d="M40 10L68 23L40 36L12 23L40 10Z" fill="#2670E8" />
    {/* Bottom layered stacked planes */}
    <path d="M12 31L40 44L68 31V39L40 52L12 39V31Z" fill="#155BCB" />
    <path d="M12 45L40 58L68 45V53L40 66L12 53V45Z" fill="#0C326F" />
    {/* Right highlight accents */}
    <path d="M40 36L68 23V31L40 44V36Z" fill="#4F97D1" />
    <path d="M40 52L68 39V45L40 58V52Z" fill="#1351B4" />
  </svg>
);

const BrazilFlagCircle: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 32 32"
    className={`${className} shrink-0`}
    aria-label="Brasil"
  >
    <circle cx="16" cy="16" r="15" fill="#009B3A" />
    <polygon points="16,5 28,16 16,27 4,16" fill="#FFDF00" />
    <circle cx="16" cy="16" r="5.5" fill="#002776" />
    <path
      d="M11 15.2C14.5 14 18.2 14.3 21.2 16.3"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      fill="none"
    />
  </svg>
);

const RatingStars: React.FC = () => (
  <div className="flex items-center gap-0.5 text-[#FFCD07]" aria-hidden="true">
    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
    <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
    <Star className="w-3.5 h-3.5 text-[#C6CACE]" />
  </div>
);

/**
 * 1. Cap 03.02 · Card-solução largo (node 10372:2511)
 */
export const CardSolucaoLargoExample: React.FC = () => (
  <div className="w-full max-w-[744px] rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-5 sm:p-6 space-y-3">
    <div className="flex items-center justify-between gap-2">
      <span className="font-rawline font-bold text-[11px] uppercase tracking-[0.06em] text-[#71767A]">
        GESTÃO PÚBLICA
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#F0F0F0] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#71767A]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#8D9297]" />
        Piloto
      </span>
    </div>

    <div className="space-y-0.5">
      <h5 className="font-rawline font-bold text-[19px] leading-[26px] text-[#071D41]">
        Assistente Inteligente De Atendimento Ao Cidadão
      </h5>
      <p className="font-rawline text-[12px] text-[#8D9297]">
        Ministério da Justiça
      </p>
    </div>

    <p className="font-rawline text-[14px] leading-[21px] text-[#3D4551]">
      Assistente virtual que orienta cidadãos sobre serviços públicos e encaminha solicitações à equipe de atendimento.
    </p>

    <div className="flex flex-wrap items-center gap-2 pt-0.5">
      {['Imagem computacional', 'Pytorch', 'Docker', 'Docker'].map((tag, idx) => (
        <span
          key={idx}
          className="inline-flex items-center rounded-full bg-[#EDF5FF] px-3 py-1 font-rawline font-semibold text-[12px] text-[#155BCB]"
        >
          {tag}
        </span>
      ))}
    </div>
  </div>
);

/**
 * 2. Cap 03.02 · Card-solução compacto (node 10391:48055)
 */
export const CardSolucaoCompactoExample: React.FC = () => (
  <div className="w-full max-w-[360px] rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-5 space-y-3">
    <div className="flex items-center justify-between gap-2">
      <span className="font-rawline font-bold text-[11px] uppercase tracking-[0.06em] text-[#71767A]">
        EDUCAÇÃO
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#F0F0F0] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#71767A]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#8D9297]" />
        Piloto
      </span>
    </div>

    <div className="space-y-0.5">
      <h5 className="font-rawline font-bold text-[16px] leading-[22px] text-[#1351B4]">
        Assistente Inteligente De Atendimento Ao Cidadão
      </h5>
      <p className="font-rawline text-[12px] text-[#8D9297]">
        Ministério da Justiça
      </p>
    </div>

    <p className="font-rawline text-[12px] leading-[18px] text-[#3D4551]">
      Lorem ipsum dolor sit amet consectetur. Vitae duis quisque purus arcu malesuada amet scelerisque sociis.
    </p>

    <div className="flex flex-wrap items-center gap-1.5">
      {['Imagem computacional', 'Pytorch', 'Docker', 'Docker'].map((tag, idx) => (
        <span
          key={idx}
          className="inline-flex items-center rounded-full bg-[#EDF5FF] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#155BCB]"
        >
          {tag}
        </span>
      ))}
    </div>

    <div className="pt-2.5 border-t border-[#E5E9F0] flex items-center justify-between text-[#71767A]">
      <div className="flex items-center gap-2.5 text-[12px] font-bold">
        <span className="inline-flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
          4.6
        </span>
        <span className="w-px h-3.5 bg-[#CCCCCC]" />
        <span>v1.3</span>
      </div>
      <ArrowRight className="w-4 h-4 text-[#155BCB]" />
    </div>
  </div>
);

/**
 * 3. Cap 03.02 · Card - modelos preditivos BGE-M3 (node 10391:48054)
 */
export const CardModeloPreditivoExample: React.FC = () => (
  <div className="w-full max-w-[552px] rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
    <div className="w-[104px] h-[104px] rounded-[8px] bg-[#F8FAFC] border border-[#E8EDF3] flex items-center justify-center shrink-0">
      <ModelCubeIllustration />
    </div>

    <div className="flex-1 min-w-0 w-full space-y-2">
      <div>
        <div className="font-rawline font-bold text-[16px] text-[#155BCB] underline">
          BGE-M3
        </div>
        <div className="font-rawline text-[12px] text-[#8D9297] truncate">
          BAAI — Beijing Academy of Artificial Intelligence (China)
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {['Cases de IA', 'Modelos', 'Eventos'].map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center rounded-full bg-[#EDF5FF] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#155BCB]"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="pt-1 flex items-center justify-between text-[12px] text-[#71767A]">
        <div className="flex items-center gap-2.5">
          <span className="underline">31 B</span>
          <span className="w-px h-3.5 bg-[#CCCCCC]" />
          <span className="underline">Atualizado em 10/2026</span>
        </div>
        <ArrowRight className="w-4 h-4 text-[#155BCB] shrink-0" />
      </div>
    </div>
  </div>
);

/**
 * 4. Cap 03.02 · Lista Dados Abertos IBAMA (node 10391:48056)
 */
export const ListaDadosIbamaExample: React.FC = () => (
  <div className="w-full rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_1px_4px_rgba(7,29,65,0.06)] px-5 py-4 space-y-1.5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="font-rawline font-bold text-[15px] leading-[22px] text-[#1351B4]">
        IBAMA — Dados Abertos de fiscalização e gestão ambiental
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#D4E5FF] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#155BCB]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#155BCB]" />
          Parcial
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#EAF4DD] px-2.5 py-0.5 font-rawline font-semibold text-[11px] text-[#4C6424]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4C6424]" />
          Nível 1 • Ingestão direta
        </span>
      </div>
    </div>
    <div className="flex items-center justify-between gap-4">
      <p className="font-rawline text-[13px] leading-[19px] text-[#71767A] truncate">
        Fonte-base de contextualização estatística territorial: séries históricas, comparação de localidades e enriquecimento de outras bases com variávei...
      </p>
      <ArrowRight className="w-4 h-4 text-[#155BCB] shrink-0" />
    </div>
  </div>
);

/**
 * 5. Cap 03.02 & 03.03 · Card compacto LibreSign (node 10391:48053 / Comparar um resultado)
 */
export const CardRecursoLibreSignExample: React.FC = () => (
  <div className="w-full max-w-[552px] rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-5 space-y-3">
    <div className="flex items-start justify-between gap-3">
      <div>
        <div className="font-rawline font-bold text-[18px] leading-[24px] text-[#155BCB] underline">
          LibreSign
        </div>
        <div className="font-rawline text-[12px] text-[#8D9297]">
          Ministério da Justiça
        </div>
      </div>
      <BrazilFlagCircle />
    </div>

    <p className="font-rawline text-[13px] leading-[19px] text-[#071D41]">
      Lorem ipsum dolor sit amet consectetur. Vitae duis quisque purus arcu malesuada amet scelerisque sociis.
    </p>

    <div className="pt-2.5 border-t border-[#E5E9F0] flex items-center justify-between text-[#71767A]">
      <div className="flex items-center gap-2.5 text-[12px] font-bold">
        <span className="inline-flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-[#FFCD07] text-[#FFCD07]" />
          4.6
        </span>
        <span className="w-px h-3.5 bg-[#CCCCCC]" />
        <span>v1.3</span>
      </div>
      <ArrowRight className="w-4 h-4 text-[#155BCB]" />
    </div>
  </div>
);

/**
 * 6. Cap 03.03 · Consultar e refinar (barra de busca, chips e filtros — conforme print do usuário)
 */
export const BarraBuscaFiltrosExample: React.FC = () => (
  <div className="w-full max-w-[960px] mx-auto space-y-3 py-1">
    {/* Pill search bar */}
    <div className="w-full rounded-full bg-white shadow-[0_2px_8px_rgba(7,29,65,0.08)] flex items-center overflow-hidden">
      <input
        type="text"
        readOnly
        tabIndex={-1}
        aria-label="Campo ilustrativo de busca"
        placeholder="Base, API, software público ou tipo de dado..."
        className="flex-1 min-w-0 bg-transparent px-5 py-2.5 font-rawline italic text-[13px] text-[#071D41] placeholder:text-[#8D9297] focus:outline-none"
      />
      <button
        type="button"
        onClick={(e) => e.preventDefault()}
        className="bg-[#155BCB] text-white font-rawline font-bold text-[14px] px-6 py-2.5 flex items-center gap-2 shrink-0"
      >
        <Search className="w-4 h-4" />
        <span>Buscar</span>
      </button>
    </div>

    {/* Category text links */}
    <div className="flex flex-wrap items-center gap-5 px-2">
      {['Cases de IA', 'Modelos', 'Prompts', 'APIS', 'Guias', 'Frameworks', 'Eventos'].map(
        (cat) => (
          <span
            key={cat}
            className="font-rawline font-bold text-[12px] text-[#155BCB]"
          >
            {cat}
          </span>
        )
      )}
    </div>

    {/* Filters + Clear + View mode */}
    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 font-rawline font-semibold text-[13px] text-[#71767A] mr-1">
          <SlidersHorizontal className="w-4 h-4 text-[#8D9297]" />
          Filtros:
        </span>
        {[
          'Capacidade Técnica',
          'Tema Prioritário',
          'Fase da Política',
          'Maturidade',
          'Órgão',
        ].map((filter) => (
          <span
            key={filter}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#8D9297]/80 px-3 py-1 font-rawline font-medium text-[12px] text-[#71767A]"
          >
            <span>{filter}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8D9297]" />
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <span className="font-rawline font-bold text-[12px] text-[#155BCB] underline">
          Limpar Filtros
        </span>
        <div className="flex items-center gap-1.5 text-[#8D9297]" aria-hidden="true">
          <LayoutGrid className="w-4 h-4" />
          <ListFilter className="w-4 h-4" />
        </div>
      </div>
    </div>
  </div>
);

/**
 * 7. Cap 03.03 · Examinar a ficha (LibreSign detalhe)
 */
export const FichaRecursoLibreSignExample: React.FC = () => (
  <div className="w-full rounded-[8px] bg-white border border-[#DFE1E2] shadow-[0_2px_8px_rgba(7,29,65,0.08)] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 text-[#071D41]">
    {/* Main left column */}
    <div className="lg:col-span-8 space-y-4">
      <div className="rounded-[8px] border border-[#E5E9F0] p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-rawline font-bold text-[10px] uppercase tracking-[0.06em] text-[#71767A]">
            LOREM IPSUM
          </span>
          <span className="inline-flex items-center rounded-[4px] bg-[#EAF4DD] px-2 py-0.5 font-rawline font-semibold text-[10px] text-[#4C6424]">
            Open Source
          </span>
        </div>
        <div>
          <div className="font-rawline font-bold text-[16px] text-[#071D41]">
            LibreSign
          </div>
          <div className="font-rawline text-[10px] text-[#8D9297]">
            Lorem Ipsum
          </div>
        </div>
        <p className="font-rawline text-[11px] leading-[16px] text-[#3D4551]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elited do eiusmod tempor incididunt
        </p>
        <div className="flex flex-wrap gap-1.5">
          {['Imagem computacional', 'Imagem computacional'].map((tag, i) => (
            <span
              key={i}
              className="rounded-full bg-[#EDF5FF] px-2.5 py-0.5 font-rawline font-semibold text-[10px] text-[#155BCB]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 text-[11px] leading-[17px]">
        <div className="space-y-1">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Como funciona
          </h5>
          <p className="text-[#3D4551]">
            O LibreSign facilita a assinatura digital de documentos em um ambiente integrado ao Nextcloud. A solução reúne envio de arquivos, solicitação de assinaturas e acompanhamento do processo em um só lugar. Por ser um software livre, permite adaptar a ferramenta às necessidades da organização e manter o controle sobre a infraestrutura e os documentos.
          </p>
        </div>

        <div className="space-y-1">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Sobre o recurso
          </h5>
          <p className="text-[#3D4551]">
            O LibreSign facilita a assinatura digital de documentos em um ambiente integrado ao Nextcloud. A solução reúne envio de arquivos, solicitação de assinaturas e acompanhamento do processo em um só lugar. Por ser um software livre, permite adaptar a ferramenta às necessidades da organização e manter o controle sobre a infraestrutura e os documentos.
          </p>
        </div>

        <div className="space-y-1">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Tecnologia de IA
          </h5>
          <p className="text-[#3D4551]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
          </p>
        </div>

        <div className="space-y-1">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Área
          </h5>
          <p className="text-[#3D4551]">Lorem ipsum dolor sit</p>
        </div>

        <div className="space-y-1.5">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Links
          </h5>
          <div className="flex flex-wrap gap-2">
            {['Link 1', 'Link 2'].map((lnk) => (
              <span
                key={lnk}
                className="inline-flex items-center gap-1 rounded-full border border-[#155BCB] px-2.5 py-0.5 font-rawline font-semibold text-[10px] text-[#155BCB]"
              >
                <ExternalLink className="w-3 h-3" />
                {lnk}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <h5 className="font-rawline font-bold text-[12px] text-[#155BCB]">
            Área
          </h5>
          <ul className="list-disc pl-4 space-y-1 text-[#3D4551]">
            <li>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </li>
            <li>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </li>
            <li>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Sidebar right column */}
    <div className="lg:col-span-4 space-y-3.5 text-[11px]">
      <div className="flex items-center gap-2 text-[#155BCB]">
        {[Heart, Bell, Share2].map((Icon, i) => (
          <span
            key={i}
            className="w-7 h-7 rounded-full border border-[#155BCB] flex items-center justify-center"
          >
            <Icon className="w-3.5 h-3.5" />
          </span>
        ))}
      </div>

      <div className="space-y-1">
        <div className="font-rawline font-semibold text-[9px] uppercase tracking-[0.06em] text-[#8D9297]">
          SOLUÇÃO ENVIADA POR:
        </div>
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-[#D4E5FF] text-[#155BCB] flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="font-rawline font-bold text-[11px] text-[#071D41]">
              Fulano de tal
            </div>
            <div className="text-[10px] text-[#71767A]">Servidor público</div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 text-[10px] text-[#8D9297]">
        <Calendar className="w-3 h-3" />
        <span>Text</span>
      </div>

      <div className="space-y-1">
        <div className="font-rawline font-semibold text-[9px] uppercase tracking-[0.06em] text-[#8D9297]">
          AVALIAÇÃO DA COMUNIDADE
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-rawline font-extrabold text-[22px] text-[#071D41]">
            4.8
          </span>
          <span className="text-[11px] text-[#8D9297]">/ 5.0</span>
        </div>
        <RatingStars />
        <div className="text-[10px] text-[#8D9297]">241 avaliações</div>
      </div>

      <button
        type="button"
        onClick={(e) => e.preventDefault()}
        className="w-full rounded-full bg-[#155BCB] text-white font-rawline font-bold text-[11px] py-2 px-3 inline-flex items-center justify-center gap-1.5"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Acessar fonte oficial</span>
      </button>

      <div className="space-y-2 pt-1">
        <div className="font-rawline font-semibold text-[9px] uppercase tracking-[0.06em] text-[#8D9297]">
          FICHA TÉCNICA
        </div>
        <div className="space-y-1.5 text-[10px]">
          {[
            { icon: Layers, k: 'Tipo', v: 'Repositório open source' },
            { icon: Scale, k: 'Licença', v: 'AGPL-3.0' },
            { icon: Wrench, k: 'Uso', v: 'Instalar e configurar' },
            { icon: GitBranch, k: 'Stack', v: 'PHP / JavaScript / TypeScript' },
            { icon: TagIcon, k: 'Categoria', v: 'Assinatura digital' },
            { icon: Link2, k: 'Link conferido em:', v: '09/10/2026' },
            { icon: Building2, k: 'Soberania', v: 'Brasil soberano' },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[#71767A]">
                <Icon className="w-3 h-3 shrink-0" />
                <span>{k}</span>
              </span>
              <span className="font-semibold text-[#071D41] text-right">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Checkerboard media placeholder */}
      <div
        className="w-full h-16 rounded-[6px] border border-[#E5E9F0]"
        style={{
          backgroundImage:
            'linear-gradient(45deg, #EAECEF 25%, transparent 25%), linear-gradient(-45deg, #EAECEF 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #EAECEF 75%), linear-gradient(-45deg, transparent 75%, #EAECEF 75%)',
          backgroundSize: '14px 14px',
          backgroundPosition: '0 0, 0 7px, 7px -7px, -7px 0',
        }}
        aria-hidden="true"
      />

      <div className="space-y-1.5 pt-1">
        <div className="font-rawline font-semibold text-[9px] uppercase tracking-[0.06em] text-[#8D9297]">
          MAIS INFORMAÇÕES
        </div>
        {[
          { icon: CheckCircle2, label: 'Ver contribuições' },
          { icon: History, label: 'Histórico de atualizações' },
          { icon: Layers, label: 'Soluções relacionadas 1' },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-between text-[10px] text-[#3D4551]"
          >
            <span className="inline-flex items-center gap-1.5">
              <Icon className="w-3 h-3 text-[#71767A]" />
              <span>{label}</span>
            </span>
            <ChevronRight className="w-3 h-3 text-[#8D9297]" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const CAP03_COMPONENT_BY_MOCKUP_ID: Record<string, React.FC> = {
  '10372:2511': CardSolucaoLargoExample,
  '10391:48055': CardSolucaoCompactoExample,
  '10391:48054': CardModeloPreditivoExample,
  '10391:48056': ListaDadosIbamaExample,
  '10391:48053': CardRecursoLibreSignExample,
};
