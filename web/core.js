import {TOKENS} from './core-tokens.js';
export {TOKENS};
const enums={appearance:TOKENS.appearance,bezel:TOKENS.materials.bezel,buttonFace:TOKENS.materials.buttonFace,plate:TOKENS.materials.plate,led:TOKENS.materials.led,surface:TOKENS.surface,typography:TOKENS.typography.profiles,production:TOKENS.motion.profiles};
const flags=['glow','motion','sound','haptics','lighting'];
const isRecord=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export function validateTheme(layer={}){
 if(!isRecord(layer))throw TypeError('Theme must be an object');
 const out={};
 for(const [k,v] of Object.entries(layer)){
  if(Object.hasOwn(enums,k)){if(typeof v!=='string'||!Object.hasOwn(enums[k],v))throw RangeError('Invalid theme value for '+k);out[k]=v}
  else if(flags.includes(k)){if(typeof v!=='boolean')throw TypeError('Expected boolean for '+k);out[k]=v}
  else throw RangeError('Unknown theme key: '+k);
 }return out
}
// Ordered app -> screen -> component. User preferences are independent and always win.
export function resolveTheme(app={},screen={},component={},preferences={}){
 if(!isRecord(preferences))throw TypeError('Preferences must be an object');
 for(const [k,v] of Object.entries(preferences))if(!['reducedMotion','sound','haptics','lighting'].includes(k)||typeof v!=='boolean')throw TypeError('Invalid preference: '+k);
 const t={...TOKENS.defaults,...validateTheme(app),...validateTheme(screen),...validateTheme(component)};
 const motion=t.motion&&!preferences.reducedMotion;
 return Object.freeze({...t,motion,glow:t.glow&&motion,sound:t.sound&&preferences.sound!==false,haptics:t.haptics&&preferences.haptics!==false,lighting:t.lighting&&preferences.lighting!==false})
}
export function productionOptions(theme){
 return {profile:theme.production,reducedMotion:!theme.motion,sound:theme.sound,haptics:theme.haptics,overrides:{lighting:TOKENS.motion.profiles[theme.production].lighting&&theme.lighting}}
}
export function buttonProps(theme){return {face:theme.buttonFace,bezel:theme.bezel,glow:theme.glow}}
export function ledProps(theme){return {color:theme.led,bezel:theme.bezel}}
export function materialProps(theme){return {bezel:theme.bezel,face:theme.plate}}
export function themeVariables(theme){
 const finish=TOKENS.materials.semanticFinish[theme.bezel],s=TOKENS.surface[theme.surface],a=TOKENS.appearance[theme.appearance],fonts=TOKENS.typography.profiles[theme.typography];
 return {'--bw-core-rim':finish.rim,'--bw-core-accent':finish.accent,'--bw-core-well':s.well,'--bw-core-well-ink':s.wellInk,'--bw-core-panel':s.panel,'--bw-core-ink':s.ink,'--bw-core-muted':s.muted,'--bw-core-border':a.border+'px','--bw-core-shadow':a.shadow,'--bw-core-focus':TOKENS.feedback.focus,'--bw-core-error':TOKENS.feedback.error,'--bw-core-success':TOKENS.feedback.success,'--bw-core-touch':TOKENS.geometry.minTouch+'px','--bw-core-radius':TOKENS.geometry.radius.medium+'px','--bw-core-scheme':s.scheme,...Object.fromEntries(Object.entries(fonts).map(([k,v])=>['--bw-font-'+k,v]))}
}
// Only dedicated, opt-in wrapper is modified; no document-wide theme or implicit artwork replacement.
export function applyTheme(root,theme){
 root.classList.add('bw-core');
 for(const [k,v] of Object.entries(themeVariables(theme)))root.style.setProperty(k,v);
 root.dataset.bwCoreMotion=String(theme.motion);return theme
}
// Opt-in bridge for existing data and advanced forms. Apply directly to their dedicated scope.
export function applyDataTheme(root,theme){applyTheme(root,theme);root.dataset.appearance=theme.appearance;root.dataset.finish=theme.bezel==='chrome'?'silver':theme.bezel;root.classList.add('bw-core-data');}
export function applyFormTheme(root,theme){applyTheme(root,theme);root.dataset.appearance=theme.appearance;root.dataset.bezel=theme.bezel;root.dataset.surface=theme.surface;root.classList.add('bw-core-form');}
export function exportTheme(layer){return JSON.stringify(validateTheme(layer),null,2)+'\n'}
