import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const read=path=>readFile(new URL('../'+path,import.meta.url),'utf8');
const [css,js,lab,typography,tokenText,coreText,schemaText,types,native,materialCss,mechanicalCss]=await Promise.all(['web/button.css','web/button.js','index.html','typography.html','tokens.json','core/tokens.json','core/theme.schema.json','web/core.d.ts','native/materials.ts','web/materials.css','web/mechanical.css'].map(read));
const tokens=JSON.parse(tokenText),core=JSON.parse(coreText),schema=JSON.parse(schemaText);
const faces=['gold','emerald','ruby','sapphire','violet','white','black'],bezels=['gold','rose','chrome','bronze','nickel'];
const gitBlob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
const marker='\n/* Additive neutral face palette.';
// Normalize only the intentional geometry edits; keep the pre-existing material/state
// and event implementation byte-for-byte against the approved baseline.
const legacyCss=css
 .replace(/\n\/\* BEGIN generated button shape tokens \*\/[\s\S]*?\.bw-control\[data-shape=bubble\]\{--_bw-shape:1\}/,'')
 .replace('height:var(--bw-button-height,70px);min-height:48px;border:0;border-radius:var(--bw-button-radius)','height:70px;min-height:48px;border:0;border-radius:25px')
 .replace('inset:0;border-radius:inherit','inset:0;border-radius:25px')
 .replace('inset:7px;border-radius:max(0px,calc(var(--bw-button-radius) - 7px))','inset:7px;border-radius:18px')
 .replace('inset:9px 10px;border-radius:max(0px,calc(var(--bw-button-radius) - 9px))','inset:9px 10px;border-radius:16px')
 .replace('border-radius:calc(var(--bw-button-radius) + 8px);pointer-events:none','border-radius:33px;pointer-events:none');
assert(css.includes(marker));assert.equal(gitBlob(legacyCss.split(marker)[0]),'240e9c594e090ee162bafe2d5260d0a95d274695','all original non-shape CSS must remain byte-for-byte');
assert.equal(gitBlob(legacyCss),'a1882f20219a298d42fabc0b44f0cfebabcff38c','neutral face/state rules must also remain unchanged');
const legacyJs=js
 .replace(/ \/\/ Actual rendered height[\s\S]*? observer\?\.observe\(b,\{box:'border-box'\}\);\n/,'')
 .replace(/;\n if\(o\.shape==='pill'\|\|o\.shape==='bubble'\)b\.dataset\.shape=o\.shape;else delete b\.dataset\.shape;\n Object\.assign/,';Object.assign')
 .replace('return {element:b,update,destroy(){observer?.disconnect();b.remove()}};','return {element:b,update};');
