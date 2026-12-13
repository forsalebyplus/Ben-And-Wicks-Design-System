// Browser audio adapter. Game supplies authorized decoded files and cue mapping.
export const BUSES=['music','effects','speech','ambient'];
const unit=(v,f=0)=>Number.isFinite(+v)?Math.min(1,Math.max(0,+v)):f;
const dbGain=d=>Math.pow(10,Math.min(0,Math.max(-60,Number(d)||0))/20);
export function createSonicEngine({context,volumes={},duckGain=.28,maxVoices=12,onStatus=()=>{}}={}){
 const owned=!context,ctx=context||new (window.AudioContext||window.webkitAudioContext)(),master=ctx.createGain(),duck=ctx.createGain(),analyser=ctx.createAnalyser();
 master.connect(analyser);analyser.connect(ctx.destination);analyser.fftSize=1024;
 const settings={},buses={},assets=new Map(),active=new Map();let seq=0,closed=false,ducking=false;
 maxVoices=Math.max(1,Math.min(32,Math.trunc(+maxVoices)||12));
 for(const name of ['master',...BUSES])settings[name]={volume:unit(volumes[name],name==='master'?.5:.8),muted:false};
 for(const name of BUSES){const g=ctx.createGain();buses[name]=g;g.connect(name==='music'||name==='ambient'?duck:master)}duck.connect(master);
 function ramp(node,value){const t=ctx.currentTime;node.gain.cancelScheduledValues(t);node.gain.setTargetAtTime(value,t,.025)}
 function apply(){for(const [name,s] of Object.entries(settings))ramp(name==='master'?master:buses[name],s.muted?0:s.volume)}
 // Reserve output headroom for simultaneous cues; no claim of a brick-wall limiter.
 master.gain.value=0;duck.gain.value=1;for(const n of BUSES)buses[n].gain.value=0;apply();
 function refreshDuck(){ducking=!settings.speech.muted&&settings.speech.volume>0&&[...active.values()].some(v=>v.bus==='speech'&&!v.stopping);ramp(duck,ducking?unit(duckGain,.28):1)}
 function setBus(name,patch={}){if(closed||!Object.hasOwn(settings,name))return;const s=settings[name];if(patch.volume!==undefined)s.volume=unit(patch.volume,s.volume);if(typeof patch.muted==='boolean')s.muted=patch.muted;apply();refreshDuck()}
 async function unlock(){if(closed)throw Error('Audio engine disposed');await ctx.resume();return ctx.state==='running'}
 async function load(id,bytes){if(closed)throw Error('Audio engine disposed');if(!(bytes instanceof ArrayBuffer))throw Error('Expected ArrayBuffer');const buffer=await ctx.decodeAudioData(bytes.slice(0));if(closed)throw Error('Audio engine disposed');assets.set(String(id),buffer);return{duration:buffer.duration,channels:buffer.numberOfChannels,sampleRate:buffer.sampleRate}}
 function unload(id){assets.delete(String(id))}
 function stop(handle,{fadeMs=80}={}){const v=active.get(handle);if(!v||v.stopping)return false;v.stopping=true;const t=ctx.currentTime,fade=Math.min(500,Math.max(0,+fadeMs||0))/1000;v.gain.gain.cancelScheduledValues(t);v.gain.gain.setTargetAtTime(0,t,Math.max(.005,fade/5));try{v.source.stop(t+fade)}catch{}refreshDuck();return true}
 function stopAll(){for(const id of active.keys())stop(id,{fadeMs:0})}
 function play(id,{bus='effects',gainDb=-12,loop=false,loopStart=0,loopEnd,priority=0,exclusiveGroup=null}={}){
  if(closed||ctx.state!=='running')throw Error('Start audio from a user gesture first');if(!BUSES.includes(bus))throw Error('Unknown bus');const buffer=assets.get(String(id));if(!buffer)throw Error('Asset not loaded');
  if(exclusiveGroup)for(const [h,v] of active)if(v.group===exclusiveGroup)stop(h);
  const voices=[...active].filter(([,v])=>!v.stopping);
  if(voices.length>=maxVoices){const lowest=voices.sort((a,b)=>a[1].priority-b[1].priority||a[0]-b[0])[0];if(lowest[1].priority>priority)return null;stop(lowest[0],{fadeMs:0})}
  const source=ctx.createBufferSource(),gain=ctx.createGain(),handle=++seq;source.buffer=buffer;source.loop=Boolean(loop);if(source.loop){const end=Number.isFinite(+loopEnd)?Math.min(buffer.duration,Math.max(0,+loopEnd)):buffer.duration;const start=Math.min(end,Math.max(0,+loopStart||0));if(end<=start)throw Error('Invalid loop interval');source.loopStart=start;source.loopEnd=end}
  gain.gain.value=dbGain(gainDb)/Math.sqrt(maxVoices);source.connect(gain);gain.connect(buses[bus]);active.set(handle,{source,gain,bus,priority,group:exclusiveGroup,stopping:false});
  source.onended=()=>{source.disconnect();gain.disconnect();active.delete(handle);if(!closed){refreshDuck();onStatus({type:'ended',id,handle})}};
  try{source.start()}catch(e){active.delete(handle);source.disconnect();gain.disconnect();throw e}refreshDuck();onStatus({type:'started',id,handle});return handle;
 }
 const samples=new Float32Array(analyser.fftSize),spectrum=new Float32Array(analyser.frequencyBinCount);
 function measure(){analyser.getFloatTimeDomainData(samples);analyser.getFloatFrequencyData(spectrum);let peak=0,sum=0;for(const n of samples){peak=Math.max(peak,Math.abs(n));sum+=n*n}const db=v=>v>0?20*Math.log10(v):-120;return{peakDb:db(peak),rmsDb:db(Math.sqrt(sum/samples.length)),waveform:Array.from(samples),spectrumDb:Array.from(spectrum),sampleRate:ctx.sampleRate}}
 function getState(){return{buses:Object.fromEntries(Object.entries(settings).map(([k,v])=>[k,{...v}])),ducking,active:[...active].filter(([,v])=>!v.stopping).map(([h,v])=>({handle:h,bus:v.bus})),contextState:ctx.state}}
 async function dispose(){if(closed)return;stopAll();closed=true;assets.clear();for(const g of Object.values(buses))g.disconnect();duck.disconnect();master.disconnect();analyser.disconnect();if(owned&&ctx.state!=='closed')await ctx.close()}
 return{unlock,load,unload,play,stop,stopAll,setBus,measure,getState,dispose};
}
// Semantic dispatch accepts authoritative caller IDs. Deduplication is session-local and bounded.
export function createCueDispatcher({engine,cues={},onVisual=()=>{},onHaptic=()=>{},historyLimit=512}={}){
 const seen=new Set(),limit=Math.max(1,Math.min(4096,Math.trunc(+historyLimit)||512));
 return {emit(id,{eventId,payload=null,replay=false}={}){
  if(replay||typeof eventId!=='string'||!eventId||seen.has(eventId)||!Object.hasOwn(cues,id))return{accepted:false};
  seen.add(eventId);if(seen.size>limit)seen.delete(seen.values().next().value);
  const cue=cues[id];const errors=[];let handle=null;
  try{onVisual({id,payload,announcement:cue.announcement??null})}catch(e){errors.push(String(e))}
  if(cue.haptic)try{onHaptic(cue.haptic)}catch(e){errors.push(String(e))}
  if(cue.assetId)try{handle=engine.play(cue.assetId,cue.audio||{})}catch(e){errors.push(String(e))}
  return{accepted:true,handle,errors}
 }};
}
