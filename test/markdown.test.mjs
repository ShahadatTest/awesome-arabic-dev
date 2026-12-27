import test from 'node:test';import assert from 'node:assert/strict';
import{stripFencedCode,stripCodeSpans}from'../scripts/lib/markdown.mjs';
test('stripFencedCode blanks fences but keeps line count',()=>{
  const md='a\n```\n## hidden\n```\nb';
  assert.deepEqual(stripFencedCode(md).split('\n'),['a','','','','b']);
  assert.equal(stripFencedCode('~~~\nx\n~~~\ny').split('\n')[3],'y');
});
test('stripCodeSpans blanks spans preserving length',()=>{
  const line='see `[x](http://e.com)` and [y](https://e.com)';
  const stripped=stripCodeSpans(line);
  assert.equal(stripped.length,line.length);
  assert.ok(!stripped.includes('http://'));
  assert.ok(stripped.includes('https://'));
});
