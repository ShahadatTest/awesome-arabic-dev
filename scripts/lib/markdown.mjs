// Shared markdown preprocessing: fenced code blocks and inline code spans
// contain examples, not list entries, so validators must not scan them.

/** Replace fenced code block lines with blanks, keeping line numbers. */
export function stripFencedCode(markdown) {
  const out = [];
  let fence = null; // '`' or '~' while inside a fence
  for (const line of String(markdown).split('\n')) {
    const m = /^ {0,3}(`{3,}|~{3,})/.exec(line);
    if (m) {
      if (fence === null) fence = m[1][0];
      else if (m[1][0] === fence) fence = null;
      out.push('');
    } else {
      out.push(fence === null ? line : '');
    }
  }
  return out.join('\n');
}

/** Blank inline code spans (`...`, ``...``) preserving length/positions. */
export function stripCodeSpans(line) {
  return String(line).replace(/(`+)(?:(?!\1).)*\1/g, (span) => ' '.repeat(span.length));
}
