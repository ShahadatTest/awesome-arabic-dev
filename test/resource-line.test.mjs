import test from 'node:test';import assert from 'node:assert/strict';
import{parseResourceLine,resourceLines}from'../scripts/lib/resource-line.mjs';
test('parses name, url, and description',()=>{assert.deepEqual(parseResourceLine('- [Moyasar](https://moyasar.com) — Saudi payments'),{name:'Moyasar',url:'https://moyasar.com',description:'Saudi payments'});assert.equal(parseResourceLine('plain text'),null);assert.equal(resourceLines('- [A](https://a.dev)').length,1);});
