import { extractLinks, extractAnchorLinks } from './extract-links.mjs';
import { normalizeUrl } from './duplicates.mjs';
import { insecureLinks } from './https-links.mjs';
import { extractHeadings } from './headings.mjs';
import { headingAnchors } from './anchors.mjs';
import { parseTableRow, isSeparatorRow } from './table-rows.mjs';
import { parseResourceLine } from './resource-line.mjs';
import { stripFencedCode } from './markdown.mjs';
import { outOfOrder } from './alphabetical.mjs';

// Sections that are not resource categories.
const NON_CATEGORY = new Set(['Contents', 'Contributing', 'License']);
const GENERIC_LINK_TEXT = /^(link|here|click here|website|url|)$/i;

/**
 * Validate the list the way CONTRIBUTING.md promises contributors it is
 * checked: https links, a table of contents matching the headings, an
 * https link in every table row, and no duplicate entries within a
 * section (cross-listing in another section is only a warning).
 */
export function validateList(markdown, { checkAlphabetical = false } = {}) {
  const errors = [];
  const warnings = [];
  const links = extractLinks(markdown);
  const urls = links.map((l) => l.url);

  for (const url of insecureLinks(urls)) errors.push(`not https: ${url}`);

  // Every in-page anchor must resolve to a heading (GitHub anchors,
  // including -1/-2 suffixes for repeated headings).
  const headings = extractHeadings(markdown);
  const anchors = headingAnchors(headings);
  const anchorSet = new Set(anchors);
  for (const { url } of extractAnchorLinks(markdown)) {
    if (!anchorSet.has(url.slice(1))) errors.push(`broken anchor: ${url}`);
  }

  const categories = headings
    .map((h, i) => ({ ...h, anchor: anchors[i] }))
    .filter((h) => h.level === 2 && !NON_CATEGORY.has(h.text));

  // Line walk: track the current section, its table shape, its entries.
  const lines = stripFencedCode(markdown).split('\n');
  let section = null;
  let tableColumns = null;
  let previousRow = null;
  const tocAnchors = [];
  const seenInSection = new Map(); // section -> Map(normalized url -> name)
  const namesInSection = new Map(); // section -> Set(lowercase name)
  const firstSectionOf = new Map(); // normalized url -> section
  const linksPerCategory = new Map(categories.map((c) => [c.text, 0]));
  const namesPerCategory = new Map(categories.map((c) => [c.text, []]));

  const registerEntry = (name, url, lineNo) => {
    const key = normalizeUrl(url);
    if (!seenInSection.has(section)) seenInSection.set(section, new Map());
    if (seenInSection.get(section).has(key)) {
      errors.push(`line ${lineNo}: duplicate link in "${section}": ${url}`);
    } else if (firstSectionOf.has(key) && firstSectionOf.get(key) !== section) {
      warnings.push(`duplicate link (cross-listed?): ${url}`);
    }
    seenInSection.get(section).set(key, name);
    if (!firstSectionOf.has(key)) firstSectionOf.set(key, section);
    if (name) {
      if (GENERIC_LINK_TEXT.test(name.trim())) {
        errors.push(`line ${lineNo}: link text "${name}" does not name the resource`);
      }
      if (!namesInSection.has(section)) namesInSection.set(section, new Set());
      const lower = name.trim().toLowerCase();
      if (namesInSection.get(section).has(lower)) {
        errors.push(`line ${lineNo}: duplicate resource name in "${section}": ${name.trim()}`);
      }
      namesInSection.get(section).add(lower);
      if (namesPerCategory.has(section)) namesPerCategory.get(section).push(name.trim());
    }
  };

  lines.forEach((line, i) => {
    const lineNo = i + 1;
    const heading = /^ {0,3}##\s+(.+?)\s*$/.exec(line);
    if (heading) {
      section = heading[1].replace(/\s+#+\s*$/, '');
      tableColumns = null;
      previousRow = null;
      return;
    }

    if (section === 'Contents') {
      for (const { url } of extractAnchorLinks(line)) tocAnchors.push(url.slice(1));
    }
    if (linksPerCategory.has(section)) {
      linksPerCategory.set(section, linksPerCategory.get(section) + extractLinks(line).length);
    }

    const cells = parseTableRow(line);
    if (cells && section && !NON_CATEGORY.has(section)) {
      if (isSeparatorRow(cells)) {
        if (previousRow && cells.length !== previousRow.length) {
          errors.push(`line ${lineNo}: table separator has ${cells.length} columns, header has ${previousRow.length}`);
        }
        tableColumns = previousRow?.length ?? cells.length;
      } else if (tableColumns !== null) {
        if (cells.length !== tableColumns) {
          errors.push(`line ${lineNo}: table row has ${cells.length} cells, expected ${tableColumns}`);
        }
        if (cells.some((c) => c === '')) errors.push(`line ${lineNo}: empty cell in table row`);
        const rowLinks = extractLinks(line);
        if (rowLinks.length === 0) {
          errors.push(`line ${lineNo}: table row without a link`);
        }
        for (const link of rowLinks) {
          // Only a first-cell link names the resource; a repeated
          // last-cell label (fonts: "Google Fonts") is fine.
          const name = cells[0].includes(`[${link.text}]`) ? link.text : '';
          registerEntry(name, link.url, lineNo);
        }
      }
      previousRow = cells;
      return;
    }
    if (!cells) { tableColumns = null; previousRow = null; }

    const resource = parseResourceLine(line);
    if (resource && section && !NON_CATEGORY.has(section)) {
      if (!resource.description) warnings.push(`missing description: ${resource.name}`);
      registerEntry(resource.name, resource.url, lineNo);
    }
  });

  // Table of contents: every category listed, in heading order.
  if (headings.some((h) => h.level === 2 && h.text === 'Contents')) {
    for (const cat of categories) {
      if (!tocAnchors.includes(cat.anchor)) {
        errors.push(`category "${cat.text}" is missing from Contents`);
      }
    }
    const expected = categories.map((c) => c.anchor);
    const listed = tocAnchors.filter((a) => expected.includes(a));
    if (listed.length === expected.length && listed.some((a, i) => a !== expected[i])) {
      errors.push('Contents order does not match heading order');
    }
  } else if (categories.length > 0) {
    warnings.push('no "## Contents" section');
  }

  for (const cat of categories) {
    if (!linksPerCategory.get(cat.text)) {
      errors.push(`category "${cat.text}" has no resources`);
    }
    if (checkAlphabetical) {
      for (const bad of outOfOrder(namesPerCategory.get(cat.text))) {
        warnings.push(`"${cat.text}" is not alphabetical: "${bad.after}" after "${bad.before}"`);
      }
    }
  }

  return { ok: errors.length === 0, errors, warnings, linkCount: urls.length };
}
