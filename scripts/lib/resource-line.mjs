import { stripFencedCode } from './markdown.mjs';

// - [Name](https://…) — description   (also *, +, angle-bracket
// destinations, optional "title", and ':' as the separator)
const RE =
  /^[-*+]\s+\[([^\]]+)\]\(\s*(?:<(https?:[^>\s]+)>|(https?:(?:[^()\s]|\([^()\s]*\))+))(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)\s*(?:[—–:-]\s*(.*))?$/;

export function parseResourceLine(line) {
  const m = RE.exec(String(line).trim());
  if (!m) return null;
  return { name: m[1].trim(), url: m[2] ?? m[3], description: (m[4] ?? '').trim() };
}

export function resourceLines(markdown) {
  return stripFencedCode(markdown).split('\n').map(parseResourceLine).filter(Boolean);
}
