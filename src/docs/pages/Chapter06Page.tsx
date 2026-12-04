import React from 'react';
import ch6Raw from '../data/ch6.json';
import {
  DocNode,
  findChild,
  collectLeafStrings,
  isNodeObj,
  slugify,
} from '../data/treeHelpers.ts';
import {
  ChapterHero,
  Em30SegundosCard,
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ScreenMockupFigure } from '../components/DocsSpecialBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

const PRANCHA_ASSETS: { key: string; src: string; wide?: boolean }[] = [
  { key: 'Cabeçalho', src: '/docs-assets/cap06-prancha-cabecalho.png' },
  { key: 'Botão de ação', src: '/docs-assets/cap06-prancha-botao.png' },
  { key: 'Busca e filtros', src: '/docs-assets/cap06-prancha-busca.png' },
  { key: 'Chip de assunto', src: '/docs-assets/cap06-prancha-chip.png' },
  { key: 'Cartão de resultado', src: '/docs-assets/cap06-prancha-cartao.png' },
  { key: 'Localização na hierarquia', src: '/docs-assets/cap06-prancha-breadcrumb.png' },
  { key: 'Paginação', src: '/docs-assets/cap06-prancha-paginacao.png' },
  { key: 'Ícone de ação', src: '/docs-assets/cap06-prancha-icone.png' },
  { key: 'Composições próprias e navegação', src: '/docs-assets/cap06-prancha-composicoes.png', wide: true },
  { key: 'Mudanças de cor entre instâncias correspondentes', src: '/docs-assets/cap06-prancha-cores.png', wide: true },
];

export const Chapter06Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = ch6Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const identidade = findChild(root, 'Identidade • Comparação GOV.BR');
  const idStrings = collectLeafStrings(identidade);
  // [0]="Componentes BBSIA e GOV.BR", [1]=subtitle, [2]="DESIGN SYSTEM  /  COMPONENTES E VARIANTES"

  const sintese = findChild(root, 'Síntese da comparação');
  const sinStrings = collectLeafStrings(sintese);
  // [0]="O que preservamos e o que evoluímos", [1]=paragraph

  const tocWrap = findChild(root, 'Frame 2147241549');
  const tocLabels = collectLeafStrings(tocWrap).slice(1);

  const pranchasNode = findChild(root, 'Pranchas · referência, claro e escuro');
  const pranchaIntroStrs = (pranchasNode?.k ?? []).filter((c): c is string => typeof c === 'string');

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d{2}\s*·/.test(c.n)
  );

  const tocItems = tocLabels.map((lbl, idx) => {
    if (idx === tocLabels.length - 1 && pranchasNode) {
      return { id: slugify(pranchasNode.n), label: lbl };
    }
    const targetSub = subsections[idx];
    return {
      id: targetSub ? slugify(targetSub.n) : slugify(lbl),
      label: lbl,
    };
  });

  return (
    <article className="space-y-8">
      <ChapterHero
        revision={revision}
        title={idStrings[0] ?? root.n}
        titleColor="blue"
        subtitle={idStrings[1] ?? ''}
        subtitleStyle="medium"
        metaLine={idStrings[2]}
        metaStyle="kicker"
        tocTitle="Conteúdo"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
        em30Node={
          <Em30SegundosCard
            title={sinStrings[0] ?? 'O que preservamos e o que evoluímos'}
            selos={[]}
            bulletsText={sinStrings[1] ?? ''}
            illustrationSrc="/docs-assets/arara-cap01.png"
            illustrationAlt="Arara 1 - Ideias"
          />
        }
      />

      {pranchasNode && (
        <section
          id={slugify(pranchasNode.n)}
          className="scroll-mt-[96px] py-8 border-b border-[#DFE1E2] space-y-6"
        >
          <div className="space-y-2">
            <h2 className="font-rawline font-bold text-[24px] sm:text-[28px] leading-[1.25] text-[#071D41]">
              {pranchaIntroStrs[0] ?? pranchasNode.n}
            </h2>
            {pranchaIntroStrs[1] && (
              <p className="font-rawline font-medium text-[16px] leading-[25px] text-[#3D4551]">
                {pranchaIntroStrs[1]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {PRANCHA_ASSETS.map((item) => {
              const boardNode = findChild(pranchasNode, item.key);
              if (!boardNode) return null;
              const boardStrs = collectLeafStrings(boardNode);
              const title = boardStrs[0] ?? item.key;
              const caption = boardStrs.slice(1).join(' · ') || item.key;
              return (
                <div key={item.key} className={item.wide ? 'lg:col-span-2' : undefined}>
                  <ScreenMockupFigure
                    title={title}
                    caption={caption}
                    src={item.src}
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div>
        {subsections.map((sub) => (
          <ChapterSectionBody
            key={sub.n}
            sectionNode={sub}
            sectionId={slugify(sub.n)}
          />
        ))}
      </div>

      <ChapterNavFooter currentChapterId="cap-06" onNavigate={onNavigate} />
    </article>
  );
};
