// Screen production: prepare off-air, stage, take, build, release.
// The application owns content, routing, data freshness and authoritative state.
const bound=(v,min,max,f)=>Number.isFinite(Number(v))?Math.max(min,Math.min(max,Number(v))):f;
export const BUILD_PRESETS=Object.freeze({
 fade:{opacity:0,transform:'none'},rise:{opacity:0,transform:'translateY(24px)'},drop:{opacity:0,transform:'translateY(-24px)'},left:{opacity:0,transform:'translateX(-28px)'},right:{opacity:0,transform:'translateX(28px)'},scale:{opacity:0,transform:'scale(.96)'}
});
const final={opacity:1,transform:'none'};
const abortError=()=>new DOMException('Preparation cancelled','AbortError');
function withDeadline(task,signal,ms){
 return new Promise((resolve,reject)=>{let settled=false;const end=(f,v)=>{if(settled)return;settled=true;clearTimeout(timer);signal.removeEventListener('abort',abort);f(v)};const abort=()=>end(reject,abortError());const timer=setTimeout(()=>end(reject,new Error('Screen preparation deadline exceeded')),ms);signal.addEventListener('abort',abort,{once:true});if(signal.aborted){abort();return}Promise.resolve().then(()=>task()).then(v=>end(resolve,v),e=>end(reject,e))})
}
export async function prepareImages(root,{signal}={}){
 const images=[...root.querySelectorAll('img')];
 await Promise.all(images.map(async img=>{if(signal?.aborted)throw abortError();img.loading='eager';if(typeof img.decode==='function')await img.decode();else if(!img.complete||!img.naturalWidth)throw Error('Image not ready');if(signal?.aborted)throw abortError()}));
}
export function createScreenDirector({mount,initial=null,reducedMotion=false,prepareTimeout=12000,onStatus=()=>{},onError=()=>{}}={}){
 if(!(mount instanceof HTMLElement))throw Error('A mount element is required');
 const media=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null,animations=new Set();
 let current=initial,active=null,queued=null,disposed=false,reduce=Boolean(reducedMotion),running=false,serial=0;
 mount.classList.add('bw-screen-deck');
 if(current){current.classList.add('bw-screen-layer');if(current.parentNode!==mount)mount.append(current)}
 const motionOff=()=>reduce||Boolean(media?.matches);
 const status=(phase,id)=>{try{onStatus({phase,id})}catch{}};
 function finishMotion(){for(const a of animations)try{a.finish()}catch{}}
 function preference(){if(motionOff())finishMotion()}
 media?.addEventListener?.('change',preference);
 function animate(el,frames,options,hold=false){
  if(motionOff()||!el.animate||!options.duration)return Promise.resolve();
  const a=el.animate(frames,{...options,fill:'both'});animations.add(a);
  return a.finished.catch(()=>{}).finally(()=>{if(!hold){animations.delete(a);a.cancel()}})
 }
 function build(root,enter,opts){
  const parts=[...root.querySelectorAll('[data-bw-build]')];
  if(!enter)parts.reverse();
  return Promise.all(parts.map((el,i)=>{
   const name=enter?el.dataset.bwBuild:el.dataset.bwExit||el.dataset.bwBuild;
   const pose=Object.hasOwn(BUILD_PRESETS,name)?BUILD_PRESETS[name]:BUILD_PRESETS.fade;
   const duration=bound(enter?el.dataset.bwDuration:el.dataset.bwExitDuration,0,1500,enter?opts.enterMs:opts.exitMs);
   const delay=bound(enter?el.dataset.bwDelay:el.dataset.bwExitDelay,0,2000,i*opts.staggerMs);
   return animate(el,enter?[pose,final]:[final,pose],{duration,delay,easing:enter?'cubic-bezier(.18,.78,.25,1)':'cubic-bezier(.55,0,.8,.45)'},!enter);
  }))
 }
 // Preparation can be superseded. Once on-air transition begins, finish it before taking the latest queued request.
 function take({id,prepare,transition={}}={}){
  if(disposed)return Promise.resolve({status:'disposed'});
  if(typeof prepare!=='function')return Promise.reject(Error('prepare must be a function'));
  return new Promise(resolve=>{
   const request={id:id??String(++serial),prepare,transition,resolve};
   if(queued)queued.resolve({status:'superseded',id:queued.id});
   queued=request;
   if(active?.phase==='preparing')active.abort.abort();
   drain();
  })
 }
 async function drain(){
  if(running||disposed)return;running=true;
  while(queued&&!disposed){
   const req=queued;queued=null;const abort=new AbortController();active={...req,abort,phase:'preparing'};let next=null,committed=false;
   try{
    status('preparing',req.id);
    const prepared=await withDeadline(async()=>{const n=await req.prepare({signal:abort.signal});if(!(n instanceof HTMLElement)||n.isConnected)throw Error('prepare must return a detached HTMLElement');await prepareImages(n,{signal:abort.signal});return n},abort.signal,bound(prepareTimeout,1000,60000,12000));
    if(abort.signal.aborted||disposed)throw abortError();
    next=prepared;const previous=current,hadFocus=previous?.contains(document.activeElement);active.phase='taking';
    const opts={enterMs:bound(req.transition.enterMs,0,1500,420),exitMs:bound(req.transition.exitMs,0,1000,240),staggerMs:bound(req.transition.staggerMs,0,250,85),dissolveMs:bound(req.transition.dissolveMs,0,1500,320)};
    next.classList.add('bw-screen-layer');next.inert=true;next.setAttribute('aria-hidden','true');next.style.visibility='hidden';mount.append(next);
    // Force layout before the first visible frame. Preparation must handle any non-image/font/video prerequisites.
    next.getBoundingClientRect();
    if(disposed)throw abortError();
    status('taking',req.id);if(previous)previous.inert=true;
    next.style.visibility='';
    await Promise.all([previous?build(previous,false,opts):Promise.resolve(),animate(next,[{opacity:0},{opacity:1}],{duration:opts.dissolveMs,easing:'ease-in-out'}),build(next,true,opts)]);
    if(disposed)throw abortError();
    if(previous)previous.remove();current=next;committed=true;next.inert=false;next.removeAttribute('aria-hidden');
    if(hadFocus||document.activeElement===document.body){const focus=next.querySelector('[data-bw-focus]');if(focus instanceof HTMLElement){if(!focus.hasAttribute('tabindex')&&!focus.matches('button,a[href],input,select,textarea'))focus.tabIndex=-1;focus.focus({preventScroll:true})}}
    status('on-air',req.id);req.resolve({status:'committed',id:req.id})
   }catch(e){
    abort.abort();if(next&&!committed)next.remove();if(current&&!disposed){current.inert=false;current.removeAttribute('aria-hidden')}
    const cancelled=disposed||e?.name==='AbortError';status(cancelled?'cancelled':'failed',req.id);if(!cancelled)try{onError(e,req.id)}catch{}
    req.resolve({status:cancelled?'superseded':'failed',id:req.id,error:cancelled?undefined:String(e)});
   }finally{for(const a of animations)a.cancel();animations.clear();active=null}
  }running=false
 }
 return{take,setReducedMotion(v){reduce=Boolean(v);preference()},getCurrent:()=>current,dispose(){disposed=true;active?.abort.abort();if(queued){queued.resolve({status:'disposed',id:queued.id});queued=null}finishMotion();media?.removeEventListener?.('change',preference);if(current)current.inert=false}};
}
