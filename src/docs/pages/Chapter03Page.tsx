import React from 'react';
import { Search } from 'lucide-react';
import ch3Raw from '../data/ch3.json';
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
  SubsectionHeader,
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';
import { ExampleShowcaseCard } from '../components/ExampleShowcaseCard.tsx';
import {
  BarraBuscaFiltrosExample,
  CardRecursoLibreSignExample,
  FichaRecursoLibreSignExample,
} from '../components/LiveComponentExamples.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

export const Chapter03Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = ch3Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const aberturaWrap = findChild(root, 'Abertura e índice') ?? findChild(root, 'Abertura, legenda e índice');
  const abertura = findChild(aberturaWrap, 'Abertura');
  const abStrings = collectLeafStrings(abertura);

  const em30 = findChild(aberturaWrap, 'Em 30 segundos');
  const em30Strings = collectLeafStrings(em30);

  const legendaEd = findChild(aberturaWrap, 'Legenda editorial');
  const legendItems = (legendaEd?.k ?? [])
    .filter((x) => isNodeObj(x))
    .map((x) => {
      const s = collectLeafStrings(x);
      return { label: s[0] ?? x.n, desc: s[1] ?? '' };
    });

  const indiceVisual = findChild(aberturaWrap, 'Índice visual');
  const tocLabels = collectLeafStrings(indiceVisual).slice(1);

  const subsections = root.k.filter(
    (c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && /^\d{2}\s*·/.test(c.n)
  );

  const tocItems = tocLabels.map((lbl, idx) => ({
    id: subsections[idx] ? slugify(subsections[idx].n) : slugify(lbl),
    label: lbl,
  }));

  return (
    <article className="space-y-8">
      <ChapterHero
        icon={<Search className="w-6 h-6" />}
        eyebrow="BUSCA, CATÁLOGO E DETALHES"
        revision={revision}
        title={abStrings[0] ?? root.n}
        highlightLine={abStrings[1] ?? ''}
        subtitle={abStrings[2] ?? ''}
        araraSrc="/docs-assets/arara-cap03.png"
        araraAlt="Arara 3"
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
        {subsections.map((sub) => {
          if (sub.n === '03 · Da consulta à ficha de um recurso') {
            const recursosTitle = sub.n;
            const recursosLead = typeof sub.k?.[1] === 'string' ? sub.k[1] : '';
            const recursosTopCard = findChild(sub, 'Consultar e refinar');
            const recursosBottomWrap = findChild(sub, 'Comparar e consultar');
            const recursosBottomCards = (recursosBottomWrap?.k ?? []).filter((c) => isNodeObj(c));
            return (
              <section
                key={sub.n}
                className="py-8 border-b border-[#DFE1E2] space-y-6"
              >
                <SubsectionHeader
                  id={slugify(sub.n)}
                  title={recursosTitle}
                  lead={recursosLead}
                />
                {recursosTopCard && (
                  <ExampleShowcaseCard
                    title={collectLeafStrings(recursosTopCard)[0] ?? recursosTopCard.n}
                  >
                    <BarraBuscaFiltrosExample />
                  </ExampleShowcaseCard>
                )}
                {recursosBottomCards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                    {recursosBottomCards.map((card, idx) => {
                      const cardTitle = collectLeafStrings(card)[0] ?? card.n;
                      const isFicha = card.n === 'Examinar a ficha';
                      return (
                        <ExampleShowcaseCard
                          key={idx}
                          title={cardTitle}
                          centered={!isFicha}
                        >
                          {isFicha ? (
                            <FichaRecursoLibreSignExample />
                          ) : (
                            <CardRecursoLibreSignExample />
                          )}
                        </ExampleShowcaseCard>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          }

          return (
            <ChapterSectionBody
              key={sub.n}
              sectionNode={sub}
              sectionId={slugify(sub.n)}
            />
          );
        })}
      </div>

      <ChapterNavFooter currentChapterId="cap-03" onNavigate={onNavigate} />
    </article>
  );
};
