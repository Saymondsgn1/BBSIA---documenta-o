import React from 'react';
import { ExternalLink } from 'lucide-react';
import ch4Raw from '../data/ch4.json';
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
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const Chapter04Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = ch4Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const abertura = findChild(root, 'Abertura');
  const abStrings = collectLeafStrings(abertura);

  const em30 = findChild(root, 'Em 30 segundos');
  const em30Strings = collectLeafStrings(em30);

  const acessoColecao = findChild(root, 'Acesso à coleção completa');
  const acessoStrings = collectLeafStrings(acessoColecao);

  const indice = findChild(root, 'Índice do capítulo');
  const tocLabels = collectLeafStrings(indice).slice(1);

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d{2}\s*·/.test(c.n)
  );

  const tocItems = subsections.map((sub, idx) => ({
    id: slugify(sub.n),
    label: tocLabels[idx] ?? sub.n,
  }));

  const hasEm30 = !!em30 || acessoStrings.length > 0;

  return (
    <article className="space-y-8">
      <ChapterHero
        revision={revision}
        title={abStrings[0] ?? root.n}
        titleColor="blue"
        subtitle={abStrings[1] ?? ''}
        subtitleStyle="medium"
        metaLine={abStrings[2]}
        metaStyle="kicker"
        araraSrc="/docs-assets/arara-cap04.png"
        araraAlt="Arara · abertura da documentação"
        tocTitle="Neste capítulo"
        tocTitleColor="blue"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
        em30Node={
          hasEm30 ? (
            <div className="space-y-4">
              {em30 && (
                <Em30SegundosCard
                  title={em30Strings[0] ?? 'Em 30 segundos'}
                  selos={[em30Strings[1] ?? 'ESSENCIAL']}
                  bulletsText={em30Strings[2] ?? ''}
                  footerText={em30Strings[3]}
                  onOpenLegend={() => onNavigate('cap-01', 'como-ler-esta-documentacao')}
                />
              )}
              {acessoStrings.length > 0 && (
                <div className="rounded-[8px] bg-[#EDF5FF] p-6 space-y-2">
                  <div className="font-rawline font-bold text-[20px] leading-[28px] text-[#1351B4]">
                    {acessoStrings[0]}
                  </div>
                  <div>
                    <a
                      href="https://www.figma.com/design/jKE2c63GB046JIoGUxg0Su/Telas-BBSIA---completo?node-id=0-1&t=ScHEusqQDc4rMfjb-1"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-rawline font-medium text-[16px] text-[#155BCB] underline hover:text-[#0C326F] transition-colors duration-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2850C]"
                    >
                      <span>{acessoStrings[1]}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                  <div className="font-rawline font-medium text-[12px] text-[#071D41]">
                    {acessoStrings[2]}
                  </div>
                </div>
              )}
            </div>
          ) : undefined
        }
      />

      <div>
        {subsections.map((sub) => (
          <ChapterSectionBody
            key={sub.n}
            sectionNode={sub}
            sectionId={slugify(sub.n)}
          />
        ))}
      </div>

      <ChapterNavFooter currentChapterId="cap-04" onNavigate={onNavigate} />
    </article>
  );
};
