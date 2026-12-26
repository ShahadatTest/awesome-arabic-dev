import test from 'node:test';import assert from 'node:assert/strict';
import{extractHeadings,sectionHeadings}from'../scripts/lib/headings.mjs';
test('extracts headings by level',()=>{const md='# Title\n## Payments\n### Egypt\ntext';assert.equal(extractHeadings(md).length,3);assert.deepEqual(sectionHeadings(md),['Payments']);});
