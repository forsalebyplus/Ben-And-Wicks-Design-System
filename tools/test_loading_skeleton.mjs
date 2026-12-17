import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
// A small DOM harness exercises the real factory's synchronous state and resource lifecycle.
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.style={};this.attributes={};this.textWrites=0;this.hidden=false;this._text=''}
 get textContent(){return this._text}
 set textContent(v){this._text=v;this.textWrites++}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n)}}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this)}
 setAttribute(k,v){this.attributes[k]=String(v)}
 getAttribute(k){return this.attributes[k]??null}
}
const listeners=new Set(),observers=new Set();
globalThis.document={hidden:false,createElement:t=>new Element(t),addEventListener:(event,cb)=>{assert.equal(event,'visibilitychange');listeners.add(cb)},removeEventListener:(event,cb)=>listeners.delete(cb)};
globalThis.IntersectionObserver=class{
 constructor(callback){this.cb=callback;observers.add(this)}
 observe(target){this.target=target}
 disconnect(){observers.delete(this)}
 notify(isIntersecting){this.cb([{target:this.target,isIntersecting}])}
};
const source=await readFile(new URL('../web/completion.js',import.meta.url),'utf8');
const {createLoadingState,SKELETON_ANIMATIONS}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
assert.deepEqual(SKELETON_ANIMATIONS,['shimmer','pulse','still']);
const c=createLoadingState(),root=c.element,[status,...lines]=root.children;
assert.equal(root.dataset.animation,'pulse');assert.equal(root.dataset.motion,'true');assert.equal(root.hidden,false);assert.equal(root.getAttribute('aria-busy'),'true');assert.equal(status.getAttribute('role'),'status');assert.equal(status.textContent,'Loading');
assert.deepEqual(lines.map(x=>x.style.width),['100%','87%','74%']);assert(lines.every(x=>x.getAttribute('aria-hidden')==='true'));assert.equal(listeners.size,1);assert.equal(observers.size,1);
const writes=status.textWrites;
c.update({animation:'shimmer'});assert.equal(root.dataset.animation,'shimmer');assert.deepEqual(root.children,[status,...lines]);assert.equal(status.textWrites,writes);assert.equal(listeners.size,1);assert.equal(observers.size,1);
const observer=[...observers][0];observer.notify(false);assert.equal(root.dataset.offscreen,'true');observer.notify(true);assert.equal(root.dataset.offscreen,'false');
document.hidden=true;for(const l of listeners)l();assert.equal(root.dataset.documentHidden,'true');document.hidden=false;for(const l of listeners)l();assert.equal(root.dataset.documentHidden,'false');
c.update({motion:false});assert.equal(root.dataset.motion,'false');assert.equal(listeners.size,0);assert.equal(observers.size,0);assert.equal(root.dataset.animation,'shimmer');
c.update({animation:'pulse',motion:true});assert.equal(listeners.size,1);observer.notify(false);assert.equal(root.dataset.offscreen,'false','disconnected observers cannot mutate the newly active instance');
c.update({animation:'still'});assert.equal(root.dataset.animation,'still');assert.equal(listeners.size,0);assert.equal(observers.size,0);
c.update({animation:'shimmer'});c.setLoading(false);assert.equal(root.hidden,true);assert.equal(root.getAttribute('aria-busy'),'false');assert.equal(listeners.size,0);assert.equal(observers.size,0);
c.update({loading:true});assert.equal(root.hidden,false);assert.equal(root.getAttribute('aria-busy'),'true');assert.equal(listeners.size,1);
assert.throws(()=>c.update({animation:'flash'}),RangeError);assert.equal(root.dataset.animation,'shimmer');assert.throws(()=>c.update({motion:'false'}),TypeError);
assert.equal(status.textWrites,writes);c.update({label:'Loading rooms',lines:5});assert.equal(status.textWrites,writes+1);assert.equal(root.children.length,6);assert.deepEqual(root.children.slice(1,4),lines);
c.destroy();assert.equal(root.dataset.disposed,'true');assert.equal(listeners.size,0);assert.equal(observers.size,0);c.dispose();c.update({animation:'pulse'});assert.equal(root.dataset.animation,'shimmer');
const still=createLoadingState({animation:'still'}),motionless=createLoadingState({animation:'shimmer',motion:false}),hidden=createLoadingState({animation:'pulse',loading:false});
assert.equal(listeners.size,0);assert.equal(observers.size,0);assert.equal(hidden.element.hidden,true);still.destroy();motionless.dispose();hidden.destroy();
console.log('PASS: loading defaults, geometry, mode/motion/update identity, status semantics, visibility and observer/listener disposal');
