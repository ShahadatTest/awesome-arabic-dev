import test from 'node:test';import assert from 'node:assert/strict';
import{extractHeadings,sectionHeadings}from'../scripts/lib/headings.mjs';
test('extracts headings by level',()=>{const md='# Title\n## Payments\n### Egypt\ntext';assert.equal(extractHeadings(md).length,3);assert.deepEqual(sectionHeadings(md),['Payments']);});
test('ignores headings inside fenced code blocks',()=>{
  const md='# Real\n\n```markdown\n## Example only\n```\n\n## Also real\n~~~\n## Tilde example\n~~~';
  assert.deepEqual(sectionHeadings(md),['Also real']);
});
test('closing hashes need a space; markup is stripped to visible text',()=>{
  const md='## C#\n## Payments ##\n## [Docs](https://example.com) & `code`\n    ## indented code';
  assert.deepEqual(sectionHeadings(md),['C#','Payments','Docs & code']);
});
