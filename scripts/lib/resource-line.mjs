const RE=/^[-*]\s+\[([^\]]+)\]\((https?:[^)\s]+)\)\s*(?:[—–-]\s*(.*))?$/;
export function parseResourceLine(line){const m=RE.exec(line.trim());if(!m)return null;return{name:m[1].trim(),url:m[2],description:(m[3]??'').trim()};}
export function resourceLines(markdown){return markdown.split('\n').map(parseResourceLine).filter(Boolean);}
