#!/usr/bin/env node
// Validates README.md: https links, contents vs headings, a link in
// every table row, and no duplicate entries within a section.
// Usage: node scripts/validate.mjs [path-to-readme]
import { readFileSync } from 'node:fs';
import { validateList } from './lib/validate-list.mjs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node scripts/validate.mjs [path-to-readme]');
  process.exit(0);
}
if (args.length > 1 || args.some((a) => a.startsWith('-'))) {
  console.error('Usage: node scripts/validate.mjs [path-to-readme]');
  process.exit(2);
}
const path = args[0] ?? 'README.md';
let markdown;
try {
  markdown = readFileSync(path, 'utf8');
} catch (err) {
  console.error(`error: cannot read ${path}: ${err.code ?? err.message}`);
  process.exit(2);
}
const result = validateList(markdown);
for (const w of result.warnings) console.warn('warning:', w);
if (!result.ok) {
  for (const e of result.errors) console.error('error:', e);
  console.error(`FAILED: ${result.errors.length} error(s) in ${path}`);
  process.exit(1);
}
console.log('OK:', result.linkCount, 'links checked in', path);
