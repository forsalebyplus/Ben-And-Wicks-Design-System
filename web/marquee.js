const SHAPES={"classic":"M45 22H555Q578 22 578 45V155Q578 178 555 178H45Q22 178 22 155V45Q22 22 45 22Z","capsule":"M100 22H500A78 78 0 0 1 500 178H100A78 78 0 0 1 100 22Z","beveled":"M65 22H535Q578 22 578 65V135Q578 178 535 178H65Q22 178 22 135V65Q22 22 65 22Z","arch":"M22 150V90Q22 48 72 39Q300 -5 528 39Q578 48 578 90V150Q578 178 550 178H50Q22 178 22 150Z","square":"M36 22H564Q578 22 578 36V164Q578 178 564 178H36Q22 178 22 164V36Q22 22 36 22Z"},LIGHTS={"warm":"#ffcf85","white":"#eaf2ff","amber":"#ffb648","ruby":"#ee767b","emerald":"#85d9a0","sapphire":"#83bafa","violet":"#c8a2ed"},METALS={"gold":["#e6ce9a","#9c793f","#68502a","#bd9d63","#dfc28d"],"chrome":["#e3e8ec","#929ba4","#565d66","#b0b9c1","#d9dfe5"],"rose":["#e4c0b2","#a97969","#6e4942","#c29486","#e0b6a7"],"bronze":["#d7b58a","#946b43","#503827","#b38b5c","#cda77b"],"nickel":["#a1a7af","#51565f","#292d34","#717781","#a1a7af"]},FACES={"burgundy":["#982e43","#4b0c19","#26040c","#661425","#ffe5ac"],"gold":["#fff0be","#d5aa51","#a87824","#c38c2e","#351805"],"ruby":["#e96976","#b82135","#650815","#9d1025","#fff2dd"],"emerald":["#64c68b","#218447","#074529","#16773c","#f2ffe6"],"sapphire":["#71bdf1","#2463b2","#102b68","#195296","#f1f7ff"],"violet":["#ce91ee","#8a37b4","#40145c","#71309a","#fff1ff"],"graphite":["#8e929b","#424752","#171a21","#30343e","#fff1d7"],"white":["#ffffff","#f9fafb","#dce1e6","#f2f4f6","#101216"],"black":["#26272b","#101114","#030405","#16171a","#ffffff"]};
const NS='http://www.w3.org/2000/svg';let seq=0;
function svg(tag,attrs={}){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e}
function el(tag,cls){const e=document.createElement(tag);e.className=cls;return e}
const own=(o,k,f)=>Object.hasOwn(o,k)?k:f;
function bounded(v,min,max,def){v=Number(v);return Number.isFinite(v)?Math.max(min,Math.min(max,v)):def}
export function createMarquee(initial={}){
 const element=el('div','bw-marquee'),id='bw-marquee-'+(++seq),s=svg('svg',{viewBox:'0 0 600 200','aria-hidden':'true'}),defs=svg('defs'),metal=svg('linearGradient',{id:id+'-metal',x1:0,y1:0,x2:0,y2:1}),face=svg('linearGradient',{id:id+'-face',x1:0,y1:0,x2:.2,y2:1});
 defs.append(metal,face);s.append(defs);
 const frame=svg('path',{'stroke-linejoin':'round'}),rim=svg('path',{fill:'none',stroke:'#e1d4bb','stroke-opacity':.25,'stroke-width':1.1,'stroke-linejoin':'round'}),inset=svg('path',{fill:'none',stroke:'#100e12','stroke-linejoin':'round'}),track=svg('path',{fill:'none',stroke:'#161318','stroke-linejoin':'round'}),accent=svg('path',{fill:'none',stroke:'#bfa775','stroke-opacity':.48,'stroke-width':1,'stroke-linejoin':'round'}),bulbs=svg('g');
 s.append(frame,rim,inset,track,accent,bulbs);
 const text=el('div','bw-marquee-text'),title=el('div','bw-marquee-title'),subtitle=el('div','bw-marquee-subtitle');text.append(title,subtitle);element.append(s,text);
 let o={title:'MIND THE ROOM',subtitle:'THE FINAL FIVE',shape:'classic',border:'bulbs',bezel:'gold',face:'burgundy',light:'warm',effect:'steady',brightness:.75,spacing:24,cycleMs:8200,paused:false,presence:'restrained',type:'theatrical',...initial},layout='';
 function stops(node,colors,offsets){node.replaceChildren(...colors.map((c,i)=>svg('stop',{offset:offsets[i],'stop-color':c})))}
 function update(patch={}){
  o={...o,...patch};const shape=own(SHAPES,o.shape,'classic'),border=['bulbs','double','inlay','plain','edge'].includes(o.border)?o.border:'bulbs',bezel=own(METALS,o.bezel,'gold'),f=own(FACES,o.face,'burgundy'),color=own(LIGHTS,o.light,'warm'),effect=['off','steady','breathe','chase','alternate'].includes(o.effect)?o.effect:'steady',spacing=bounded(o.spacing,18,46,24),cycle=bounded(o.cycleMs,5000,20000,8200),glow=bounded(o.brightness,0,1,.75);
  const show=o.presence==='showtime',path=SHAPES[shape],a=FACES[f];element.dataset.presence=show?'showtime':'restrained';stops(metal,METALS[bezel],[0,.23,.48,.84,1]);stops(face,a.slice(0,4),[0,.34,.88,1]);for(const p of [frame,rim,inset,track,accent])p.setAttribute('d',path);
  frame.setAttribute('fill','url(#'+id+'-face)');frame.setAttribute('stroke','url(#'+id+'-metal)');frame.setAttribute('stroke-width',border==='plain'?8:border==='edge'?11:show?32:26);
  inset.setAttribute('stroke-width',border==='bulbs'||border==='double'?(show?21:17):border==='inlay'?11:0);
  track.setAttribute('stroke-width',border==='bulbs'?(show?18:14):0);track.setAttribute('stroke',border==='bulbs'?'#201b1b':'transparent');
  rim.setAttribute('stroke-width',border==='plain'?1:1.2);
  accent.setAttribute('stroke',border==='edge'&&effect!=='off'?LIGHTS[color]:'#bfa775');accent.setAttribute('stroke-opacity',border==='edge'?String(.2+glow*.8):border==='double'||border==='inlay'?'.8':'0');accent.setAttribute('stroke-width',border==='edge'?3:1.6);
  const key=[shape,border,spacing,cycle,effect,show].join(':');
  if(layout!==key){layout=key;bulbs.replaceChildren();if(border==='bulbs'){
   // Geometry is computed from the actual outline path. SVG path geometry is supported in modern browsers.
   const length=frame.getTotalLength(),count=Math.max(12,Math.min(100,Math.round(length/spacing)));
   for(let i=0;i<count;i++){const p=frame.getPointAtLength(length*i/count),group=svg('g'),socket=svg('circle',{cx:p.x,cy:p.y,r:show?7.4:5.9,fill:'#100e11',stroke:'#9b886b','stroke-width':.65}),lamp=svg('circle',{cx:p.x,cy:p.y,r:show?5.2:3.7,class:'bw-lamp'}),core=svg('circle',{cx:p.x-.65,cy:p.y-.85,r:show?1.45:1.05,class:'bw-lamp-core'});lamp.style.setProperty('--delay',((effect==='alternate'?i%2/2:i/count)*-cycle)+'ms');group.append(socket,lamp,core);bulbs.append(group)}
  }}
  element.dataset.effect=effect;element.dataset.paused=String(o.paused===true);element.dataset.type=['theatrical','broadcast','modern'].includes(o.type)?o.type:'theatrical';element.style.setProperty('--lamp',LIGHTS[color]);element.style.setProperty('--glow',String(glow));element.style.setProperty('--cycle',cycle+'ms');element.style.setProperty('--ink',a[4]);title.textContent=String(o.title??'');subtitle.textContent=String(o.subtitle??'');
 }
 update();return{element,update};
}
