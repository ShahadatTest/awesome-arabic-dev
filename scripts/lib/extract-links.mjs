import { stripFencedCode, stripCodeSpans } from './markdown.mjs';

// Inline links: [text](url), [text](<url> "title"), [text](url 'title').
// The destination may contain one level of balanced parentheses, as in
// Wikipedia URLs. Images (![alt](src)) are not links, and links shown
// inside fenced blocks or `code spans` are examples, not entries.
const LINK_RE =
  /(?<!!)\[([^\]]*)\]\(\s*(?:<([^>\s]+)>|((?:[^()\s]|\([^()\s]*\))+))(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;

function allLinks(markdown) {
  const links = [];
  for (const line of stripFencedCode(markdown).split('\n')) {
    for (const m of stripCodeSpans(line).matchAll(LINK_RE)) {
      links.push({ text: m[1], url: m[2] ?? m[3] });
    }
  }
  return links;
}

/** External (http/https) links only, as before. */
export function extractLinks(markdown) {
  return allLinks(markdown).filter((l) => /^https?:/i.test(l.url));
}

export function extractUrls(markdown) {
  return extractLinks(markdown).map((l) => l.url);
}

/** In-page anchor links: [Contents entry](#some-heading). */
export function extractAnchorLinks(markdown) {
  return allLinks(markdown).filter((l) => l.url.startsWith('#'));
}
