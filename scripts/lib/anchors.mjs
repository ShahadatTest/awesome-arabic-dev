export function slugifyHeading(text){return String(text).trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,'').replace(/\s+/g,'-');}
export function headingAnchors(headings){const counts=new Map();return headings.map(h=>{const base=slugifyHeading(h.text??h);const n=counts.get(base)??0;counts.set(base,n+1);return n===0?base:base+'-'+n;});}
