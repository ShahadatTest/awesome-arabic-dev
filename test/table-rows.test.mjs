import test from 'node:test';import assert from 'node:assert/strict';
import{parseTableRow,isSeparatorRow,tableRows}from'../scripts/lib/table-rows.mjs';
test('parses rows and skips separators',()=>{assert.deepEqual(parseTableRow('| A | B |'),['A','B']);assert.equal(isSeparatorRow(['---',':---:']),true);assert.equal(tableRows('| A |\n| --- |\n| 1 |').length,2);});
test('escaped pipes stay inside the cell',()=>{
  assert.deepEqual(parseTableRow('| tool | does a \\| b thing | JS |'),['tool','does a | b thing','JS']);
  assert.deepEqual(parseTableRow('| a | b \\|'),['a','b |']);
  assert.equal(isSeparatorRow(['-','-']),true);
  assert.equal(tableRows('```\n| example |\n```\n| real |').length,1);
});
