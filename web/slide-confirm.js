import {initialSlideState,reduceSlide,ACTIVATE_WINDOW} from './slide-confirm-state.js';
let nextId=0;
/** Mount element; destroy when discarding. A confirmed action stays latched until reset(). */
export function createSlideConfirm(options={}){
 const element=document.createElement('div');element.className='bw-slide-confirm';
 const b=document.createElement('button');b.type='button';b.className='bw-control bw-slide-track';
 const well=document.createElement('span');well.className='bw-slide-well';well.setAttribute('aria-hidden','true');
 const fill=document.createElement('span');fill.className='bw-slide-fill';
 const label=document.createElement('span');label.className='bw-slide-label';
 const thumb=document.createElement('span');thumb.className='bw-slide-thumb';
 well.append(fill,label,thumb);
 const status=document.createElement('span');status.className='bw-slide-status';status.id='bw-slide-status-'+(++nextId);status.setAttribute('role','status');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
 b.setAttribute('aria-describedby',status.id);b.append(well);element.append(b,status);
 let o={label:'Slide to confirm',confirmedLabel:'Confirmed',face:'gold',bezel:'gold',disabled:false,loading:false,...options},s=initialSlideState(),pointer=null,armedTimer=0,key=null,travel=0,measured={w:0,h:0};
 const blocked=()=>!!(o.disabled||o.loading);
 function paint(){
  b.dataset.phase=s.phase;b.style.setProperty('--_bw-slide-progress',String(s.progress));
  label.textContent=s.phase==='confirmed'?o.confirmedLabel:o.label;thumb.textContent=s.phase==='confirmed'?'✓':'›';
  if(o.loading){const spin=document.createElement('span');spin.className='bw-spin';label.append(spin)}
  const message=s.phase==='armed'?'Activate again to confirm':s.phase==='confirmed'?o.confirmedLabel:'';if(status.textContent!==message)status.textContent=message;
 }
 function releasePointer(){const p=pointer;pointer=null;if(p&&b.hasPointerCapture?.(p.id))b.releasePointerCapture(p.id)}
 function dispatch(a){
  const prev=s;s=reduceSlide(s,{...a,blocked:blocked()});
  if(s.phase!=='armed'){clearTimeout(armedTimer);armedTimer=0}
  if(s.phase==='confirmed'||s.phase==='idle')releasePointer();
  if(s!==prev)paint();
  if(prev.phase!=='confirmed'&&s.phase==='confirmed')o.onConfirm?.();
 }
 function activate(){if(blocked()||s.phase==='confirmed')return;dispatch({type:'activate',now:performance.now()});if(s.phase==='armed'){clearTimeout(armedTimer);armedTimer=setTimeout(()=>dispatch({type:'expire',now:performance.now()}),ACTIVATE_WINDOW+1)}}
 function measure(){
  const w=b.offsetWidth,h=b.offsetHeight;if(w<=0||h<=0)return;
  if(pointer&&(w!==measured.w||h!==measured.h))dispatch({type:'cancel'});
  measured={w,h};b.style.setProperty('--_bw-measured-height',h+'px');travel=Math.max(0,well.clientWidth-thumb.offsetWidth-4);
  b.style.setProperty('--_bw-slide-travel',travel+'px');
 }
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;observer?.observe(b);
 thumb.addEventListener('pointerdown',e=>{
  if(blocked()||s.phase==='confirmed'||pointer||e.button!==0||!e.isPrimary)return;
  measure();if(travel<=0)return;e.preventDefault();b.focus({preventScroll:true});
  pointer={id:e.pointerId,x:e.clientX,travel};b.setPointerCapture(e.pointerId);dispatch({type:'drag-start'});
 });
 function move(e){if(pointer?.id!==e.pointerId)return;dispatch({type:'drag',progress:(e.clientX-pointer.x)/pointer.travel})}
 b.addEventListener('pointermove',move);
 b.addEventListener('pointerup',e=>{if(pointer?.id!==e.pointerId)return;move(e);if(pointer?.id===e.pointerId)dispatch({type:'drag-end'})});
 for(const type of ['pointercancel','lostpointercapture'])b.addEventListener(type,e=>{if(pointer?.id===e.pointerId)dispatch({type:'cancel'})});
 b.addEventListener('keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(!e.repeat&&!blocked()&&key===null)key=e.key});
 b.addEventListener('keyup',e=>{if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(key===e.key){key=null;activate()}});
 // Physical pointer clicks never arm. AT/synthetic accessible button activation has no pointer.
 b.addEventListener('click',e=>{e.preventDefault();if(e.detail===0&&!e.pointerType)activate()});
 b.addEventListener('blur',()=>{key=null;dispatch({type:'cancel'})});
 function update(patch={}){
  o={...o,...patch};b.dataset.face=o.face;b.dataset.bezel=o.bezel;b.dataset.glow='false';
  if(o.shape==='pill'||o.shape==='bubble')b.dataset.shape=o.shape;else delete b.dataset.shape;
  b.disabled=blocked();b.setAttribute('aria-label',o.label);b.setAttribute('aria-busy',String(!!o.loading));
  if(blocked()){key=null;dispatch({type:'cancel'})}paint();measure();
 }
 function reset(){key=null;dispatch({type:'reset'});paint()}
 update();return {element,update,reset,destroy(){clearTimeout(armedTimer);releasePointer();observer?.disconnect();element.remove()}};
}
