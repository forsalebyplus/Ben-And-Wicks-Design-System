// Presentation only: authoritative events, media, art, and game clocks belong to the application.
export const PROFILES=Object.freeze({"utility":{"motion":0,"stagger":0,"lighting":false,"audio":false,"haptics":false},"polished":{"motion":0.65,"stagger":0.65,"lighting":false,"audio":true,"haptics":true},"broadcast":{"motion":1,"stagger":1,"lighting":true,"audio":true,"haptics":true},"showtime":{"motion":1.35,"stagger":1.25,"lighting":true,"audio":true,"haptics":true}});
const tracks=['motion','lighting','audio','haptics','content'];
const limit=(n,a,b,f)=>Number.isFinite(Number(n))?Math.min(b,Math.max(a,Number(n))):f;
export function compileCues(cues,{profile='polished',overrides={},reducedMotion=false,sound=true,haptics=true}={}){
 const base=Object.hasOwn(PROFILES,profile)?PROFILES[profile]:PROFILES.polished;
 const p={motion:limit(overrides.motion,0,2,base.motion),stagger:limit(overrides.stagger,0,2,base.stagger)};
 for(const t of ['lighting','audio','haptics'])p[t]=typeof overrides[t]==='boolean'?overrides[t]:base[t];
 const ids=new Set();
 return cues.map((c,i)=>{
  if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||!tracks.includes(c.track)||!['event','continuous'].includes(c.kind))throw Error('Invalid or duplicate cue');ids.add(c.id);
  const visual=c.track==='motion'||c.track==='lighting',absolute=c.clock==='absolute'||c.essential===true;
  const enabled=(c.essential===true||!['lighting','audio','haptics'].includes(c.track)||p[c.track])&&(c.track!=='audio'||sound)&&(c.track!=='haptics'||haptics);
  const at=limit(c.at,0,60000,0)*(absolute?1:reducedMotion&&visual?0:p.stagger);
  const duration=c.kind==='event'?0:limit(c.duration,0,30000,0)*(visual?(reducedMotion?0:p.motion):1);
  return {...c,at,duration,end:at+duration,enabled,order:i};
 }).sort((a,b)=>a.at-b.at||a.order-b.order)
}
export function sampleCues(cues,elapsed){return cues.filter(c=>c.enabled&&c.kind==='continuous').map(c=>({id:c.id,track:c.track,progress:elapsed<c.at?0:c.duration===0?1:Math.min(1,(elapsed-c.at)/c.duration)}))}
const browserClock={now:()=>performance.now(),request:f=>requestAnimationFrame(f),cancel:id=>cancelAnimationFrame(id)};
function prepareWithin(task,signal,ms){return new Promise((resolve,reject)=>{let done=false;function finish(f,v){if(done)return;done=true;clearTimeout(timer);signal.removeEventListener('abort',abort);f(v)}const abort=()=>finish(reject,Error('Preparation cancelled'));const timer=setTimeout(()=>finish(reject,Error('Preparation deadline exceeded')),ms);signal.addEventListener('abort',abort,{once:true});if(signal.aborted){abort();return}Promise.resolve().then(task).then(v=>finish(resolve,v),e=>finish(reject,e))})}
export function createCueDirector({adapters={},clock=browserClock,makeAbort=()=>new AbortController(),prepareTimeout=12000,maxLateMs=250,onStatus=()=>{},onFrame=()=>{},onError=()=>{}}={}){
 let current=null,sequence=0,disposed=false;
 const safe=(f,...args)=>{try{return f(...args)}catch{}};
 function report(r,phase){r.phase=phase;safe(onStatus,{id:r.id,phase,elapsed:r.elapsed})}
 function finish(r,phase){if(r.done)return;r.done=true;if(r.frame!==null)clock.cancel(r.frame);r.frame=null;r.abort.abort();for(const f of r.clean.reverse())safe(f);if(current===r)current=null;report(r,phase);r.resolve({id:r.id,status:phase})}
 function stop(){if(current)finish(current,'cancelled')}
 function call(r,c,method,v){try{const result=adapters[c.track]?.[method]?.(c,v,{id:r.id,prepared:r.prepared,signal:r.abort.signal});if(method==='fire'&&typeof result==='function')r.clean.push(result)}catch(e){safe(onError,{id:r.id,cueId:c.id,error:String(e)})}}
 function render(r,elapsed,settle=false){r.elapsed=elapsed;
  for(const c of r.cues){if(r.done)return;if(!c.enabled||elapsed<c.at)continue;
   if(c.kind==='event'){if(r.fired.has(c.id))continue;r.fired.add(c.id);if(!c.essential&&(settle||elapsed-c.at>maxLateMs))continue;call(r,c,'fire',{elapsed,lateMs:elapsed-c.at})}
   else if(!r.completed.has(c.id)){const progress=settle||c.duration===0?1:Math.min(1,(elapsed-c.at)/c.duration);call(r,c,'render',{elapsed,progress});if(progress===1)r.completed.add(c.id)}
  }safe(onFrame,{id:r.id,elapsed,duration:r.duration});
 }
 function tick(r){if(current!==r||r.done||r.phase!=='playing')return;r.frame=null;render(r,Math.min(r.duration,Math.max(r.elapsed,clock.now()-r.origin)));if(r.done||current!==r||r.phase!=='playing')return;if(r.elapsed>=r.duration)finish(r,'completed');else r.frame=clock.request(()=>tick(r))}
 async function play({id,cues=[],prepare=async()=>null,...options}={}){
  if(disposed)return{status:'disposed'};const compiled=compileCues(cues,options);stop();
  let resolve;const promise=new Promise(r=>resolve=r),r={id:id??'take-'+(++sequence),abort:makeAbort(),cues:compiled,elapsed:0,duration:Math.max(0,...compiled.filter(c=>c.enabled).map(c=>c.end)),fired:new Set(),completed:new Set(),clean:[],frame:null,done:false,resolve};
  current=r;report(r,'preparing');
  try{r.prepared=await prepareWithin(()=>prepare({signal:r.abort.signal}),r.abort.signal,limit(prepareTimeout,100,60000,12000));if(current!==r||r.done)return promise;report(r,'ready');if(current!==r||r.done)return promise;r.origin=clock.now();report(r,'playing');tick(r)}
  catch(e){if(!r.done){safe(onError,{id:r.id,error:String(e)});finish(r,'failed')}}return promise
 }
 function pause(){const r=current;if(!r||r.phase!=='playing')return false;if(r.frame!==null)clock.cancel(r.frame);r.frame=null;report(r,'paused');for(const a of Object.values(adapters))safe(()=>a.pause?.({id:r.id,elapsed:r.elapsed}));return true}
 function resume(){const r=current;if(!r||r.phase!=='paused')return false;r.origin=clock.now()-r.elapsed;for(const a of Object.values(adapters))safe(()=>a.resume?.({id:r.id,elapsed:r.elapsed}));report(r,'playing');tick(r);return true}
 function settle(){const r=current;if(!r||!['playing','paused'].includes(r.phase))return false;render(r,r.duration,true);finish(r,'completed');return true}
 return{play,pause,resume,stop,settle,getState:()=>current?{id:current.id,phase:current.phase,elapsed:current.elapsed,duration:current.duration}:null,dispose(){disposed=true;stop()}}
}
