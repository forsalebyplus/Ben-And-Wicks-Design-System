/** No runtime dependencies. Visual controls only; game state belongs to the caller. */
const FACES=new Set(['ruby','sapphire','emerald','violet','gold']);
const BEZELS=new Set(['gold','rose','chrome','bronze','nickel']);
const PANEL_FACES=new Set(["burgundy","gold","ruby","emerald","sapphire","violet","graphite","white","black"]);
const STATES=new Set(['idle','ready','pending','won','locked']);
function make(tag,cls){const e=document.createElement(tag);e.className=cls;return e}
function decoration(cls){const e=make('span',cls);e.setAttribute('aria-hidden','true');return e}
function cssUrl(value){return 'url('+JSON.stringify(String(value))+')'}
/** onBuzz fires on intentional press-in, not on animation completion. Caller decides who wins. */
function createBuzzer(initial={}){
 const el=make('button','bw-buzzer');el.type='button';
 for(const c of ['bw-halo','bw-rim','bw-well','bw-dome','bw-ring'])el.append(decoration(c));
 let o={face:'ruby',bezel:'gold',state:'ready',label:'Buzz in',glow:true,...initial};
 function clear(){el.dataset.held='false'}
 function update(patch={}){
  o={...o,...patch};const state=STATES.has(o.state)?o.state:'idle';
  el.dataset.state=state;el.dataset.face=FACES.has(o.face)?o.face:'ruby';el.dataset.bezel=BEZELS.has(o.bezel)?o.bezel:'gold';el.dataset.glow=String(o.glow!==false);
  el.setAttribute('aria-label',o.label+' — '+state);el.setAttribute('aria-disabled',String(state!=='ready'));
  if(state==='idle'||state==='locked'||state==='won')clear();
  const skinned=Boolean(o.housingArt&&o.domeArt);el.dataset.skinned=String(skinned);
  if(skinned){el.style.setProperty('--housing-art',cssUrl(o.housingArt));el.style.setProperty('--dome-art',cssUrl(o.domeArt))}
  else{el.style.removeProperty('--housing-art');el.style.removeProperty('--dome-art')}
 }
 function activate(){if(el.dataset.state!=='ready')return;el.dataset.held='true';o.onBuzz?.()}
 el.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||el.dataset.state!=='ready')return;el.setPointerCapture?.(e.pointerId);activate()});
 for(const ev of ['pointerup','pointercancel','lostpointercapture','blur'])el.addEventListener(ev,clear);
 el.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)activate()}});
 el.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();clear()}});
 // Screen-reader/programmatic click fallback; ordinary pointer clicks must not dispatch again.
 el.addEventListener('click',e=>{if(e.detail===0&&el.dataset.held!=='true'){activate();clear()}});
 update();return {element:el,update};
}
/** Only supply answer and points after the authoritative public reveal. */
function createAnswerPanel(initial={}){
 const el=make('div','bw-answer');el.setAttribute('role','group');
 const well=decoration('bw-answer-well'),rotor=decoration('bw-answer-rotor'),front=make('span','bw-answer-side bw-answer-front'),back=make('span','bw-answer-side bw-answer-back'),answer=make('span','bw-answer-text'),points=make('span','bw-answer-points');
 back.append(answer,points);rotor.append(front,back);el.append(well,rotor);
 let o={rank:1,revealed:false,motion:true,bezel:'gold',concealedFace:'burgundy',revealedFace:'gold'};
 function update(patch={}){
  o={...o,...patch};const show=o.revealed===true;
  // Never keep unrevealed answer data in this component's state or DOM.
  if(!show){delete o.answer;delete o.points}
  front.textContent=String(o.rank);answer.textContent=show?String(o.answer??''):'';points.textContent=show?String(o.points??''):'';
  el.dataset.revealed=String(show);el.dataset.motion=String(o.motion!==false);
  el.dataset.bezel=BEZELS.has(o.bezel)?o.bezel:'gold';
  el.dataset.concealedFace=PANEL_FACES.has(o.concealedFace)?o.concealedFace:'burgundy';
  el.dataset.revealedFace=PANEL_FACES.has(o.revealedFace)?o.revealedFace:'gold';
  el.setAttribute('aria-label',show?'Answer '+o.rank+': '+answer.textContent+', '+points.textContent+' points':'Answer '+o.rank+', concealed');
 }
 update(initial);return {element:el,update};
}
export {createBuzzer,createAnswerPanel};
