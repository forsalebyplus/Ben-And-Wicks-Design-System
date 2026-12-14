// Native inputs own keyboard, form submission and accessibility semantics. Art is decorative.
import {TOKENS} from './core-tokens.js';
export const INDICATORS=Object.freeze({checkbox:Object.freeze(['check','solid','x','dot','bar','contrast','ring','custom']),radio:Object.freeze(['dot','solid','ring','glow','gem','contrast','custom']),switch:Object.freeze(['solid','check','x','dot','contrast','custom'])});
const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const palette={gold:'#E4BD78',ivory:'#FFF4DC',black:'#17141A',white:'#FFFFFF',emerald:'#73DDA4',ruby:'#FF8493',sapphire:'#83C7FF',violet:'#D8A7F0',amber:'#FFC76B'};
const color=(v,f)=>hex(v)?v:palette[v]||f;
export function selectionVisual(kind='checkbox',props={}){
 const appearance=Object.hasOwn(TOKENS.appearance,props.appearance)?props.appearance:'mechanical',bezel=Object.hasOwn(TOKENS.materials.semanticFinish,props.bezel)?props.bezel:'gold';
 const surface=['smoked','porcelain','black','ivory'].includes(props.surface)?props.surface:'smoked';
 const face=color(props.faceColor,({smoked:'#151318',porcelain:'#F3F2EF',black:'#08080A',ivory:'#FFF0D4'})[surface]);
 const indicator=INDICATORS[kind]?.includes(props.indicator)?props.indicator:kind==='radio'?'dot':kind==='switch'?'solid':'check';
 const mark=color(props.indicatorColor,['porcelain','ivory'].includes(surface)?'#53350E':palette.gold);
 return {appearance,bezel,surface,face,indicator,mark,selectedFace:color(props.selectedFaceColor,mark),size:Math.min(48,Math.max(20,Number(props.size)||30)),motion:props.motion!==false};
}
export function nextSelection(kind,checked,mixed){return kind==='radio'?true:mixed?true:!checked}
const node=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
let seq=0;
const NS='http://www.w3.org/2000/svg';
function svgMark(shape){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const p=document.createElementNS(NS,'path');const paths={check:'M5 12l5 5L19 7',x:'M6 6l12 12M18 6L6 18',bar:'M5 12h14',gem:'M12 3l9 9-9 9-9-9z'};if(paths[shape]){p.setAttribute('d',paths[shape]);p.setAttribute('fill',shape==='gem'?'currentColor':'none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','2.8');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.append(p);return s}const c=document.createElementNS(NS,'circle');c.setAttribute('cx','12');c.setAttribute('cy','12');c.setAttribute('r',shape==='ring'?'7':'6');c.setAttribute('fill',shape==='ring'?'none':'currentColor');c.setAttribute('stroke','currentColor');c.setAttribute('stroke-width','2.6');s.append(c);return s}
function control(kind,initial={}){
 const id='bw-choice-'+(++seq),element=node('div','bw-selection'),label=node('label','bw-selection-label'),input=node('input','bw-selection-input'),housing=node('span','bw-selection-housing'),face=node('span','bw-selection-face'),mark=node('span','bw-selection-mark'),copy=node('span','bw-selection-copy'),title=node('span','bw-selection-title'),help=node('span','bw-selection-help'),error=node('span','bw-selection-error');
 input.type=kind==='radio'?'radio':'checkbox';if(kind==='switch')input.setAttribute('role','switch');input.id=id;label.htmlFor=id;help.id=id+'-help';error.id=id+'-error';housing.setAttribute('aria-hidden','true');face.append(mark);housing.append(face);copy.append(title,help,error);label.append(input,housing,copy);element.append(label);
 let p={label:kind,checked:false,indeterminate:false,disabled:false,readOnly:false,invalid:false,required:false,...initial};
 function paint(){
  const v=selectionVisual(kind,p),mixed=kind==='checkbox'&&!!p.indeterminate,blocked=!!p.disabled||!!p.loading;
  element.dataset.kind=kind;Object.assign(element.dataset,{appearance:v.appearance,bezel:v.bezel,surface:v.surface,indicator:mixed?'bar':v.indicator,motion:String(v.motion),mixed:String(mixed),checked:String(!!p.checked),invalid:String(!!p.invalid),readonly:String(!!p.readOnly),loading:String(!!p.loading),placement:p.labelPlacement==='left'?'left':'right'});
  for(const [k,x] of Object.entries({'--choice-face':v.face,'--choice-mark':v.mark,'--choice-selected':v.selectedFace,'--choice-size':v.size+'px','--choice-rim':TOKENS.materials.semanticFinish[v.bezel].rim}))element.style.setProperty(k,x);
  input.checked=!!p.checked;input.indeterminate=mixed;input.disabled=blocked;input.required=!!p.required;input.name=p.name??'';input.value=String(p.value??'on');input.setAttribute('aria-invalid',String(!!p.invalid));input.setAttribute('aria-disabled',String(blocked||!!p.readOnly));input.setAttribute('aria-busy',String(!!p.loading));
  title.textContent=String(p.label??'');help.textContent=String(p.description??'');error.textContent=String(p.error??'');help.hidden=!help.textContent;error.hidden=!error.textContent;input.setAttribute('aria-describedby',[!help.hidden?help.id:'',!error.hidden?error.id:''].filter(Boolean).join(' '));if(p.ariaLabel)input.setAttribute('aria-label',p.ariaLabel);else input.removeAttribute('aria-label');
  mark.replaceChildren();const shape=mixed?'bar':v.indicator;
  if(shape==='custom'){const art=p.renderIndicator?.({kind,checked:!!p.checked,indeterminate:mixed});if(art instanceof Node)mark.append(art);else mark.append(svgMark(kind==='radio'?'dot':'check'))}else if(!['solid','contrast'].includes(shape))mark.append(svgMark(shape));
 }
 // Read-only controls remain focusable but don't change. Native form reset is reconciled.
 input.addEventListener('click',e=>{if(p.readOnly){e.preventDefault();queueMicrotask(paint)}});
 input.addEventListener('change',()=>{if(p.readOnly||p.disabled||p.loading){paint();return}const checked=kind==='radio'?input.checked:nextSelection(kind,!!p.checked,!!p.indeterminate);p={...p,checked,indeterminate:false};paint();p.onChange?.(checked)});
 // A native radio arrow event changes another member. Group implementation owns reconciliation.
 function update(patch={}){p={...p,...patch};paint()}
 paint();return{element,input,update,getValue:()=>({checked:input.checked,indeterminate:input.indeterminate})}
}
export function createCheckbox(props={}){return control('checkbox',props)}
export function createRadio(props={}){return control('radio',props)}
export function createSwitch(props={}){return control('switch',props)}
export function createChoiceFieldset({label='Options',description='',error='',disabled=false}={}){
 const element=node('fieldset','bw-choice-fieldset'),legend=node('legend','',label),help=node('p','bw-fieldset-help',description),body=node('div','bw-choice-body'),msg=node('p','bw-fieldset-error',error);help.id='bw-group-help-'+(++seq);msg.id='bw-group-error-'+seq;element.append(legend,help,body,msg);
 function update(p={}){if(p.label!==undefined)legend.textContent=p.label;if(p.description!==undefined)help.textContent=p.description;if(p.error!==undefined)msg.textContent=p.error;if(p.disabled!==undefined)element.disabled=!!p.disabled;help.hidden=!help.textContent;msg.hidden=!msg.textContent;element.setAttribute('aria-describedby',[!help.hidden?help.id:'',!msg.hidden?msg.id:''].filter(Boolean).join(' '));element.setAttribute('aria-invalid',String(!msg.hidden))}
 update({disabled});return{element,body,update}
}
export function createRadioGroup({items=[],value=null,name='bw-radio-group-'+(++seq),onChange=()=>{},label='Choose one',required=false,...options}={}){
 const group=createChoiceFieldset({label,...options}),controls=[];let selected=value;const valid=new Set(items.map(i=>i.id));if(valid.size!==items.length)throw Error('Unique item IDs required');
 function setValue(v,notify=false){if(v!==null&&!valid.has(v))return;selected=v;for(const {item,c} of controls)c.update({checked:item.id===selected});if(notify)onChange(v)}
 for(const item of items){const c=createRadio({...options,...item,label:item.label,value:item.id,name,required,checked:item.id===selected,disabled:!!item.disabled||!!options.disabled,onChange:()=>setValue(item.id,true)});controls.push({item,c});group.body.append(c.element)}
 return{element:group.element,setValue,getValue:()=>selected,updateVisual(p){for(const {c} of controls)c.update(p)},updateGroup:group.update}
}
export function createCheckboxGroup({items=[],value=[],name='bw-checkbox-group-'+(++seq),max=Infinity,onChange=()=>{},label='Choose options',...options}={}){
 const group=createChoiceFieldset({label,...options}),controls=[];const valid=new Set(items.map(i=>i.id));if(valid.size!==items.length)throw Error('Unique item IDs required');let selected=new Set(value.filter(v=>valid.has(v)).slice(0,max));
 function setValue(v,notify=false){selected=new Set(v.filter(x=>valid.has(x)).slice(0,max));for(const {item,c} of controls)c.update({checked:selected.has(item.id),disabled:!!item.disabled||!!options.disabled||(!selected.has(item.id)&&selected.size>=max)});if(notify)onChange([...selected])}
 for(const item of items){const c=createCheckbox({...options,...item,label:item.label,name,value:item.id,checked:selected.has(item.id),onChange:checked=>{const next=new Set(selected);checked?next.add(item.id):next.delete(item.id);setValue([...next],true)}});controls.push({item,c});group.body.append(c.element)}setValue([...selected]);return{element:group.element,setValue,getValue:()=>[...selected],updateVisual(p){for(const {c} of controls)c.update(p)},updateGroup:group.update}
}
