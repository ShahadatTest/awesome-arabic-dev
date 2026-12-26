export function isHttps(url){try{return new URL(url).protocol==='https:';}catch{return false;}}
export function insecureLinks(urls){return urls.filter(u=>!isHttps(u));}
