const clamp=(v,lo,hi,f=lo)=>Number.isFinite(Number(v))?Math.max(lo,Math.min(hi,Number(v))):f;
const elem=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
const NS='http://www.w3.org/2000/svg';let serial=0;
function vec(tag,attrs={}){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e}
function text(svg,x,y,s,size=9,fill='#d6cbbc'){const t=vec('text',{x,y,'text-anchor':'middle','font-size':size,fill});t.textContent=s;svg.append(t);return t}
function button(label,action,aria=label){const b=elem('button','',label);b.type='button';b.setAttribute('aria-label',aria);b.onclick=action;return b}
function range({label,min,max,step,value,onInput}){const i=elem('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=value;i.setAttribute('aria-label',label);i.oninput=()=>onInput(Number(i.value));return i}
// Rotary origin and value math is shared by the track, arc, reset and detent.
export function rotaryGeometry({min=-100,max=100,step=1,origin='min',value=min,detent=origin==='center',detentWindow=2,snap=false}={}){
 if(![min,max,step].every(Number.isFinite)||!(max>min&&step>0))throw Error('Invalid rotary range');
 if(origin!=='min'&&origin!=='center'&&!(typeof origin==='number'&&Number.isFinite(origin)))throw Error('Invalid rotary origin');
 if(origin==='center'&&!(min<0&&max>0))throw Error('Center origin requires min < 0 < max');
 const neutral=origin==='min'?min:origin==='center'?0:origin;
 if(neutral<min||neutral>max)throw Error('Rotary origin outside range');
 const eps=1e-9*Math.max(1,Math.abs(min),Math.abs(max));
 const quantize=n=>Math.min(max,Math.max(min,Number((min+Math.round((clamp(n,min,max)-min)/step)*step).toPrecision(14))));
 if(Math.abs(quantize(neutral)-neutral)>eps)throw Error('Rotary origin must align with step');
 let v=quantize(value);if(snap&&detent&&Math.abs(v-neutral)<=Math.max(0,Number.isFinite(detentWindow)?detentWindow:2)&&v!==min&&v!==max)v=neutral;
 const fraction=n=>(n-min)/(max-min),angle=n=>origin==='center'?(n<0?135*n/Math.abs(min):135*n/max):-135+270*fraction(n);
 const a=fraction(neutral),b=fraction(v),start=Math.min(a,b),end=Math.max(a,b);
 return{value:Object.is(v,-0)?0:v,neutral,originFraction:a,valueFraction:b,start,end,originAngle:angle(neutral),valueAngle:angle(v),lit:v!==neutral,atOrigin:v===neutral};
}
function rotaryArc(from,to){if(from===to)return '';const rad=a=>a*Math.PI/180,point=a=>[60+46*Math.sin(rad(a)),60-46*Math.cos(rad(a))].map(n=>Number(n.toFixed(5))).join(' ');return 'M '+point(from)+' A 46 46 0 '+(Math.abs(to-from)>180?1:0)+' '+(to>from?1:0)+' '+point(to)}
export function createRotary(options={}){
 const {label='Pan',min=-100,max=100,step=1,value=0,origin='min',detent=origin==='center',detentWindow=2,format=v=>v===0?'C':Math.abs(v)+(v<0?' L':' R'),formatAccessible,onChange=()=>{}}=options;
 const modern=Object.hasOwn(options,'origin'),config={min,max,step,origin,detent,detentWindow};
 const initial=rotaryGeometry({...config,value});
 const element=elem('div','bw-rotary'),title=elem('div','bw-control-label',label),read=elem('div','bw-readout'),dial=elem('div','bw-dial'),s=vec('svg',{viewBox:'0 0 120 120','aria-hidden':'true'}),id='bw-knob-'+(++serial),defs=vec('defs'),g=vec('linearGradient',{id,x1:0,y1:0,x2:1,y2:1});
 ['#b8b4ae','#777471','#3a393b','#8b8781'].forEach((c,i)=>g.append(vec('stop',{offset:i/3,'stop-color':c})));defs.append(g);s.append(defs);
 for(let i=0;i<=18;i++){const a=-135+i*15;s.append(vec('line',{x1:60,y1:8,x2:60,y2:i%3===0?16:13,stroke:i%3===0?'#c8b99f':'#888078','stroke-width':i%3===0?1.5:1,transform:'rotate('+a+' 60 60)'}))}
 const arc=vec('path',{class:'bw-rotary-arc',fill:'none','stroke-width':3,'stroke-linecap':'butt'}),tick=vec('line',{class:'bw-rotary-origin-tick',x1:60,y1:6,x2:60,y2:18,'stroke-width':2.5,transform:'rotate('+initial.originAngle+' 60 60)'});
 if(modern){s.append(arc);if(origin!=='min')s.append(tick)}
 s.append(vec('circle',{cx:60,cy:60,r:42,fill:'url(#'+id+')',stroke:'#a8a39b','stroke-width':.8}),vec('circle',{cx:60,cy:60,r:36,fill:'#111113',stroke:'#0b0b0d','stroke-width':2}));
 const cap=vec('g');cap.append(vec('circle',{cx:60,cy:60,r:33,fill:'#353437',stroke:'#77726e','stroke-width':1}));for(let i=0;i<36;i++)cap.append(vec('line',{x1:60,y1:28,x2:60,y2:33,stroke:'#6e6a66','stroke-width':1.5,transform:'rotate('+i*10+' 60 60)'}));cap.append(vec('circle',{cx:60,cy:60,r:27,fill:'#2c2b2e',stroke:'#4d4b4b','stroke-width':.8}),vec('line',{x1:60,y1:33,x2:60,y2:45,stroke:'#e3d2b0','stroke-width':3.5,'stroke-linecap':'round'}));s.append(cap);dial.append(s);
 let v=initial.value,rangePointer=null,drag=null,lastTap=null,lastTouchReset=-Infinity;const input=range({label,min,max,step,value:v,onInput:n=>setValue(n,true,!!rangePointer)});
 element.append(title,dial,input,read);
 element.dataset.origin=origin==='min'?'min':origin==='center'?'center':'numeric';element.dataset.originTrack=String(modern);element.dataset.detent=String(!!detent);
 function setValue(n,notify=false,snap=false){
  let g=rotaryGeometry({...config,value:n,snap});
  input.value=String(g.value);v=Number(input.value);if(v!==g.value)g=rotaryGeometry({...config,value:v});
  const f=String(format(v));read.textContent=f;
  const spoken=formatAccessible?String(formatAccessible(v)):origin==='center'?(f==='C'?'Centre':/^([\d.]+) L$/.test(f)?f.replace(' L',' left'):/^([\d.]+) R$/.test(f)?f.replace(' R',' right'):f):f;
  input.setAttribute('aria-valuetext',spoken);
  cap.setAttribute('transform','rotate('+g.valueAngle+' 60 60)');
  if(modern){element.style.setProperty('--rotary-fill-start',g.start*100+'%');element.style.setProperty('--rotary-fill-end',g.end*100+'%');element.style.setProperty('--rotary-origin-position',g.originFraction*100+'%');element.style.setProperty('--rotary-tick-offset',(6-12*g.originFraction)+'px');for(const [key,fraction] of [['start',g.start],['end',g.end]])element.style.setProperty('--rotary-paint-'+key,'calc('+fraction*100+'% + '+(7-14*fraction)+'px)');element.dataset.atOrigin=String(g.atOrigin);arc.setAttribute('d',rotaryArc(g.originAngle,g.valueAngle));arc.style.visibility=g.lit?'visible':'hidden'}
  if(notify)onChange(v)
 }
 function reset(){rangePointer=null;drag=null;setValue(initial.neutral,true)}
 function tap(e){if(!modern||e.pointerType!=='touch')return;const now=performance.now(),last=lastTap;lastTap={time:now,x:e.clientX,y:e.clientY,target:e.currentTarget};if(last&&last.target===e.currentTarget&&now-last.time<=320&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<=24){lastTap=null;lastTouchReset=now;reset()}}
 dial.onpointerdown=e=>{if(e.button!==0||e.isPrimary===false)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,value:v};dial.setPointerCapture?.(e.pointerId);input.focus({preventScroll:true});e.preventDefault()};
 dial.onpointermove=e=>{if(drag?.id===e.pointerId)setValue(drag.value+(drag.y-e.clientY)*(max-min)/150,true,true)};
 dial.onpointerup=e=>{const d=drag;drag=null;if(d?.id===e.pointerId&&Math.hypot(d.x-e.clientX,d.y-e.clientY)<=6)tap(e)};
 dial.onpointercancel=()=>{drag=null;lastTap=null};dial.onlostpointercapture=()=>{drag=null};
 input.addEventListener('pointerdown',e=>{if(e.button===0&&e.isPrimary!==false)rangePointer={id:e.pointerId,x:e.clientX,y:e.clientY}});
 input.addEventListener('pointerup',e=>{const p=rangePointer;rangePointer=null;if(p?.id===e.pointerId&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<=6)tap(e)});
 input.addEventListener('pointercancel',()=>{rangePointer=null;lastTap=null});input.addEventListener('lostpointercapture',()=>{rangePointer=null});input.addEventListener('blur',()=>{rangePointer=null});
 input.addEventListener('keydown',e=>{rangePointer=null;if(modern&&e.key==='Delete'){e.preventDefault();reset()}});
 if(modern){dial.addEventListener('dblclick',e=>{e.preventDefault();if(e.pointerType!=='touch'&&performance.now()-lastTouchReset>400)reset()});input.addEventListener('dblclick',e=>{e.preventDefault();if(e.pointerType!=='touch'&&performance.now()-lastTouchReset>400)reset()})}
 setValue(v);return{element,input,setValue,getValue:()=>v}
}
export function createPeakColumn(){const element=elem('div','bw-meter-column');element.setAttribute('aria-hidden','true');const cells=Array.from({length:20},(_,i)=>{const e=elem('span','bw-segment');e.dataset.zone=i>=18?'hot':i>=15?'warn':'normal';element.append(e);return e});function update(db){db=clamp(db,-120,0,-120);cells.forEach((e,i)=>e.dataset.lit=String(db>=-60+i*60/19))}update(-120);return{element,update}}
export function createFader({label='Level',value=-6,min=-60,max=6,step=1,capStyle='metal',onChange=()=>{}}={}){
 if(!(max>min&&step>0))throw Error('Invalid fader range');const element=elem('div','bw-fader'),name=elem('div','bw-control-label',label),rail=elem('div','bw-fader-rail'),scale=elem('div','bw-fader-scale'),read=elem('div','bw-readout'),meter=createPeakColumn();
 for(let i=0;i<7;i++){const mark=Math.round(max-i*(max-min)/6);scale.append(elem('span','',mark===min?'MIN':String(mark)))}
 let v=clamp(value,min,max);const input=range({label,min,max,step,value:v,onInput:n=>setValue(n,true)});input.setAttribute('aria-orientation','vertical');rail.append(scale,input,meter.element);element.append(name,rail,read);
 function setValue(n,notify=false){v=clamp(min+Math.round((clamp(n,min,max)-min)/step)*step,min,max);input.value=v;read.textContent=v===min?'−∞':(v>0?'+':'')+v+' dB';input.setAttribute('aria-valuetext',read.textContent);if(notify)onChange(v)}function setCapStyle(style){element.dataset.cap=['metal','transparent','solid'].includes(style)?style:'metal'}setCapStyle(capStyle);setValue(v);return{element,input,setValue,getValue:()=>v,updatePeak:meter.update,setCapStyle}
}
export function createAnalogMeter({label='Output',value=-20}={}){
 const element=elem('div','bw-vu'),s=vec('svg',{viewBox:'0 0 300 160',role:'img','aria-label':label+' level'}),defs=vec('defs'),id='bw-vu-'+(++serial),g=vec('linearGradient',{id,x1:0,y1:0,x2:0,y2:1});['#e1cb9f','#c9ac78','#b18d57'].forEach((c,i)=>g.append(vec('stop',{offset:i/2,'stop-color':c})));defs.append(g);s.append(defs,vec('rect',{x:5,y:5,width:290,height:150,rx:6,fill:'url(#'+id+')'}));
 const angle=v=>-58+(v+20)/23*116;
 for(let i=0;i<=23;i++){const v=i-20,a=angle(v),major=[-20,-10,-7,-5,-3,0,3].includes(v);s.append(vec('line',{x1:150,y1:33,x2:150,y2:major?45:39,stroke:v>=0?'#9b302c':'#4b3926','stroke-width':major?2:1,transform:'rotate('+a+' 150 146)'}));if(major){const rad=a*Math.PI/180;text(s,150+91*Math.sin(rad),146-91*Math.cos(rad),v>0?'+'+v:v,9,v>=0?'#8b2926':'#493622')}}
 text(s,150,111,'VU',21,'#4d3923');text(s,150,126,'RELATIVE LEVEL',8,'#5b442a');
 const needle=vec('line',{x1:150,y1:146,x2:150,y2:35,stroke:'#9b332c','stroke-width':2.3,'stroke-linecap':'round',class:'bw-needle'});s.append(needle,vec('circle',{cx:150,cy:146,r:6,fill:'#4d3a29'}));element.append(s,elem('div','bw-vu-label',label));
 function update(v){v=clamp(v,-20,3,-20);needle.style.transform='rotate('+angle(v)+'deg)';s.setAttribute('aria-label',label+' relative level '+v.toFixed(1)+' VU')}update(value);return{element,update}
}
export function createSegmentedSwitch({label='Mode',options=['Stereo','Mono'],value=options[0],onChange=()=>{}}={}){
 const element=elem('div','bw-segments');element.setAttribute('role','group');element.setAttribute('aria-label',label);let selected=value;const buttons=options.map(o=>button(o,()=>setValue(o,true),label+': '+o));element.append(...buttons);function setValue(v,notify=false){if(!options.includes(v))return;selected=v;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(options[i]===v)));if(notify)onChange(v)}setValue(options.includes(value)?value:options[0]);return{element,setValue,getValue:()=>selected}
}
export function createMixer({channels=[{id:'music',label:'Music',gain:-12},{id:'effects',label:'Effects',gain:-6},{id:'voice',label:'Voice',gain:-3},{id:'ambient',label:'Ambient',gain:-18}],onChange=()=>{}}={}){
 const element=elem('div','bw-mixer'),strips=new Map();let masterGain=-6,mode='Stereo';
 function snapshot(){return{channels:[...strips].map(([id,s])=>({id,gain:s.gain,pan:s.pan,muted:s.muted,solo:s.solo})),masterGain,mode}}
 function notify(){refresh();onChange(snapshot())}
 function refresh(){const solo=[...strips.values()].some(s=>s.solo);for(const s of strips.values()){const inactive=s.muted||(solo&&!s.solo);s.element.dataset.muted=String(inactive);s.state.textContent=s.muted?'MUTED':solo&&!s.solo?'SOLO EXCLUDED':s.solo?'SOLO':'ACTIVE';s.mute.setAttribute('aria-pressed',String(s.muted));s.soloButton.setAttribute('aria-pressed',String(s.solo))}}
 for(const c of channels){const strip=elem('div','bw-channel'),title=elem('div','bw-strip-title',c.label),state=elem('div','bw-state');const data={element:strip,state,gain:clamp(c.gain??-6,-60,6),pan:0,muted:false,solo:false};const knob=createRotary({label:c.label+' pan',origin:'center',onChange:v=>{data.pan=v;notify()}}),fader=createFader({label:c.label+' level',value:data.gain,onChange:v=>{data.gain=v;notify()}}),buttons=elem('div','bw-strip-buttons');data.mute=button('M',()=>{data.muted=!data.muted;notify()},c.label+' mute');data.soloButton=button('S',()=>{data.solo=!data.solo;notify()},c.label+' solo');data.fader=fader;buttons.append(data.mute,data.soloButton);strip.append(title,knob.element,fader.element,buttons,state);element.append(strip);strips.set(c.id,data)}
 const master=elem('div','bw-channel'),masterFader=createFader({label:'Master level',value:masterGain,onChange:v=>{masterGain=v;notify()}}),modeSwitch=createSegmentedSwitch({label:'Output mode',onChange:v=>{mode=v;notify()}});master.append(elem('div','bw-strip-title','MASTER'),masterFader.element,modeSwitch.element);element.append(master);refresh();
 function updateMeters(levels={},masterDb=-120){for(const [id,s] of strips)s.fader.updatePeak(levels[id]??-120);masterFader.updatePeak(masterDb)}
 function setCapStyle(style){for(const s of strips.values())s.fader.setCapStyle(style);masterFader.setCapStyle(style)}return{element,getState:snapshot,updateMeters,setCapStyle}
}
