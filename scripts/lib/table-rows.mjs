import { stripFencedCode } from './markdown.mjs';

/** Split a table row on unescaped pipes; `\|` is a literal pipe in a cell. */
export function parseTableRow(line) {
  let row = String(line).trim();
  if (!row.startsWith('|')) return null;
  row = row.slice(1);
  if (row.endsWith('|') && !row.endsWith('\\|')) row = row.slice(0, -1);
  const cells = [];
  let cell = '';
  for (let i = 0; i < row.length; i++) {
    if (row[i] === '\\' && row[i + 1] === '|') { cell += '|'; i++; }
    else if (row[i] === '|') { cells.push(cell.trim()); cell = ''; }
    else cell += row[i];
  }
  cells.push(cell.trim());
  return cells;
}

// GFM delimiter cells: one or more hyphens, optional alignment colons.
export function isSeparatorRow(cells) {
  return Array.isArray(cells) && cells.length > 0 && cells.every((c) => /^:?-+:?$/.test(c));
}

export function tableRows(markdown) {
  return stripFencedCode(markdown)
    .split('\n')
    .map(parseTableRow)
    .filter((r) => r && !isSeparatorRow(r));
}
