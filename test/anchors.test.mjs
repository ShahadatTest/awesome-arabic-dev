import test from 'node:test';import assert from 'node:assert/strict';
import{slugifyHeading,headingAnchors}from'../scripts/lib/anchors.mjs';
test('slugifies like GitHub, including Arabic',()=>{assert.equal(slugifyHeading('المدفوعات في مصر'),'المدفوعات-في-مصر');assert.deepEqual(headingAnchors(['Tools','Tools']),['tools','tools-1']);});
test('matches the anchors the README contents actually uses',()=>{
  // '&' and '.' are dropped but their surrounding spaces each become a
  // hyphen, so these are double-hyphen anchors on GitHub.
  assert.equal(slugifyHeading('RTL & Bidi'),'rtl--bidi');
  assert.equal(slugifyHeading('Next.js & JavaScript'),'nextjs--javascript');
  assert.equal(slugifyHeading('Egypt APIs & Payments'),'egypt-apis--payments');
  assert.equal(slugifyHeading('Data, NLP & AI'),'data-nlp--ai');
});
test('keeps underscores and hyphens, drops other punctuation',()=>{
  assert.equal(slugifyHeading('CAMeL_Tools (NLP)'),'camel_tools-nlp');
  assert.equal(slugifyHeading('  Fonts & Typography  '),'fonts--typography');
});
