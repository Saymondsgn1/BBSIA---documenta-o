import React from 'react';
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
  ChapterNavFooter,
} from '../components/DocsBlocks.tsx';
import { ScreenMockupFigure } from '../components/DocsSpecialBlocks.tsx';
import { ChapterSectionBody } from '../components/ChapterSectionBody.tsx';

interface ChapterPageProps {
  onNavigate: (chapterId: string, sectionId?: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

const RECURSOS_IMG_BY_NAME: Record<string, string> = {
  'Consultar e refinar': '/docs-assets/cap03-recursos-barra.png',
  'Comparar um resultado': '/docs-assets/cap03-recursos-cartao.png',
  'Examinar a ficha': '/docs-assets/cap03-recursos-ficha.png',
};

export const Chapter03Page: React.FC<ChapterPageProps> = ({
  onNavigate,
  onJumpToSection,
}) => {
  const root = ch3Raw as { n: string; k: DocNode[] };
  const revision = root.k[0] as string;
  const aberturaWrap = findChild(root, 'Abertura, legenda e índice');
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

  const recursosNode = findChild(root, 'Recursos · da consulta à ficha');
  const recursosTitle = typeof recursosNode?.k?.[0] === 'string' ? recursosNode.k[0] : '';
  const recursosLead = typeof recursosNode?.k?.[1] === 'string' ? recursosNode.k[1] : '';
  const recursosTopCard = findChild(recursosNode, 'Consultar e refinar');
  const recursosBottomWrap = findChild(recursosNode, 'Comparar e consultar');
  const recursosBottomCards = (recursosBottomWrap?.k ?? []).filter((c) => isNodeObj(c));

  const tocItems = tocLabels.map((lbl, idx) => ({
    id: subsections[idx] ? slugify(subsections[idx].n) : slugify(lbl),
    label: lbl,
  }));

  return (
    <article className="space-y-8">
      <ChapterHero
        revision={revision}
        title={abStrings[0] ?? root.n}
        titleColor="dark"
        highlightLine={abStrings[1] ?? ''}
        subtitle={abStrings[2] ?? ''}
        subtitleStyle="medium"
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
          ) : (
            <EditorialLegendBar items={legendItems} />
          )
        }
      />

      <div>
        {subsections.map((sub) => (
          <React.Fragment key={sub.n}>
            <ChapterSectionBody
              sectionNode={sub}
              sectionId={slugify(sub.n)}
            />
            {sub.n.startsWith('04') && recursosNode && (
              <section
                id="recursos-da-consulta-a-ficha"
                className="scroll-mt-[96px] py-8 border-b border-[#DFE1E2] space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="font-rawline font-bold text-[22px] sm:text-[24px] leading-[1.3] text-[#071D41]">
                    {recursosTitle}
                  </h3>
                  {recursosLead && (
                    <p className="font-rawline font-medium text-[15px] sm:text-[16px] leading-[24px] text-[#3D4551]">
                      {recursosLead}
                    </p>
                  )}
                </div>
                {recursosTopCard && (
                  <ScreenMockupFigure
                    title={collectLeafStrings(recursosTopCard)[0] ?? recursosTopCard.n}
                    caption="Recorte do protótipo BBSIA · Recursos"
                    src={RECURSOS_IMG_BY_NAME[recursosTopCard.n] ?? '/docs-assets/cap03-recursos-barra.png'}
                  />
                )}
                {recursosBottomCards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {recursosBottomCards.map((card, idx) => (
                      <ScreenMockupFigure
                        key={idx}
                        title={collectLeafStrings(card)[0] ?? card.n}
                        caption="Recorte do protótipo BBSIA · Recursos"
                        src={RECURSOS_IMG_BY_NAME[card.n] ?? '/docs-assets/cap03-recursos-cartao.png'}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}
          </React.Fragment>
        ))}
      </div>

      <ChapterNavFooter currentChapterId="cap-03" onNavigate={onNavigate} />
    </article>
  );
};
