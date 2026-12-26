import test from 'node:test';import assert from 'node:assert/strict';
import{isAlphabetical,outOfOrder}from'../scripts/lib/alphabetical.mjs';
test('detects out-of-order entries',()=>{assert.equal(isAlphabetical(['Cairo','Dubai','Riyadh']),true);assert.deepEqual(outOfOrder(['Dubai','Cairo']),[{before:'Dubai',after:'Cairo'}]);});
