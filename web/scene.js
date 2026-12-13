// The engine owns normalized cue state, never game-owned scene assets or authoritative game state.
export const SCENE_PRESETS={
  "standby": {
    "wash": "#713746",
    "washLevel": 0.25,
    "beam": "#ffdfaa",
    "beamLevel": 0.1,
    "angle": 0,
    "bulbs": 0.52,
    "chase": false,
    "curtain": 0,
    "blackout": 0
  },
  "intro": {
    "wash": "#86445a",
    "washLevel": 0.65,
    "beam": "#ffe2ac",
    "beamLevel": 0.67,
    "angle": 20,
    "bulbs": 1,
    "chase": true,
    "curtain": 1,
    "blackout": 0
  },
  "question": {
    "wash": "#35568a",
    "washLevel": 0.48,
    "beam": "#d1e5ff",
    "beamLevel": 0.28,
    "angle": 0,
    "bulbs": 0.65,
    "chase": false,
    "curtain": 1,
    "blackout": 0
  },
  "reveal": {
    "wash": "#397451",
    "washLevel": 0.6,
    "beam": "#f9efcd",
    "beamLevel": 0.55,
    "angle": 8,
    "bulbs": 0.95,
    "chase": false,
    "curtain": 1,
    "blackout": 0
  },
  "winner": {
    "wash": "#9b6733",
    "washLevel": 0.78,
    "beam": "#ffdda0",
    "beamLevel": 0.8,
    "angle": 28,
    "bulbs": 1,
    "chase": true,
    "curtain": 1,
    "blackout": 0
  },
  "intermission": {
    "wash": "#583b79",
    "washLevel": 0.3,
    "beam": "#d9c4ff",
    "beamLevel": 0.15,
    "angle": 0,
    "bulbs": 0.35,
    "chase": false,
    "curtain": 0,
    "blackout": 0.25
  },
  "blackout": {
    "wash": "#191419",
    "washLevel": 0,
    "beam": "#ffffff",
    "beamLevel": 0,
    "angle": 0,
    "bulbs": 0,
    "chase": false,
    "curtain": 1,
    "blackout": 1
  }
};
const bounded=(n,min,max,fallback)=>Number.isFinite(Number(n))?Math.max(min,Math.min(max,Number(n))):fallback;
const color=(v,fallback)=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:fallback;
export function normalizeScene(p={},prior=SCENE_PRESETS.standby){return {
 wash:color(p.wash,prior.wash),washLevel:bounded(p.washLevel,0,1,prior.washLevel),
 beam:color(p.beam,prior.beam),beamLevel:bounded(p.beamLevel,0,1,prior.beamLevel),
 angle:bounded(p.angle,-35,35,prior.angle),bulbs:bounded(p.bulbs,0,1,prior.bulbs),
 chase:typeof p.chase==='boolean'?p.chase:prior.chase,curtain:bounded(p.curtain,0,1,prior.curtain),
 blackout:bounded(p.blackout,0,1,prior.blackout)
}}
function mixColor(a,b,t){return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)+(parseInt(b.slice(i,i+2),16)-parseInt(a.slice(i,i+2),16))*t).toString(16).padStart(2,'0')).join('')}
function mix(a,b,t){const v={};for(const k of Object.keys(b))v[k]=typeof b[k]==='number'?a[k]+(b[k]-a[k])*t:typeof b[k]==='boolean'?(t===1?b[k]:a[k]):mixColor(a[k],b[k],t);return v}
export function createSceneEngine({render,initial=SCENE_PRESETS.standby,reducedMotion=false}={}){
 if(typeof render!=='function')throw Error('A scene adapter render function is required');
 let current=normalizeScene(initial),target={...current},revision=0,frame=null,disposed=false,reduce=Boolean(reducedMotion);
 const preference=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 function present(v){current={...v};render({...current}, {reducedMotion:reduce||Boolean(preference?.matches)})}
 function cancel(){revision++;if(frame!==null)cancelAnimationFrame(frame);frame=null}
 function cue(patch,{duration=1400}={}){if(disposed)return;cancel();target=normalizeScene(patch,current);const from={...current},id=revision,ms=bounded(duration,0,10000,1400);if(!ms||reduce||preference?.matches){present(target);return}const start=performance.now();function tick(now){if(disposed||id!==revision)return;const t=Math.min(1,(now-start)/ms),ease=t*t*(3-2*t);present(mix(from,target,ease));if(t<1)frame=requestAnimationFrame(tick);else frame=null}frame=requestAnimationFrame(tick)}
 function preset(name,options){if(!Object.hasOwn(SCENE_PRESETS,name))return false;cue(SCENE_PRESETS[name],options);return true}
 function settle(){cancel();present(target)}
 function setReducedMotion(v){reduce=Boolean(v);if(reduce)settle();else present(current)}
 function onPreference(){if(preference.matches)settle();else present(current)}
 preference?.addEventListener?.('change',onPreference);
 present(current);return{cue,preset,cancel,settle,setReducedMotion,getState:()=>({...current}),dispose(){cancel();disposed=true;preference?.removeEventListener?.('change',onPreference)}}
}
// Optional adapter: art, layout and geometry are provided by the game.
// No nodes are created or replaced, no custom logos recolored.
export function createDomSceneAdapter(root){return (v,meta)=>{for(const [k,n] of Object.entries(v)){if(typeof n==='number'||typeof n==='string')root.style.setProperty('--scene-'+k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()),String(n))}root.dataset.chase=String(v.chase&&!meta.reducedMotion);root.dataset.reducedMotion=String(meta.reducedMotion)}}
