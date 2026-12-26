import{extractUrls}from'./extract-links.mjs';
import{findDuplicates}from'./duplicates.mjs';
import{insecureLinks}from'./https-links.mjs';
import{resourceLines}from'./resource-line.mjs';
export function validateList(markdown){const urls=extractUrls(markdown);const errors=[];for(const url of insecureLinks(urls))errors.push('not https: '+url);for(const url of findDuplicates(urls))errors.push('duplicate link: '+url);const warnings=resourceLines(markdown).filter(r=>!r.description).map(r=>'missing description: '+r.name);return{ok:errors.length===0,errors,warnings,linkCount:urls.length};}
