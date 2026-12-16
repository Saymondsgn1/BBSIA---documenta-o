export type DocNode = string | { n: string; k?: DocNode[]; img?: string; mockup?: string; w?: number; h?: number };

export function isNodeObj(x: DocNode | undefined): x is { n: string; k?: DocNode[]; img?: string; mockup?: string; w?: number; h?: number } {
  return !!x && typeof x === 'object';
}

export function findChild(node: DocNode | undefined, name: string): { n: string; k?: DocNode[] } | undefined {
  if (!isNodeObj(node) || !Array.isArray(node.k)) return undefined;
  return node.k.find((c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && c.n === name);
}

export function findChildren(node: DocNode | undefined, name: string): { n: string; k?: DocNode[] }[] {
  if (!isNodeObj(node) || !Array.isArray(node.k)) return [];
  return node.k.filter((c): c is { n: string; k?: DocNode[] } => isNodeObj(c) && c.n === name);
}

export function collectLeafStrings(node: DocNode | undefined, out: string[] = []): string[] {
  if (!node) return out;
  if (typeof node === 'string') {
    out.push(node);
    return out;
  }
  if (Array.isArray(node.k)) {
    for (const c of node.k) collectLeafStrings(c, out);
  }
  return out;
}

export function getSelos(node: DocNode | undefined): string[] {
  const s = findChild(node, 'Selos');
  if (!s || !Array.isArray(s.k)) return [];
  return s.k.filter((x): x is string => typeof x === 'string').map((x) => x.replace(/^\[|\]$/g, '').trim());
}

export function parseMatrix(matrixNode: DocNode | undefined): { headers: string[]; rows: string[][] } {
  if (!isNodeObj(matrixNode) || !Array.isArray(matrixNode.k)) return { headers: [], rows: [] };
  const rowNodes = matrixNode.k.filter((c): c is { n: string; k?: DocNode[] } => isNodeObj(c));
  if (rowNodes.length === 0) return { headers: [], rows: [] };
  const headers = collectLeafStrings(rowNodes[0]);
  const rows = rowNodes.slice(1).map((r) => collectLeafStrings(r));
  return { headers, rows };
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function stripNavNumber(str: string): string {
  return str.replace(/^\d+(?:\.\d+)?\s*·\s*/, '');
}
