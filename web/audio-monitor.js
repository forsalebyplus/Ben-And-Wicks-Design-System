/** Original signal visualization. Caller supplies measured data; no audio capture or playback. */
const PALETTE=["amber","ice","emerald","sapphire","ruby","violet"],METALS=["gold","chrome","nickel","bronze","rose"];
const db=v=>Number.isFinite(v)?Math.max(-120,Math.min(0,v)):-120;
const unit=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;
const sample=v=>Number.isFinite(v)?Math.max(-1,Math.min(1,v)):0;
const ns='http://www.w3.org/2000/svg';
function el(tag,cls){const e=document.createElement(tag);e.className=cls;return e}
function svg(tag,attrs={}){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e}
function txt(parent,x,y,value,size=9,anchor='middle'){const e=svg('text',{x,y,fill:'#b8aea0','font-size':size,'text-anchor':anchor});e.textContent=value;parent.append(e);return e}
function rack(parent,title,units,viewBox){const r=el('div','bw-rack'),well=el('div','bw-rack-well'),head=el('div','bw-rack-head'),label=el('span',''),u=el('span','bw-unit'),graph=svg('svg',{viewBox,'aria-hidden':'true'});label.textContent=title;u.textContent=units;head.append(label,u);well.append(head,graph);r.append(well);parent.append(r);return{well,graph}}
export function createAudioMonitor(initial={}){
 const element=el('div','bw-audio-monitor');element.setAttribute('role','group');element.setAttribute('aria-label','Audio signal monitor');
 const meter=rack(element,'STEREO LEVEL','dBFS · PEAK','0 0 360 77'),wave=rack(element,'WAVEFORM','TIME DOMAIN','0 0 360 98'),spec=rack(element,'SPECTRUM','10 BAND · Hz','0 0 360 145');
 const read=el('div','bw-meter-readout');meter.well.append(read);
 const bars=[],markers=[];
 for(const d of [-60,-48,-36,-24,-12,0])txt(meter.graph,28+(d+60)*26/60*12.3,10,d,8);
 for(let i=0;i<2;i++){const y=19+i*28;txt(meter.graph,5,y+12,i?'R':'L',10,'start');const row=[];for(let j=0;j<27;j++){const b=svg('rect',{x:23+j*12.3,y,width:9.8,height:15,rx:1.5,fill:'#28272a'});row.push(b);meter.graph.append(b)}bars.push(row);const marker=svg('rect',{x:23,y:y-1,width:2,height:17,fill:'#e8d9b7',visibility:'hidden'});markers.push(marker);meter.graph.append(marker)}
 for(let x=0;x<=360;x+=36)wave.graph.append(svg('path',{d:'M'+x+' 0V96',stroke:'#343135','stroke-width':.6}));
 for(let y=0;y<=96;y+=24)wave.graph.append(svg('path',{d:'M0 '+y+'H360',stroke:'#343135','stroke-width':.6}));
 const line=svg('path',{class:'bw-wave',d:'M0 48H360'});wave.graph.append(line);
 const bands=[];['32','63','125','250','500','1k','2k','4k','8k','16k'].forEach((f,i)=>{const row=[];for(let j=0;j<14;j++){const b=svg('rect',{x:12+i*34.4,y:116-j*7.6,width:24,height:5.5,rx:1,fill:'#29262a'});row.push(b);spec.graph.append(b)}bands.push(row);txt(spec.graph,24+i*34.4,139,f)});
 let o={bezel:'gold',color:'amber',leftDb:-120,rightDb:-120,peakLeftDb:-120,peakRightDb:-120,waveform:[],spectrum:[],...initial};
 function update(patch={}){
  o={...o,...patch};element.dataset.bezel=METALS.includes(o.bezel)?o.bezel:'gold';element.dataset.color=PALETTE.includes(o.color)?o.color:'amber';
  const levels=[db(o.leftDb),db(o.rightDb)],peaks=[db(o.peakLeftDb),db(o.peakRightDb)];
  levels.forEach((v,i)=>{bars[i].forEach((b,j)=>b.setAttribute('fill',v>=-60+j*60/26?(j>=25?'#db6a61':j>=21?'#dfb45e':'#75be82'):'#28272a'));markers[i].setAttribute('x',23+Math.max(0,Math.min(26,(peaks[i]+60)*26/60))*12.3);markers[i].setAttribute('visibility',peaks[i]>=-60?'visible':'hidden')});
  read.textContent=levels.map((v,i)=>(i?'R ':'L ')+(v<=-120?'≤ −120':v.toFixed(1))+' dBFS').join(' / ')+(levels.some(v=>v>=0)?' · FULL SCALE':'');
  const w=Array.from(o.waveform||[]).slice(0,2048);line.setAttribute('d',w.length>1?w.map((v,i)=>(i?'L':'M')+(i/(w.length-1)*360).toFixed(2)+' '+(48-46*sample(v)).toFixed(2)).join(' '):'M0 48H360');
  bands.forEach((row,i)=>{const n=Math.round(unit(o.spectrum?.[i])*14);row.forEach((b,j)=>{b.setAttribute('class',j<n?'bw-band-lit':'');b.setAttribute('fill','#29262a');b.setAttribute('opacity',j<n?.72+j*.019:1)})});
 }
 update();return{element,update};
}
