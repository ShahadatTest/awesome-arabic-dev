import test from 'node:test';import assert from 'node:assert/strict';
import{isHttps,insecureLinks}from'../scripts/lib/https-links.mjs';
test('flags non-https links',()=>{assert.equal(isHttps('https://a.dev'),true);assert.deepEqual(insecureLinks(['https://a.dev','http://b.dev','junk']),['http://b.dev','junk']);});
