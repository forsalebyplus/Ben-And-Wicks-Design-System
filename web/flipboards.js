const make=(tag,cls='')=>{const e=document.createElement(tag);e.className=cls;return e};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function half(which,ch){const h=make('div','bw-half '+which),g=make('span','bw-glyph');g.textContent=ch;h.append(g);return h}
function cell(ch){const e=make('div','bw-flip-cell'),base=make('div','bw-base'),win=make('div','bw-window'),seam=make('div','bw-seam'),left=make('span','bw-pin left'),right=make('span','bw-pin right');base.append(win);e.append(base,seam,left,right);let value=ch,revision=0,animations=[];
 function staticFace(v){win.replaceChildren(half('top',v),half('bottom',v))}
 staticFace(ch);
 function update(next,duration,motion){if(next===value)return;const previous=value;value=next;const rev=++revision;animations.forEach(a=>a.cancel());animations=[];if(!motion||reduced()||!duration||typeof win.animate!=='function'){staticFace(next);return}
 const top=half('top',next),bottom=half('bottom',previous),oldTop=half('top',previous),newBottom=half('bottom',next);oldTop.classList.add('bw-moving');newBottom.classList.add('bw-moving');win.replaceChildren(top,bottom,oldTop,newBottom);
 const a=oldTop.animate([{transform:'rotateX(0deg)'},{transform:'rotateX(-90deg)'}],{duration:duration*.48,easing:'ease-in',fill:'both'});const b=newBottom.animate([{transform:'rotateX(90deg)'},{transform:'rotateX(0deg)'}],{delay:duration*.48,duration:duration*.52,easing:'ease-out',fill:'both'});animations=[a,b];
 b.finished.then(()=>{if(rev===revision){staticFace(next);animations.forEach(x=>x.cancel());animations=[]}}).catch(()=>{});
 }return{element:e,update};
}
export function createFlipboard({value='00:00',duration=440,motion=true,label='Display'}={}){
 const element=make('div','bw-flipboard');element.setAttribute('role','img');let layout='',cells=[];
 function update(next,{duration:ms=duration,motion:animated=motion}={}){const v=String(next).slice(0,20),key=[...v].map(c=>c===':'||c==='.'||c===' '||c==='-'?c:'D').join('');if(key!==layout){layout=key;cells=[];element.replaceChildren();for(const c of v){if(c===':'||c==='.'||c===' '||c==='-'){const s=make('span','bw-separator');s.textContent=c===' '?'\u00a0':c;s.setAttribute('aria-hidden','true');element.append(s);cells.push(null)}else{const p=cell(c);p.element.setAttribute('aria-hidden','true');element.append(p.element);cells.push(p)}}}else [...v].forEach((c,i)=>cells[i]?.update(c,Math.max(0,Math.min(2000,Number(ms)||0)),animated));element.setAttribute('aria-label',label+': '+v)}
 update(value);return{element,update};
}
export function createFlipCard({front='READY',back='GO',reversed=false,motion=true}={}){
 const element=make('div','bw-fullcard'),inner=make('div','bw-fullcard-inner'),a=make('div','bw-fullcard-side'),b=make('div','bw-fullcard-side back');inner.append(a,b);element.append(inner);element.setAttribute('role','img');
 let o={front,back,reversed,motion};function update(p={}){o={...o,...p};a.textContent=o.front;b.textContent=o.back;element.dataset.reversed=String(o.reversed);inner.style.transitionDuration=o.motion?'':'0ms';a.setAttribute('aria-hidden','true');b.setAttribute('aria-hidden','true');element.setAttribute('aria-label',o.reversed?o.back:o.front)}update();return{element,update};
}
