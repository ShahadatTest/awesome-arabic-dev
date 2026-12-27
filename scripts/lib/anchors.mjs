// GitHub heading anchors: lowercase, drop punctuation (but keep '-' and
// '_'), then turn every space into a hyphen. "RTL & Bidi" therefore
// becomes "rtl--bidi" (the '&' vanishes, both surrounding spaces stay),
// which is what the README table of contents already links to.
export function slugifyHeading(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, '')
    .replace(/ /g, '-');
}

export function headingAnchors(headings) {
  const counts = new Map();
  return headings.map((h) => {
    const base = slugifyHeading(h.text ?? h);
    const n = counts.get(base) ?? 0;
    counts.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  });
}
