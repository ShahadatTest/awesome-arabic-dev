import test from 'node:test';import assert from 'node:assert/strict';
import{readFileSync}from'node:fs';
import{validateList}from'../scripts/lib/validate-list.mjs';

const valid=`# List

## Contents

- [Tools](#tools)
- [Fonts & Typography](#fonts--typography)

## Tools

| Resource | What it does |
|---|---|
| [tool](https://example.com/tool) | Does a thing |

## Fonts & Typography

| Font | Link |
|---|---|
| Cairo | [Google Fonts](https://fonts.google.com/specimen/Cairo) |
| Amiri | [Google Fonts](https://fonts.google.com/specimen/Amiri) |

## Contributing

See [guide](CONTRIBUTING.md).
`;

test('a well-formed list passes, repeated last-cell labels included',()=>{
  assert.deepEqual(validateList(valid).errors,[]);
});
test('the real README passes its own check',()=>{
  const md=readFileSync(new URL('../README.md',import.meta.url),'utf8');
  assert.deepEqual(validateList(md).errors,[]);
});
test('reports insecure links and same-section duplicates as errors',()=>{
  const bad=validateList(valid.replace('https://example.com/tool','http://example.com/tool'));
  assert.equal(bad.ok,false);
  assert.ok(bad.errors.some(e=>e.includes('not https')));
  const dup=validateList(valid.replace('| [tool](https://example.com/tool) | Does a thing |',
    '| [tool](https://example.com/tool) | Does a thing |\n| [tool2](https://EXAMPLE.com/tool/) | Same |'));
  assert.ok(dup.errors.some(e=>e.includes('duplicate link in "Tools"')));
});
test('cross-listing in another section is only a warning',()=>{
  const md=valid.replace('| Cairo |','| [tool](https://example.com/tool) | [Google Fonts](https://fonts.google.com/specimen/Tajawal) |\n| Cairo |');
  const result=validateList(md);
  assert.deepEqual(result.errors,[]);
  assert.ok(result.warnings.some(w=>w.includes('cross-listed')));
});
test('contents must list every category, in order, with real anchors',()=>{
  assert.ok(validateList(valid.replace('- [Tools](#tools)\n','')).errors
    .some(e=>e.includes('missing from Contents')));
  assert.ok(validateList(valid.replace('- [Tools](#tools)\n- [Fonts & Typography](#fonts--typography)',
    '- [Fonts & Typography](#fonts--typography)\n- [Tools](#tools)')).errors
    .some(e=>e.includes('Contents order')));
  assert.ok(validateList(valid.replace('(#tools)','(#toolz)')).errors
    .some(e=>e.includes('broken anchor')));
});
test('table rows need a link, full cells and the header column count',()=>{
  assert.ok(validateList(valid.replace('[tool](https://example.com/tool)','tool')).errors
    .some(e=>e.includes('without a link')));
  assert.ok(validateList(valid.replace('| Does a thing |','|  |')).errors
    .some(e=>e.includes('empty cell')));
  assert.ok(validateList(valid.replace('| Does a thing |','| Does a thing | extra |')).errors
    .some(e=>e.includes('expected 2')));
});
test('empty categories, duplicate names and generic link text fail',()=>{
  assert.ok(validateList(valid.replace('| [tool](https://example.com/tool) | Does a thing |\n','')).errors
    .some(e=>e.includes('has no resources')));
  assert.ok(validateList(valid.replace('| [tool](https://example.com/tool) | Does a thing |',
    '| [tool](https://example.com/tool) | Does a thing |\n| [Tool](https://example.com/other) | Other |')).errors
    .some(e=>e.includes('duplicate resource name')));
  assert.ok(validateList(valid.replace('[tool]','[here]')).errors
    .some(e=>e.includes('does not name the resource')));
});
test('alphabetical order is opt-in',()=>{
  const md=valid.replace('| [tool](https://example.com/tool) | Does a thing |',
    '| [zeta](https://example.com/z) | Z |\n| [alpha](https://example.com/a) | A |');
  assert.deepEqual(validateList(md).warnings.filter(w=>w.includes('alphabetical')),[]);
  assert.ok(validateList(md,{checkAlphabetical:true}).warnings
    .some(w=>w.includes('not alphabetical')));
});
