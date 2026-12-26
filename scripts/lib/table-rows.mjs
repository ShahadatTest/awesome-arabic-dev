export function parseTableRow(line){const t=line.trim();if(!t.startsWith('|'))return null;return t.replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>c.trim());}
export function isSeparatorRow(cells){return Array.isArray(cells)&&cells.length>0&&cells.every(c=>/^:?-{3,}:?$/.test(c));}
export function tableRows(markdown){return markdown.split('\n').map(parseTableRow).filter(r=>r&&!isSeparatorRow(r));}
