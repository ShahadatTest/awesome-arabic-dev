// Resource names often start with punctuation or digits ("@scope/pkg",
// "10x tools"); ordering should compare the name itself, with numbers
// compared numerically (2 before 10), case-insensitively.
function sortKey(name) {
  return String(name).trim().replace(/^[^\p{L}\p{N}]+/u, '');
}

export function compareNames(a, b) {
  return sortKey(a).localeCompare(sortKey(b), 'en', { sensitivity: 'base', numeric: true });
}

export function outOfOrder(names) {
  const bad = [];
  for (let i = 1; i < names.length; i++) {
    if (compareNames(names[i - 1], names[i]) > 0) {
      bad.push({ before: names[i - 1], after: names[i], index: i });
    }
  }
  return bad;
}

export function isAlphabetical(names) {
  return outOfOrder(names).length === 0;
}
