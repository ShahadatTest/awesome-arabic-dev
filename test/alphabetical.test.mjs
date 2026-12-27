import test from 'node:test';import assert from 'node:assert/strict';
import{isAlphabetical,outOfOrder,compareNames}from'../scripts/lib/alphabetical.mjs';
test('detects out-of-order entries',()=>{assert.equal(isAlphabetical(['Cairo','Dubai','Riyadh']),true);assert.deepEqual(outOfOrder(['Dubai','Cairo']),[{before:'Dubai',after:'Cairo',index:1}]);});
test('compares numbers numerically and ignores leading punctuation',()=>{
  assert.equal(isAlphabetical(['2 tools','10 tools']),true);
  assert.ok(compareNames('@apple','banana')<0);
  assert.equal(isAlphabetical(['apple','Banana','cherry']),true);
});
