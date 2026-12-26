import test from 'node:test';import assert from 'node:assert/strict';
import{normalizeUrl,findDuplicates}from'../scripts/lib/duplicates.mjs';
test('finds duplicates ignoring trailing slash and hash',()=>{assert.equal(normalizeUrl('https://Example.com/#x'),'https://example.com');assert.deepEqual(findDuplicates(['https://a.dev','https://a.dev/','https://b.dev']),['https://a.dev/']);});
