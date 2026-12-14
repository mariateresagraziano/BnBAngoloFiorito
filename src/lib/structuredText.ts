// Testi lunghi di DatoCMS (Structured Text): titoli delle sezioni e relative ancore.
import { slug } from 'github-slugger';
import { isHeading, isSpan, type Document, type Heading, type Node } from 'datocms-structured-text-utils';

const plainText = (node: Node): string =>
  isSpan(node) ? node.value : 'children' in node ? (node.children as Node[]).map(plainText).join('') : '';

/** Ancora del titolo, es. "Termini di Cancellazione" → "termini-di-cancellazione" */
export const headingSlug = (heading: Heading) => slug(plainText(heading));

/** Titoli delle sezioni, per l'indice della pagina */
export const getHeadings = ({ document }: Document) =>
  document.children.filter(isHeading).map((heading) => ({ text: plainText(heading), slug: headingSlug(heading) }));
