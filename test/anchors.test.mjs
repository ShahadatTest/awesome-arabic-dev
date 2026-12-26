import test from 'node:test';import assert from 'node:assert/strict';
import{slugifyHeading,headingAnchors}from'../scripts/lib/anchors.mjs';
test('slugifies like GitHub, including Arabic',()=>{assert.equal(slugifyHeading('Egypt & Gulf APIs'),'egypt-gulf-apis');assert.equal(slugifyHeading('المدفوعات في مصر'),'المدفوعات-في-مصر');assert.deepEqual(headingAnchors(['Tools','Tools']),['tools','tools-1']);});
