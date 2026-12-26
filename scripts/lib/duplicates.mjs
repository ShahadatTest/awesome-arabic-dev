export function normalizeUrl(url){try{const u=new URL(url);u.hash='';return u.toString().replace(/\/$/,'').toLowerCase();}catch{return String(url).trim().toLowerCase();}}
export function findDuplicates(urls){const seen=new Map();const dupes=[];for(const url of urls){const key=normalizeUrl(url);if(seen.has(key))dupes.push(url);else seen.set(key,url);}return dupes;}
