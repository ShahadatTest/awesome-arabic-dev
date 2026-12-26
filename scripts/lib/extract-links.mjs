export function extractLinks(markdown){const links=[];const re=/\[([^\]]*)\]\((https?:[^)\s]+)[^)]*\)/g;let m;while((m=re.exec(markdown))!==null)links.push({text:m[1],url:m[2]});return links;}
export function extractUrls(markdown){return extractLinks(markdown).map(l=>l.url);}
