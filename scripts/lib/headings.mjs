import { stripFencedCode } from './markdown.mjs';

// Rendered heading text: link/image markup, code ticks and HTML tags do
// not contribute to the GitHub anchor, only their visible text does.
function plainText(text) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .trim();
}

export function extractHeadings(markdown) {
  const out = [];
  for (const line of stripFencedCode(markdown).split('\n')) {
    // Up to 3 leading spaces; 4+ is an indented code block. A closing
    // run of '#'s only counts when preceded by a space ("## C#" is "C#").
    const m = /^ {0,3}(#{1,6})(?:\s+(.*?))?\s*$/.exec(line);
    if (!m || m[2] === undefined) continue;
    const text = plainText(m[2].replace(/\s+#+\s*$/, ''));
    if (text) out.push({ level: m[1].length, text });
  }
  return out;
}

export function sectionHeadings(markdown) {
  return extractHeadings(markdown).filter((h) => h.level === 2).map((h) => h.text);
}
