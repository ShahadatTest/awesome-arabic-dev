import test from 'node:test';import assert from 'node:assert/strict';
import{extractLinks,extractUrls}from'../scripts/lib/extract-links.mjs';
test('extracts markdown links',()=>{const md='- [Paymob](https://paymob.com) — payments\n- [x](#anchor)';assert.deepEqual(extractUrls(md),['https://paymob.com']);assert.equal(extractLinks(md)[0].text,'Paymob');});
