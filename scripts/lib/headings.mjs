export function extractHeadings(markdown){const out=[];for(const line of markdown.split('\n')){const m=/^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);if(m)out.push({level:m[1].length,text:m[2].trim()});}return out;}
export function sectionHeadings(markdown){return extractHeadings(markdown).filter(h=>h.level===2).map(h=>h.text);}
