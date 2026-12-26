export function compareNames(a,b){return String(a).localeCompare(String(b),'en',{sensitivity:'base'});}
export function outOfOrder(names){const bad=[];for(let i=1;i<names.length;i++)if(compareNames(names[i-1],names[i])>0)bad.push({before:names[i-1],after:names[i]});return bad;}
export function isAlphabetical(names){return outOfOrder(names).length===0;}
