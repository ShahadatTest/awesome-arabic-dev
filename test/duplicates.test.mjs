import test from 'node:test';import assert from 'node:assert/strict';
import{normalizeUrl,findDuplicates}from'../scripts/lib/duplicates.mjs';
test('finds duplicates ignoring trailing slash and hash',()=>{assert.equal(normalizeUrl('https://Example.com/#x'),'https://example.com');assert.deepEqual(findDuplicates(['https://a.dev','https://a.dev/','https://b.dev']),['https://a.dev/']);});
test('path case matters, host case and tracking params do not',()=>{
  assert.notEqual(normalizeUrl('https://e.com/PyArabic'),normalizeUrl('https://e.com/pyarabic'));
  assert.equal(normalizeUrl('https://EXAMPLE.com/x/?utm_source=news#top'),'https://example.com/x');
  assert.deepEqual(findDuplicates(['https://e.com/x?a=1&b=2','https://e.com/x?b=2&a=1']),['https://e.com/x?b=2&a=1']);
});
