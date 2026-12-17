// Opt-in, native HTML semantics; no game state. Loading visibility listeners are disposed per instance.
let seq=0;
const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
const btn=(text,fn)=>{const b=el('button','',text);b.type='button';b.onclick=fn;return b};
export function createNavigation({items=[],selected=items[0]?.id,orientation='bottom',label='Navigation',onChange=()=>{}}={}){
 const element=el('nav','bw-complete-nav');element.setAttribute('aria-label',label);element.dataset.orientation=orientation;let value=selected;
 const buttons=items.map(x=>{const b=btn(x.label,()=>select(x.id,true));b.disabled=!!x.disabled;element.append(b);return{x,b}});
 function select(id,notify=false){if(!buttons.some(x=>x.x.id===id&&!x.b.disabled))return;value=id;for(const {x,b} of buttons)b.setAttribute('aria-current',x.id===id?'page':'false');if(notify)onChange(id)}
 select(selected);return{element,select,getValue:()=>value}
}
export function createOverlay({title='Details',content='',kind='sheet',onClose=()=>{}}={}){
 const element=el('dialog','bw-complete-overlay'),heading=el('h2','',title),body=el('div','bw-complete-body'),close=btn('Close',()=>element.close());heading.id='bw-overlay-'+(++seq);element.setAttribute('aria-labelledby',heading.id);element.dataset.kind=kind;let trigger=null;
 if(content instanceof Node)body.append(content);else body.textContent=String(content);element.append(heading,body,close);
 element.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus();onClose()});
 return{element,open(){if(element.open)return;trigger=document.activeElement;element.showModal();close.focus()},close(){if(element.open)element.close()}}
}
export function createTooltip({label='Help',text='Additional information'}={}){
 const element=el('span','bw-tooltip'),b=btn(label,()=>show(true)),t=el('span','bw-tooltip-text',text);t.id='bw-tip-'+(++seq);t.hidden=true;b.setAttribute('aria-describedby',t.id);b.setAttribute('aria-expanded','false');
 function show(v){t.hidden=!v;b.setAttribute('aria-expanded',String(v))}
 b.onfocus=()=>show(true);b.onblur=()=>show(false);b.onkeydown=e=>{if(e.key==='Escape')show(false)};element.append(b,t);return{element}
}
export function createContextActions({label='Actions',items=[]}={}){
 const element=el('details','bw-context'),summary=el('summary','',label);element.append(summary);
 for(const item of items){const b=btn(item.label,()=>{element.open=false;summary.focus();item.onSelect?.()});b.disabled=!!item.disabled;element.append(b)}
 element.onkeydown=e=>{if(e.key==='Escape'){element.open=false;summary.focus()}};return{element}
}
export const SKELETON_ANIMATIONS=Object.freeze(['shimmer','pulse','still']);
export function createLoadingState(options={}){
 const element=el('div','bw-loading'),status=el('p','','');status.setAttribute('role','status');element.append(status);
 let o={label:'Loading',lines:3,animation:'pulse',motion:true,loading:true},rows=[],disposed=false,watching=false,observer=null;
 const visibility=()=>{element.dataset.documentHidden=String(!!document.hidden)};
 function stopWatching(){
  if(watching){document.removeEventListener('visibilitychange',visibility);watching=false}
  if(observer){observer.disconnect();observer=null}
  element.dataset.documentHidden='false';element.dataset.offscreen='false';
 }
 function syncWatching(){
  if(disposed||!o.loading||!o.motion||o.animation==='still'){stopWatching();return}
  if(watching)return;
  watching=true;visibility();document.addEventListener('visibilitychange',visibility);
  if(typeof IntersectionObserver==='function'){
   const current=new IntersectionObserver(entries=>{
    if(disposed||!watching||observer!==current)return;
    const entry=entries.find(e=>e.target===element);
    if(entry)element.dataset.offscreen=String(!entry.isIntersecting);
   });
   observer=current;observer.observe(element);
  }
 }
 function update(next={}){
  if(disposed)return;
  const p={...o,...next};
  if(!SKELETON_ANIMATIONS.includes(p.animation))throw RangeError('Unknown skeleton animation: '+p.animation);
  if(typeof p.motion!=='boolean')throw TypeError('Skeleton motion must be boolean');
  p.loading=!!p.loading;p.label=String(p.label);p.lines=Math.max(1,Math.min(8,Math.trunc(p.lines)||3));o=p;
  // Do not rewrite the live status when only animation/visibility changes.
  if(status.textContent!==o.label)status.textContent=o.label;
  while(rows.length>o.lines)rows.pop().remove();
  while(rows.length<o.lines){const i=rows.length,line=el('div','bw-skeleton');line.setAttribute('aria-hidden','true');line.style.width=(100-i%3*13)+'%';rows.push(line);element.append(line)}
  element.dataset.animation=o.animation;element.dataset.motion=String(o.motion);
  element.hidden=!o.loading;if(element.getAttribute('aria-busy')!==String(o.loading))element.setAttribute('aria-busy',String(o.loading));
  syncWatching();
 }
 function destroy(){
  if(disposed)return;disposed=true;stopWatching();element.dataset.disposed='true';
 }
 update(options);
 return{element,update,setLoading(v){update({loading:!!v})},destroy,dispose:destroy};
}
export function createHorizontalFader({label='Level',min=-60,max=6,step=1,value=-12,capStyle='solid',onChange=()=>{}}={}){
 if(!Number.isFinite(min)||!Number.isFinite(max)||max<=min||!Number.isFinite(step)||step<=0)throw Error('Invalid fader range');
 const element=el('label','bw-horizontal'),name=el('span','',label),input=el('input'),read=el('output');input.type='range';input.min=String(min);input.max=String(max);input.step=String(step);input.setAttribute('aria-label',label);element.append(name,input,read);
 function setValue(v,notify=false){input.value=String(Number.isFinite(v)?Math.min(max,Math.max(min,v)):min);const n=Number(input.value);read.textContent=n===min?'−∞ dB':n+' dB';input.setAttribute('aria-valuetext',read.textContent);if(notify)onChange(n)}
 function setCapStyle(v){element.dataset.cap=['metal','transparent','solid'].includes(v)?v:'solid'}input.oninput=()=>setValue(Number(input.value),true);setCapStyle(capStyle);setValue(value);return{element,input,setValue,setCapStyle,getValue:()=>Number(input.value)}
}
export function createExpandableList({items=[]}={}){const element=el('div','bw-expandable');for(const item of items){const d=el('details'),s=el('summary','',item.label),p=el('div','',String(item.detail??''));d.append(s,p);element.append(d)}return{element}}
export function chooseDirectional(origin,candidates,key){
 const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[key];if(!direction)return null;let best=null,score=Infinity;
 for(const c of candidates){const dx=c.x-origin.x,dy=c.y-origin.y,along=dx*direction[0]+dy*direction[1],cross=Math.abs(dx*direction[1]-dy*direction[0]);if(along<=0)continue;const s=along+cross*3+cross*cross/along;if(s<score){best=c;score=s}}
 return best
}
export function attachDirectionalFocus(root){const selector='button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),[tabindex="0"]';function handle(e){if(e.defaultPrevented||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)||e.target.matches('input,select,textarea,[role=slider],[role=combobox]'))return;const active=e.target;if(!active.matches(selector))return;const center=n=>{const r=n.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,node:n}};const candidates=[...root.querySelectorAll(selector)].filter(n=>n!==active&&n.getClientRects().length&&!n.closest('[inert],[hidden]')).map(center);const next=chooseDirectional(center(active),candidates,e.key);if(next){e.preventDefault();next.node.focus()}}root.addEventListener('keydown',handle);return()=>root.removeEventListener('keydown',handle)}
