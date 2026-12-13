// Presentation only. The application supplies ranks, points, identity and permissions.
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
const number=n=>typeof n==='number'&&Number.isFinite(n);
const fmt=n=>number(n)?n.toLocaleString('en-US'):'—';
const bounded=(n,min,max,f)=>number(n)?Math.max(min,Math.min(max,n)):f;
const reduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const button=(label,action)=>{const b=el('button','',label);b.type='button';b.onclick=action;return b};
const initials=s=>String(s??'').trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]||'').join('').toUpperCase()||'?';
const accent=n=>['gold','blue','green','red','violet','neutral'].includes(n)?n:'neutral';
function validateRows(rows){if(!Array.isArray(rows))throw Error('Expected rows');const ids=new Set();for(const r of rows){if(!r||typeof r.id!=='string'||!r.id||ids.has(r.id))throw Error('Rows require unique nonempty IDs');ids.add(r.id)}return rows}
export function createScoreDisplay({label='Score',value=0,format=fmt,appearance='mechanical',duration=600,motion=true}={}){
 const element=el('div','bw-score'),title=el('div','bw-kicker',label),valueNode=el('div','bw-score-value'),read=el('span','bw-sr');element.dataset.appearance=appearance;valueNode.setAttribute('aria-hidden','true');element.append(title,valueNode,read);
 let shown=number(value)?value:0,target=value,frame=null,rev=0;const mq=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 function paint(v){shown=v;valueNode.textContent=format(v)}function settle(){rev++;if(frame!==null)cancelAnimationFrame(frame);frame=null;paint(target)}
 function update(next,{animate=motion,ms=duration}={}){target=next;read.textContent=format(next);rev++;const id=rev;if(frame!==null)cancelAnimationFrame(frame);frame=null;const from=shown;ms=bounded(ms,0,1800,600);if(!animate||reduced()||!ms||!number(from)||!number(next)){paint(next);return}const start=performance.now();function tick(now){if(id!==rev)return;const p=Math.min(1,Math.max(0,(now-start)/ms)),v=from+(next-from)*(1-Math.pow(1-p,3));paint(p===1?next:Number.isInteger(from)&&Number.isInteger(next)?Math.round(v):v);if(p<1)frame=requestAnimationFrame(tick);else frame=null}frame=requestAnimationFrame(tick)}
 const preference=()=>{if(reduced())settle()};mq?.addEventListener?.('change',preference);update(value,{animate:false});return{element,update,settle,dispose(){settle();mq?.removeEventListener?.('change',preference)}}
}
export function createPlayerCard(initial={}){
 const element=el('article','bw-player'),avatar=el('div','bw-avatar'),copy=el('div','bw-player-copy'),name=el('strong'),detail=el('div','bw-muted'),state=el('span','bw-player-state'),score=el('div','bw-player-score'),num=el('strong'),unit=el('div','bw-muted');avatar.setAttribute('aria-hidden','true');copy.append(name,detail,state);score.append(num,unit);element.append(avatar,copy,score);let p={};
 function update(patch){p={...p,...patch};element.dataset.accent=accent(p.accent);avatar.textContent=initials(p.name);name.textContent=p.name??'Player';detail.textContent=p.detail??'';state.textContent=p.status??'';state.hidden=!p.status;num.textContent=fmt(p.score);unit.textContent=p.unit??'points';score.hidden=p.score===undefined}
 update(initial);return{element,update};
}
export function createLeaderboard({rows=[],label='Leaderboard',unit='points',motion=true}={}){
 const element=el('section','bw-board'),heading=el('h3','',label),list=el('ol','bw-rank-list'),empty=el('p','bw-muted','No entries yet.');list.setAttribute('aria-label',label);element.append(heading,list,empty);const entries=new Map(),animations=new Map();
 function cancel(){for(const a of animations.values())a.cancel();animations.clear()}
 function update(data,{animate=motion}={}){validateRows(data);const before=new Map([...entries].map(([id,o])=>[id,o.row.getBoundingClientRect()]));cancel();const ids=new Set(data.map(r=>r.id));for(const [id,o] of entries)if(!ids.has(id)){o.row.remove();entries.delete(id)}
  for(const r of data){let o=entries.get(r.id);if(!o){const row=el('li','bw-rank'),rank=el('span','bw-rank-number'),player=el('div','bw-rank-player'),name=el('strong'),detail=el('span','bw-muted'),delta=el('span','bw-rank-change'),points=el('div','bw-rank-score');player.append(name,detail);row.append(rank,player,delta,points);o={row,rank,name,detail,delta,points};entries.set(r.id,o)}
   o.row.dataset.accent=accent(r.accent);o.rank.textContent=fmt(r.rank);o.rank.setAttribute('aria-label','Rank '+fmt(r.rank));o.name.textContent=r.name??'Player';o.detail.textContent=r.detail??'';o.points.textContent=fmt(r.score)+' '+unit;const change=number(r.change)?r.change:0;o.delta.textContent=change>0?'↑ '+change:change<0?'↓ '+Math.abs(change):'—';o.delta.setAttribute('aria-label',change>0?'Up '+change+' places':change<0?'Down '+Math.abs(change)+' places':'Rank unchanged');list.append(o.row)
  }
  empty.hidden=data.length>0;list.hidden=!data.length;
  if(animate&&!reduced())for(const r of data){const row=entries.get(r.id).row,prev=before.get(r.id);if(!prev||!row.animate)continue;const dy=prev.top-row.getBoundingClientRect().top;if(Math.abs(dy)<1)continue;const a=row.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY(0)'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});animations.set(r.id,a);a.finished.catch(()=>{}).finally(()=>{if(animations.get(r.id)===a)animations.delete(r.id)})}
 }
 update(rows,{animate:false});return{element,update,dispose:cancel};
}
export function createStat({label='Statistic',value=null,unit='',detail='',change=null}={}){
 const element=el('div','bw-stat'),title=el('div','bw-kicker',label),read=el('div','bw-stat-value'),sub=el('div','bw-muted'),trend=el('div','bw-stat-change');element.append(title,read,sub,trend);let p={label,value,unit,detail,change};
 function update(patch={}){p={...p,...patch};title.textContent=p.label;read.textContent=(typeof p.value==='string'?p.value:fmt(p.value))+(p.unit?' '+p.unit:'');sub.textContent=p.detail;trend.textContent=p.change??'';trend.hidden=!p.change}update();return{element,update};
}
export function createDataTable({columns=[],rows=[],label='Data table',sortKey=null,sortDirection='asc',onSort=()=>{}}={}){
 if(!columns.length||new Set(columns.map(c=>c.key)).size!==columns.length)throw Error('Columns require unique keys');
 const element=el('div','bw-table-wrap'),table=el('table','bw-table'),caption=el('caption','',label),head=el('thead'),tr=el('tr'),body=el('tbody');head.append(tr);table.append(caption,head,body);element.append(table);
 let data=validateRows(rows).slice(),key=sortKey,dir=sortDirection==='desc'?'desc':'asc';const headers=new Map();
 for(const c of columns){const th=el('th');th.scope='col';const label=c.label??c.key;if(c.sortable!==false){const b=button(label,()=>{setSort(c.key,key===c.key&&dir==='asc'?'desc':'asc',true)});th.append(b);headers.set(c.key,{th,b,label})}else th.textContent=label;tr.append(th)}
 function render(){const c=columns.find(x=>x.key===key),arr=[...data];if(c&&c.sortable!==false)arr.sort((a,b)=>{let x=a[key],y=b[key];if(x==null||y==null)return x==null&&y==null?0:x==null?1:-1;const v=number(x)&&number(y)?x-y:String(x).localeCompare(String(y),undefined,{numeric:true,sensitivity:'base'});return dir==='desc'?-v:v});
  for(const [k,h] of headers){if(k===key){h.th.setAttribute('aria-sort',dir==='asc'?'ascending':'descending');h.b.textContent=h.label+(dir==='asc'?' ↑':' ↓')}else{h.th.removeAttribute('aria-sort');h.b.textContent=h.label}}
  body.replaceChildren();if(!arr.length){const row=el('tr'),cell=el('td','bw-muted','No data');cell.colSpan=columns.length;row.append(cell);body.append(row);return}
  for(const r of arr){const row=el('tr');for(const c of columns){const v=r[c.key],cell=el('td');cell.textContent=c.format?String(c.format(v,r)):v==null?'—':number(v)?fmt(v):String(v);if(c.align==='end')cell.classList.add('bw-numeric');row.append(cell)}body.append(row)}
 }
 function setSort(k,d='asc',notify=false){if(!headers.has(k))return;key=k;dir=d==='desc'?'desc':'asc';render();if(notify)onSort({key,direction:dir})}
 function update(next){data=validateRows(next).slice();render()}render();return{element,update,setSort};
}
export function createBarChart({label='Statistics',rows=[],unit='',max=null}={}){
 const element=el('figure','bw-chart'),caption=el('figcaption','',label),list=el('div','bw-bars'),scale=el('div','bw-muted');element.append(caption,list,scale);
 function update(data){validateRows(data);const m=number(max)&&max>0?max:Math.max(1,...data.map(r=>number(r.value)?Math.max(0,r.value):0));list.replaceChildren();scale.textContent='Scale: 0–'+fmt(m)+(unit?' '+unit:'');
  for(const r of data){const row=el('div','bw-bar-row'),name=el('span','bw-bar-label',r.label??r.id),rail=el('div','bw-bar-rail'),fill=el('div','bw-bar-fill'),read=el('span','bw-bar-value');const valid=number(r.value)&&r.value>=0;fill.style.width=(valid?Math.min(100,r.value/m*100):0)+'%';fill.dataset.accent=accent(r.accent);rail.setAttribute('aria-hidden','true');rail.append(fill);read.textContent=valid?fmt(r.value)+(unit?' '+unit:'')+(r.value>m?' (over scale)':''):'—';row.append(name,rail,read);list.append(row)}
  if(!data.length)list.append(el('p','bw-muted','No data'));
 }update(rows);return{element,update};
}
