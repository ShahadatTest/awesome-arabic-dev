import test from 'node:test';import assert from 'node:assert/strict';
import{extractLinks,extractUrls,extractAnchorLinks}from'../scripts/lib/extract-links.mjs';
test('extracts markdown links',()=>{const md='- [Paymob](https://paymob.com) — payments\n- [x](#anchor)';assert.deepEqual(extractUrls(md),['https://paymob.com']);assert.equal(extractLinks(md)[0].text,'Paymob');});
test('angle-bracket destinations, titles and balanced parens',()=>{
  const md='[a](<https://e.com/x> "Title") [b](https://e.com/y \'T\') [c](https://en.wikipedia.org/wiki/A_(b))';
  assert.deepEqual(extractUrls(md),['https://e.com/x','https://e.com/y','https://en.wikipedia.org/wiki/A_(b)']);
});
test('images and code examples are not links',()=>{
  const md='![badge](https://img.example.com/b.svg)\n`[x](http://example.com)`\n```\n[y](http://example.com)\n```\n[z](https://example.com)';
  assert.deepEqual(extractUrls(md),['https://example.com']);
});
test('anchor links are available separately',()=>{
  const md='- [RTL & Bidi](#rtl--bidi)\n- [Paymob](https://paymob.com)';
  assert.deepEqual(extractAnchorLinks(md),[{text:'RTL & Bidi',url:'#rtl--bidi'}]);
});
