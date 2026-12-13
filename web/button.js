/** Framework-neutral control. Selection is controlled by the caller, never inferred from focus. */
export function createButton(options={}) {
 const b=document.createElement('button');b.type='button';b.className='bw-control';
 const well=document.createElement('span');well.className='bw-well';well.setAttribute('aria-hidden','true');
 const cap=document.createElement('span');cap.className='bw-cap';const label=document.createElement('span');label.className='bw-label';
 const knob=document.createElement('span');knob.className='bw-knob';knob.setAttribute('aria-hidden','true');cap.append(label);b.append(well,cap);
 let o={label:'Join the Room',face:'gold',bezel:'gold',mode:'momentary',selected:false,disabled:false,loading:false,glow:true,...options};
 function update(next={}) {o={...o,...next};Object.assign(b.dataset,{face:o.face,bezel:o.bezel,mode:o.mode,glow:String(o.glow),preview:o.preview||''});b.disabled=!!(o.disabled||o.loading);b.setAttribute('aria-busy',String(!!o.loading));b.removeAttribute('aria-pressed');b.removeAttribute('aria-checked');b.removeAttribute('role');b.setAttribute('aria-label',o.label);label.textContent=o.label;
 if(o.mode==='latch')b.setAttribute('aria-pressed',String(!!o.selected));if(o.mode==='switch'){b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!o.selected));cap.append(knob)}else knob.remove();
 if(o.loading){const spin=document.createElement('span');spin.className='bw-spin';spin.setAttribute('aria-hidden','true');label.append(spin)}
 }
 b.addEventListener('click',()=>{if(b.disabled)return;if(o.mode==='momentary')o.onPress?.();else o.onChange?.(!o.selected)});update();return {element:b,update};
}

