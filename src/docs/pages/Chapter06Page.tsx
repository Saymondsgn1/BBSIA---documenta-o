import React from 'react';
import { Blocks } from 'lucide-react';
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
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';
import { LiveCap06Boards } from '../components/LiveCap06Boards.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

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
        icon={<Blocks className="w-6 h-6" />}
        eyebrow="COMPONENTES BBSIA E GOV.BR"
        revision={revision}
        title={idStrings[0] ?? root.n}
        highlightLine={sinStrings[0]}
        subtitle={[idStrings[1], sinStrings[1]].filter(Boolean).join(' ')}
        metaLine={idStrings[2]}
        araraSrc="/docs-assets/arara-cap01.png"
        araraAlt="Arara 1 - Ideias"
        tocTitle="Conteúdo"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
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

          <LiveCap06Boards pranchasNode={pranchasNode} />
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
