// Portable policy and ownership primitives. No private assets or network/game clock.
export const HAPTIC_PATTERNS=Object.freeze({tap:[12],confirm:[18,45,22],warning:[25,60,25],win:[20,40,20,40,35]});
export function createHapticAdapter({vibrate=pattern=>globalThis.navigator?.vibrate?.(pattern)??false,enabled=false}={}){
 let allowed=!!enabled;return{setEnabled(v){allowed=!!v;if(!allowed)try{vibrate(0)}catch{}},fire(cue){if(!allowed)return false;const p=HAPTIC_PATTERNS[cue.pattern];if(!Array.isArray(p))return false;try{return !!vibrate([...p])}catch{return false}},stop(){try{vibrate(0)}catch{}},get enabled(){return allowed}}
}
// A lease protects ready data from eviction. Loaders return {value,bytes,dispose?}; bytes are caller estimates.
export function createAssetCache({maxBytes=64*1024*1024,maxEntries=64}={}){
 const entries=new Map();let total=0,disposed=false;
 function evict(){for(const [k,e] of entries){if(total<=maxBytes&&entries.size<=maxEntries)break;if(e.refs||!e.ready)continue;entries.delete(k);total-=e.bytes;try{e.dispose?.()}catch{}}}
 async function acquire(id,loader){if(disposed)throw Error('Cache disposed');let e=entries.get(id);if(!e){const abort=new AbortController();e={refs:0,ready:false,bytes:0,abort};entries.set(id,e);e.promise=Promise.resolve().then(()=>loader({signal:abort.signal})).then(result=>{if(disposed||entries.get(id)!==e){try{result.dispose?.()}catch{}throw Error('Asset discarded')}e.ready=true;e.value=result.value;e.bytes=Math.max(0,Number(result.bytes)||0);e.dispose=result.dispose;total+=e.bytes;evict();return e.value}).catch(err=>{if(entries.get(id)===e)entries.delete(id);throw err})}else{entries.delete(id);entries.set(id,e)}e.refs++;try{const value=await e.promise;let released=false;return{value,release(){if(released)return;released=true;e.refs--;evict()}}}catch(err){e.refs--;throw err}}
 return{acquire,stats:()=>({entries:entries.size,bytes:total,leased:[...entries.values()].filter(e=>e.refs>0).length}),dispose(){disposed=true;for(const e of entries.values()){e.abort.abort();try{e.dispose?.()}catch{}}entries.clear();total=0}}
}
export function createSharedRegions(root){const map=new Map();return{mount(id,node){if(map.has(id))return map.get(id);map.set(id,node);root.append(node);return node},get:id=>map.get(id),remove(id){map.get(id)?.remove();map.delete(id)},dispose(){for(const n of map.values())n.remove();map.clear()}}}
export function createSensoryAdapters({sonic,haptic,applyMotion=()=>{},applyLight=()=>{},present=()=>{}}={}){
 return{motion:{render:(cue,v)=>applyMotion(cue,v.progress)},lighting:{render:(cue,v)=>applyLight(cue,v.progress)},audio:{fire:cue=>{if(!sonic||!cue.assetId)return;const handle=sonic.play(cue.assetId,cue.audio);return()=>{if(handle!=null)sonic.stop(handle)}}},haptics:{fire:cue=>{haptic?.fire(cue);return()=>haptic?.stop()}},content:{fire:cue=>present(cue)}}
}
// Background interruptions stop ephemeral cues; app reconciles authoritative state on resume.
export function attachInterruptionPolicy({director,sonic,haptic,onResume=()=>{},documentRef=globalThis.document}={}){
 const handler=()=>{if(documentRef.hidden){director?.stop();sonic?.stopAll();haptic?.stop()}else onResume()};documentRef?.addEventListener('visibilitychange',handler);return()=>documentRef?.removeEventListener('visibilitychange',handler)
}
