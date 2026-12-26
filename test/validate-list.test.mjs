import test from 'node:test';import assert from 'node:assert/strict';
import{validateList}from'../scripts/lib/validate-list.mjs';
test('reports insecure and duplicate links',()=>{const bad=validateList('- [A](http://a.dev) — x\n- [B](https://b.dev) — y\n- [B2](https://b.dev/) — z');assert.equal(bad.ok,false);assert.equal(bad.errors.length,1);assert.equal(bad.warnings.length,1);const good=validateList('- [A](https://a.dev) — x');assert.equal(good.ok,true);assert.equal(good.linkCount,1);});
