export function filterCatalog(catalog,{query='',group='All'}={}){
 const terms=String(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
 return catalog.filter(c=>(group==='All'||c.group===group)&&terms.every(t=>[c.title,c.group,...c.components,...c.files,c.status].join(' ').toLowerCase().includes(t)));
}
export function findStudio(catalog,id){return catalog.find(c=>c.id===id)||catalog[0]}
export function availableFiles(studio){return [studio.preview,...studio.files]}