assert.equal(gitBlob(legacyJs),'d8460a513d5c7ed7855796b11bd78b7788fc5dad','approved button interaction source must remain unchanged apart from shape wiring');
assert.deepEqual(Object.keys(tokens.face),faces);assert.deepEqual(Object.keys(tokens.bezel),bezels);assert.deepEqual(core.materials.buttonFace,tokens.face);assert.deepEqual(schema.properties.buttonFace.enum,faces);
assert(lab.includes(css));assert(typography.includes(css));assert(lab.includes(js.replace('export function createButton','function createButton')));assert(typography.includes(js.replace('export function createButton','function createButton')));
const labFaces=[...lab.match(/const faces=\[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);assert.deepEqual(labFaces,faces);
assert.equal(lab.includes('neutralReview'),true);
const extract=(prefix,face)=>(prefix.match(new RegExp('\\.bw-control\\[data-face='+face+'\\]\\{([^}]+)\\}'))||[])[1];
for(const f of faces){const rule=extract(css,f);assert(rule,f+' missing CSS');for(const k of ['f0','f1','f2','f3','f4','f4light','light','halo','halo2','label'])assert(rule.includes('--'+k+':'),f+' missing '+k);assert(types.includes("'"+f+"'"));assert(native.includes('cap-'+f+'.png'));assert(native.includes('cap-pressed-'+f+'.png'));assert(native.includes('light-'+f+'.png'));assert(native.includes('halo-'+f+'.png'))}
assert(!mechanicalCss.includes('.bw-buzzer[data-face=white]'));assert(!mechanicalCss.includes('.bw-buzzer[data-face=black]'));assert(materialCss.includes('.bw-material[data-face=white]'));assert(materialCss.includes('.bw-material[data-face=black]'));
// Contrast audit of all new gradient-stop and label combinations: approximate CSS brightness & compositing
// across representative light/dark page backgrounds (disabled is normally exempt, but remains legible).
const rgb=h=>h.match(/[\da-f]{2}/gi).slice(0,3).map(x=>parseInt(x,16));
const scale=(c,v)=>c.map(x=>x*v);
const blend=(fg,bg,a)=>fg.map((v,i)=>v*a+bg[i]*(1-a));
const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
for(const f of ['white','black']){
 const [a,b,c,d,,,,label]=tokens.face[f],fg=rgb(label);let min=Infinity,disabled=Infinity;
 for(const bg of [a,b,c,d].map(rgb)){min=Math.min(min,contrast(fg,bg),contrast(scale(fg,.75),scale(bg,.75)));for(const page of ['#180609','#252025','#ffffff'].map(rgb))disabled=Math.min(disabled,contrast(blend(fg,page,.76),blend(bg,page,.76)))}
 assert(min>=4.5,f+' active stop contrast '+min);assert(disabled>=3,f+' disabled stop contrast '+disabled);
 console.log(f+': minimum sampled normal/pressed contrast '+min.toFixed(2)+':1; disabled '+disabled.toFixed(2)+':1 (static material-composite check, not rendered pixels)');
}
class El{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attributes={};this.listeners={};this.disabled=false;this._text=''}
 append(...nodes){for(const n of nodes){n.remove();n.parent=this;this.children.push(n)}}
 remove(){if(this.parent){this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}}
 set textContent(v){this._text=v;for(const n of this.children)n.parent=null;this.children=[]}
 get textContent(){return this._text}
 setAttribute(k,v){this.attributes[k]=String(v)}
 removeAttribute(k){delete this.attributes[k]}
 getAttribute(k){return this.attributes[k]??null}
 addEventListener(k,fn){this.listeners[k]=fn}
 click(){this.listeners.click?.()}
 find(cls){if(this.className===cls)return this;for(const child of this.children){const x=child.find(cls);if(x)return x}}
}
globalThis.document={createElement:tag=>new El(tag)};
const {createButton}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
for(const face of ['white','black'])for(const bezel of bezels){
 let presses=0,changes=[],button;
 button=createButton({face,bezel,label:'Action',onPress:()=>presses++,onChange:v=>{changes.push(v);button.update({selected:v})}});
 const e=button.element;assert.equal(e.dataset.shape,undefined);button.update({shape:'bubble'});assert.equal(e.dataset.shape,'bubble');button.update({shape:'pill'});assert.equal(e.dataset.shape,'pill');button.update({shape:undefined});assert.equal(e.dataset.shape,undefined);const cap=e.find('bw-cap'),well=e.find('bw-well');
 assert.equal(e.dataset.face,face);assert.equal(e.dataset.bezel,bezel);assert.equal(e.getAttribute('aria-label'),'Action');
 e.click();assert.equal(presses,1);button.update({preview:'pressed'});assert.equal(e.dataset.preview,'pressed');button.update({preview:'focused'});assert.equal(e.dataset.preview,'focused');
 button.update({mode:'latch',selected:false,preview:''});assert.equal(e.getAttribute('aria-pressed'),'false');e.click();assert.equal(e.getAttribute('aria-pressed'),'true');e.click();assert.equal(e.getAttribute('aria-pressed'),'false');
 button.update({mode:'switch',selected:false});assert.equal(e.getAttribute('aria-checked'),'false');assert.equal(e.getAttribute('role'),'switch');assert.equal(e.getAttribute('aria-pressed'),null);assert(e.find('bw-knob'));e.click();assert.equal(e.getAttribute('aria-checked'),'true');
 button.update({disabled:true});e.click();assert.equal(e.getAttribute('aria-checked'),'true');button.update({disabled:false,loading:true});e.click();assert.equal(e.getAttribute('aria-busy'),'true');assert.equal(e.disabled,true);assert.equal(e.find('bw-spin').getAttribute('aria-hidden'),'true');button.update({loading:false});assert.equal(e.find('bw-spin'),undefined);e.click();assert.equal(e.getAttribute('aria-checked'),'false');
 assert.deepEqual(changes,[true,false,true,false]);button.update({mode:'momentary'});assert.equal(e.find('bw-knob'),undefined);assert.equal(e.getAttribute('aria-checked'),null);assert.equal(e.find('bw-cap'),cap);assert.equal(e.find('bw-well'),well);e.click();assert.equal(presses,2)
}
console.log('PASS: seven-face token/schema/lab/native mapping parity, baseline CSS/JS outside shape wiring, ten neutral bezel combinations and momentary/latch/switch/disabled/loading semantics');
