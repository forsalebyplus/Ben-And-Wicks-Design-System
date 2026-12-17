import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
// Minimal event harness for dependency-free testing. Browser semantics/layout are separately covered by Playwright.
class El {
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.style={vars:{},setProperty(k,v){this.vars[k]=v},removeProperty(k){delete this.vars[k]}};this.disabled=false;this.hidden=false;this.value='';this.textContent=''}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes]}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]}
 focus(){document.activeElement=this}
 contains(n){return this===n||this.children.some(e=>e.contains(n))}
 find(fn){if(fn(this))return this;for(const e of this.children){const n=e.find(fn);if(n)return n}}
 all(fn){return [...(fn(this)?[this]:[]),...this.children.flatMap(e=>e.all(fn))]}
 querySelector(selector){const key=selector.match(/data-date="([^"]+)"/)?.[1];return this.find(e=>e.dataset.date===key)}
 click(){if(!this.disabled)this.onclick?.({target:this})}
 key(key,shiftKey=false){this.onkeydown?.({key,shiftKey,preventDefault(){},stopPropagation(){}})}
}
globalThis.document={activeElement:null,createElement:t=>new El(t),listeners:new Set(),addEventListener(type,fn){this.listeners.add(fn)},removeEventListener(type,fn){this.listeners.delete(fn)}};
const source=await readFile(new URL('../web/dates.js',import.meta.url),'utf8');
const {createDatePicker,createDateRangePicker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
let calls=[];
const opt={today:'2026-12-16',value:'2026-12-19',defaultOpen:true,onChange:v=>calls.push(v)};
const c=createDatePicker(opt);
const find=(control,cls)=>control.element.find(e=>e.className===cls);
const day=(control,v)=>control.element.querySelector('[data-date="'+v+'"]');
const chosen=control=>control.element.all(e=>e.getAttribute('aria-pressed')==='true');
assert.equal(chosen(c).length,1);assert.equal(day(c,'2026-12-16').getAttribute('aria-current'),'date');
assert.equal(find(c,'bw-date-field').getAttribute('aria-expanded'),'true');day(c,'2026-12-21').click();
assert.equal(c.getValue(),'2026-12-21');assert.deepEqual(calls,['2026-12-21']);assert.equal(find(c,'bw-date-bezel').hidden,true);
find(c,'bw-date-field').key('ArrowDown');assert.equal(document.activeElement.dataset.date,'2026-12-21');document.activeElement.key('ArrowRight');assert.equal(document.activeElement.dataset.date,'2026-12-22');
document.activeElement.key('PageDown');assert.equal(document.activeElement.dataset.date,'2027-01-22');c.element.key('Escape');assert.equal(find(c,'bw-date-bezel').hidden,true);
assert.equal(c.setValue('2026-02-29'),false);assert.equal(c.setValue('2026-12-19'),true);assert.equal(calls.length,1);
c.update({name:'eventDate',bezel:'chrome',surface:'porcelain',selectedFaceColor:'#123456',motion:false,disabledDates:['2026-12-20']});c.open();
assert.equal(c.element.dataset.bezel,'chrome');assert.equal(c.element.dataset.motion,'false');assert.equal(c.element.style.vars['--date-selected-face'],'#123456');assert.equal(day(c,'2026-12-20').disabled,true);
assert.equal(c.element.find(e=>e.name==='eventDate').value,'2026-12-19');c.update({disabled:true});assert.equal(find(c,'bw-date-field').disabled,true);c.dispose();assert.equal(document.listeners.size,0);
const r=createDateRangePicker({start:'2026-12-18',end:'2026-12-23',today:'2026-12-16',defaultOpen:true,onChange:v=>calls.push(v)});
assert.equal(chosen(r).length,2);assert.equal(r.element.all(e=>e.dataset.inRange==='true').length,4);
day(r,'2026-12-27').click();assert.equal(find(r,'bw-date-apply').disabled,true);assert.equal(r.getValue().start,'2026-12-18');day(r,'2026-12-24').click();assert.equal(find(r,'bw-date-apply').disabled,false);assert.equal(r.element.all(e=>e.dataset.inRange==='true').length,2);
find(r,'bw-date-apply').click();assert.deepEqual(r.getValue(),{start:'2026-12-24',end:'2026-12-27',error:''});assert.equal(calls.at(-1).complete,true);
r.open();day(r,'2026-12-29').click();r.close();assert.equal(r.getValue().start,'2026-12-24');assert.equal(calls.length,2);
r.update({disabledDates:['2026-12-20']});r.setValue({start:'2026-12-18',end:'2026-12-19'});r.open();
day(r,'2026-12-19').click();day(r,'2026-12-22').click();assert.equal(find(r,'bw-date-apply').disabled,true);assert.equal(find(r,'bw-date-status').textContent,'The range includes an unavailable date.');
r.update({disabledDates:[],presentation:'inline'});assert.equal(find(r,'bw-date-field').hidden,true);assert.equal(find(r,'bw-date-bezel').hidden,false);assert.equal(document.listeners.size,0);
r.setValue({start:'2026-12-19',end:'2026-12-19'});assert.equal(chosen(r).length,1);assert.equal(find(r,'bw-date-status').textContent,'1 day selected');r.dispose();
console.log('PASS: actual factories in synthetic DOM; single, range draft/cancel/apply, keyboard, validation, material data, hidden values, listener disposal');
