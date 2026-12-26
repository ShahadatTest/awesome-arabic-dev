#!/usr/bin/env node
// Validates README.md: every link must be HTTPS and appear only once.
// Usage: node scripts/validate.mjs [path-to-readme]
import{readFileSync}from'node:fs';
import{validateList}from'./lib/validate-list.mjs';
const path=process.argv[2]??'README.md';
const result=validateList(readFileSync(path,'utf8'));
for(const w of result.warnings)console.warn('warning:',w);
if(!result.ok){for(const e of result.errors)console.error('error:',e);process.exit(1);}
console.log('OK:',result.linkCount,'links checked in',path);
