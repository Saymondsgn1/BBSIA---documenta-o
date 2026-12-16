import React from 'react';
import { Network } from 'lucide-react';
import ch2Raw from '../data/ch2.json';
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
  EditorialLegendBar,
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

function getVisibleTitle(sub: { n: string; k?: DocNode[] }): string {
  const strs = collectLeafStrings(sub);
  return strs.find((s) => /^\d+(?:\.\d+)?\s*·/.test(s.trim())) ?? sub.n;
}

export const Chapter02Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = ch2Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const aberturaWrap = findChild(root, 'Abertura e índice') ?? findChild(root, 'Abertura, legenda e índice');
  const abertura = findChild(aberturaWrap, 'Abertura');
  const abStrings = collectLeafStrings(abertura);

  const em30 = findChild(aberturaWrap, 'Em 30 segundos');
  const em30Strings = collectLeafStrings(em30);

  const comoLer = findChild(aberturaWrap, 'Como ler');
  const legendItems = (comoLer?.k ?? [])
    .filter((x) => isNodeObj(x))
    .map((x) => {
      const s = collectLeafStrings(x);
      return { label: s[0] ?? x.n, desc: s[1] ?? '' };
    });

  const nesteCap = findChild(aberturaWrap, 'Neste capítulo');
  const tocLabels = collectLeafStrings(nesteCap).slice(1);

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d+(?:\.\d+)?\s*·/.test(c.n)
  );

  const tocItems = tocLabels.map((lbl, idx) => ({
    id: subsections[idx] ? slugify(getVisibleTitle(subsections[idx])) : slugify(lbl),
    label: lbl,
  }));

  return (
    <article className="space-y-8">
      <ChapterHero
        icon={<Network className="w-6 h-6" />}
        eyebrow="ARQUITETURA E NAVEGAÇÃO"
        revision={revision}
        title={abStrings[0] ?? root.n}
        subtitle={abStrings[1] ?? ''}
        araraSrc="/docs-assets/arara-cap02.png"
        araraAlt="Arara 3 - Soluções de IA"
        tocTitle="Conteúdo"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
        em30Node={
          em30 ? (
            <Em30SegundosCard
              title={em30Strings[0] ?? 'Em 30 segundos'}
              selos={[em30Strings[1] ?? 'ESSENCIAL']}
              bulletsText={em30Strings[2] ?? ''}
              footerText={em30Strings[3]}
              onOpenLegend={() => onNavigate('cap-01', 'como-ler-esta-documentacao')}
            />
          ) : legendItems.length > 0 ? (
            <EditorialLegendBar items={legendItems} />
          ) : undefined
        }
      />

      <div>
        {subsections.map((sub) => (
          <ChapterSectionBody
            key={sub.n}
            sectionNode={sub}
            sectionId={slugify(getVisibleTitle(sub))}
          />
        ))}
      </div>

      <ChapterNavFooter currentChapterId="cap-02" onNavigate={onNavigate} />
    </article>
  );
};
