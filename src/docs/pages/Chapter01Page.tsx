import React from 'react';
import ch1Raw from '../data/ch1.json';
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
  LegendMasterCard,
  LegendGroup,
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenPrototype: () => void;
}

export const Chapter01Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
  onOpenPrototype: _onOpenPrototype,
}) => {
  const root = ch1Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const identidade = findChild(root, 'Identidade');
  const ctxStrings = collectLeafStrings(identidade);

  const frameTop = findChild(root, 'Frame 2147241399');
  const sintese = findChild(frameTop, 'Síntese');
  const sinteseStrings = collectLeafStrings(sintese);
  // [0]="Do problema público ao próximo passo", [1]=paragraph, [2]="Site do bbsia"

  const legendNode = findChild(root, 'Como ler esta documentação');
  const legendChild = findChild(legendNode, 'Legenda');
  const legendGroups: LegendGroup[] = (legendChild?.k ?? []).map((grp) => {
    const gObj = isNodeObj(grp) ? grp : { n: '', k: [] };
    const gKids = gObj.k ?? [];
    const title = typeof gKids[0] === 'string' ? gKids[0] : gObj.n;
    const items = gKids.slice(1).map((item) => {
      const strs = collectLeafStrings(item);
      return { selo: strs[0] ?? '', description: strs[1] ?? '' };
    });
    return { title, items };
  });
  const evidenceNote =
    (legendNode?.k?.find((c) => typeof c === 'string' && c.startsWith('Base de evidência')) as string) ?? '';

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } =>
      isNodeObj(c) && (/^\d{2}\s*·/.test(c.n) || c.n === 'O que a pesquisa deve esclarecer')
  );

  const nesteCap = findChild(frameTop, 'Neste capítulo');
  const tocLabels = collectLeafStrings(nesteCap).slice(1); // skip "Conteúdo"
  const tocItems = tocLabels.map((lbl, idx) => {
    const targetSub = subsections[idx];
    return {
      id: targetSub ? slugify(targetSub.n) : slugify(lbl),
      label: lbl,
    };
  });

  const ctaText = (sinteseStrings[2] ?? 'Site do bbsia').replace(/^\[|\]$/g, '');

  return (
    <article className="space-y-8">
      <ChapterHero
        revision={revision}
        title={ctxStrings[0] ?? root.n}
        titleColor="blue"
        subtitle={ctxStrings[1] ?? ''}
        subtitleStyle="bold"
        metaLine={ctxStrings[2]}
        metaStyle="muted"
        tocTitle="Conteúdo"
        tocItems={tocItems}
        onJumpToSection={onJumpToSection}
        em30Node={
          <Em30SegundosCard
            title={sinteseStrings[0] ?? 'Do problema público ao próximo passo'}
            selos={[]}
            bulletsText={sinteseStrings[1] ?? ''}
            ctaLabel={ctaText}
            ctaHref="https://bbsia.ibict.br/"
            ctaUppercase
            illustrationSrc="/docs-assets/arara-cap01.png"
            illustrationAlt="Arara 1 - Ideias"
          />
        }
      />

      {legendNode && (
        <LegendMasterCard
          id="como-ler-esta-documentacao"
          title={(legendNode.k?.[0] as string) ?? 'Como ler esta documentação'}
          groups={legendGroups}
          evidenceNote={evidenceNote}
        />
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

      <ChapterNavFooter currentChapterId="cap-01" onNavigate={onNavigate} />
    </article>
  );
};
