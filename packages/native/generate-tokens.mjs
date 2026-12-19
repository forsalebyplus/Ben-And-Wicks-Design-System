/** Immutable web visual master -> generated native data. No native color literals maintained by hand. */
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=new URL('../../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const json=p=>JSON.parse(read(p));
const shape=json('core/tokens.json').geometry.button.shape;
const instrument=json('instrument-tokens.json'),button=json('tokens.json'),type=json('typography-tokens.json');
const css=Object.fromEntries(['led','materials','flipboards','mechanical','button','typography'].map(k=>[k,read('web/'+k+'.css')]));
const rule=(file,selector)=>{
 const found=[...css[file].replace(/\/\*.*?\*\//gs,'').matchAll(/([^{}]+)\{([^{}]+)\}/g)].filter(m=>m[1].trim()===selector);
 assert(found.length>0,file+' missing '+selector);
 return Object.assign({},...found.map(m=>Object.fromEntries(m[2].split(';').filter(s=>s.includes(':')).map(s=>{const i=s.indexOf(':');return [s.slice(0,i).trim(),s.slice(i+1).trim()]}))));
};
const number=(v)=>{const m=String(v).match(/-?[\d.]+/);assert(m,'numeric CSS '+v);return Number(m[0])};
const color=(v)=>{const m=String(v).match(/#[\da-f]{3,8}\b/i);assert(m,v);return m[0]};
const gradient=v=>{const m=v.match(/linear-gradient\((\d+)deg,([^)]*)\)/);assert(m,v);const parts=m[2].split(',').map(s=>s.trim());return {angle:Number(m[1]),colors:parts.map(color),stops:parts.map((s,i)=>s.includes('%')?number(s.split(/\s+/).at(-1))/100:i===0?0:i===parts.length-1?1:i/(parts.length-1))}};
const px=(r,k)=>number(r[k]);
const led=rule('led','.bw-instrument'),glass=rule('led','.bw-instrument .bw-glass'),label=rule('led','.bw-instrument .bw-instrument-label'),off=rule('led','.bw-instrument .bw-seg'),on=rule('led','.bw-instrument .bw-seg.on'),overflow=rule('led','.bw-instrument .bw-overflow');
const flip=rule('flipboards','.bw-flip-cell'),base=rule('flipboards','.bw-flip-cell .bw-base'),win=rule('flipboards','.bw-flip-cell .bw-window'),half=rule('flipboards','.bw-flip-cell .bw-half'),glyph=rule('flipboards','.bw-flip-cell .bw-glyph'),seam=rule('flipboards','.bw-flip-cell .bw-seam'),pin=rule('flipboards','.bw-flip-cell .bw-pin'),separator=rule('flipboards','.bw-flipboard .bw-separator');
const typeScope=rule('typography','.bw-type-scope');
const answer=rule('mechanical','.bw-answer'),awell=rule('mechanical','.bw-answer .bw-answer-well'),rotor=rule('mechanical','.bw-answer .bw-answer-rotor'),points=rule('mechanical','.bw-answer .bw-answer-points');
const ctrl=rule('button','.bw-control'),well=rule('button','.bw-well'),cap=rule('button','.bw-cap'),focus=rule('button','.bw-control:is(:focus-visible,[data-preview=focused])');
const bevels=Object.fromEntries(Object.entries(instrument.bezel).map(([key,arr])=>{
 assert.deepEqual(arr,button.bezel[key]);
 const g=gradient(rule('materials','.bw-material[data-bezel='+key+']')['--metal']);assert.deepEqual(g.colors,arr.slice(0,6));
 return [key,{...g,edge:arr[6],well:arr[7]}];
}));
const faces=Object.fromEntries(Object.entries(instrument.plate).map(([key,arr])=>{
 const r=rule('materials','.bw-material[data-face='+key+']'),g=gradient(r['--face']);assert.deepEqual(g.colors,arr.slice(0,4));assert.equal(r['--ink'],arr[4]);
 // Mechanical answer's legacy burgundy/gold front/back intentionally omit one override; use exact applicable web face.
 const concealed=key==='burgundy'?{...gradient(rule('mechanical','.bw-answer .bw-answer-front').background),ink:rule('mechanical','.bw-answer .bw-answer-front').color}:{...g,ink:arr[4]};
 const revealed=key==='gold'?{...gradient(rule('mechanical','.bw-answer .bw-answer-back').background),ink:rule('mechanical','.bw-answer .bw-answer-back').color}:{...g,ink:arr[4]};
 return [key,{...g,ink:arr[4],concealed,revealed}];
}));
const caps=Object.fromEntries(Object.entries(button.face).map(([key,arr])=>{
 const r=rule('button','.bw-control[data-face='+key+']');assert.deepEqual([r['--f0'],r['--f1'],r['--f2'],r['--f3'],r['--f4'],r['--label']],[...arr.slice(0,5),arr[7]]);assert.equal(r['--halo'],arr[6]);
 const g=gradient(cap.background.replace(/var\((--[^)]+)\)/g,(_,name)=>r[name]));assert.deepEqual(g.colors,arr.slice(0,4));
 return [key,{...g,ink:arr[7],shadow:r['--f4'],highlight:r['--f4light'],light:r['--light'],halo:r['--halo'],halo2:r['--halo2']}];
}));
for(const [key,arr] of Object.entries(instrument.led)){
 const r=key==='amber'?led:rule('led','.bw-instrument[data-color='+key+']');assert.deepEqual([r['--led'],r['--core'],r['--spill']],arr);
}
const source=read('web/led.js');
const press=rule('button','.bw-control:is(:active,[data-preview=pressed]):not(:disabled) .bw-cap,.bw-control[data-mode=latch][aria-pressed=true] .bw-cap');
const selected=rule('button','.bw-control[data-mode=latch][aria-pressed=true]:before');
const offLight=rule('button','.bw-control[data-glow=false] .bw-cap:before');
const disabled=rule('button','.bw-control:disabled:not([aria-busy=true])');
const neutralDisabled=rule('button','.bw-control:is([data-face=white],[data-face=black]):disabled:not([aria-busy=true])');
const scaleMatch=press.transform.match(/scale\(([^,]+),([^)]*)\)/);
for(const [name,data] of [['SEGMENTS',instrument.segments],['DIGITS',instrument.digits]])assert.deepEqual(JSON.parse(source.match(new RegExp('const '+name+'=(\\{[^;]+\\});'))[1]),data);
const modern=rule('typography','.bw-type-scope[data-type-profile=modern]');
for(const role of ['display','broadcast','control','utility'])assert.equal(modern['--bw-font-'+role],type.profiles.modern[role]);
const types=Object.fromEntries(['display','broadcast','control','utility'].map(role=>[role,{family:type.profiles.modern[role].split(',')[0].replaceAll("'",''),...type.roles[role]}]));
const t={
 sourceCommit:'de679be77c23030ecd370be2a0245c9d56d68897',
 bezels:bevels,plates:faces,caps,led:instrument.led,segments:instrument.segments,digits:instrument.digits,types,
 ledGeometry:{radius:px(led,'border-radius'),inset:px(led,'padding'),glassRadius:px(glass,'border-radius'),glass:gradient(glass.background),glassBorder:color(glass.border),glassPadding:glass.padding.split(' ').map(number),labelColor:label.color,labelTracking:number(label['letter-spacing']),labelSize:number(label['font-size'].split(',').at(-1)),offFill:off.fill,offStroke:off.stroke,offOpacity:number(off.opacity),offStrokeWidth:px(off,'stroke-width'),onStrokeWidth:px(on,'stroke-width'),overflowColor:overflow.color},
 flip:{ratio:number(flip['aspect-ratio']),cellWidth:number(flip.width),radius:px(base,'border-radius'),windowInset:px(win,'inset'),windowRadius:px(win,'border-radius'),window:win.background,halfRadius:number(rule('flipboards','.bw-flip-cell .bw-half.top')['border-radius']),glyphSize:number(glyph['font-size'].match(/--glyph-size,([\d.]+)/)[1]),seam:seam.background,seamHeight:px(seam,'height'),pin:pin.background,pinWidth:px(pin,'width'),pinHeight:px(pin,'height'),separator:separator.color,separatorSize:number(separator['font-size'].split(',').at(-1)),duration:number(read('web/flipboards.js').match(/duration=(\d+)/)[1])},
 answer:{radius:px(answer,'border-radius'),wellInset:px(awell,'inset'),wellRadius:px(awell,'border-radius'),well:awell.background,rotorInset:px(rotor,'inset'),rotorRadius:px(rotor,'border-radius'),height:number(answer.height.split(',').at(-1)),duration:number(rotor.transition),goldBezel:gradient(answer['--panel-gold']),pointsSize:number(points['font-size'].split(',').at(-1)),padding:number(rule('mechanical','.bw-answer .bw-answer-back').padding.split(' ')[1]),rankSize:number(rule('mechanical','.bw-answer .bw-answer-front').font.match(/,([\d.]+)px\)/)[1]),textSize:number(typeScope['--bw-answer-size'])},
 button:{radius:shape.pillRadius,bubbleRadiusRatio:shape.bubbleRadiusRatio,wellInset:px(well,'inset'),wellRadius:shape.pillRadius-px(well,'inset'),capInset:cap.inset.split(' ').map(number),capRadius:shape.pillRadius-px(cap,'inset'),focus:color(focus.outline),width:button.reference.width,height:button.reference.height,motion:button.motion,pressY:number(press.transform.match(/translateY\(([^)]*)/)[1]),pressX:Number(scaleMatch[1]),pressScaleY:Number(scaleMatch[2]),pressBrightness:number(press.filter),latchHalo:number(selected.opacity),offLight:number(offLight.opacity),disabledOpacity:number(disabled.opacity),disabledSaturation:number(disabled.filter),neutralDisabledOpacity:number(neutralDisabled.opacity),focusOffset:number(focus['outline-offset']),textSize:number(typeScope['--bw-control-size'])},
};
const out='// AUTO-GENERATED from canonical web CSS + canonical token JSON. Run node packages/native/generate-tokens.mjs.\nexport const visualTokens = '+JSON.stringify(t,null,2)+' as const;\n';
const dest=new URL('src/visual-tokens.generated.ts',import.meta.url);
if(process.argv.includes('--check'))assert.equal(readFileSync(dest,'utf8'),out,'Generated native tokens stale');else writeFileSync(dest,out);
console.log('PASS: source token/visual contract');
