import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../web/cue-director.js',import.meta.url),'utf8');
const {createCueDirector,compileCues,sampleCues}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
let now=0,serial=0,frames=new Map(),events=[],progress=[];
const clock={now:()=>now,request:f=>{frames.set(++serial,f);return serial},cancel:id=>frames.delete(id)};
function step(ms){now+=ms;const batch=[...frames.values()];frames.clear();batch.forEach(f=>f())}
const cues=[{id:'move',track:'motion',kind:'continuous',at:0,duration:100},{id:'sound',track:'audio',kind:'event',at:50},{id:'ready',track:'content',kind:'event',at:100,essential:true}];
const d=createCueDirector({clock,adapters:{motion:{render:(c,v)=>progress.push(v.progress)},audio:{fire:c=>events.push(c.id)},content:{fire:c=>events.push(c.id)}}});
const flush=()=>new Promise(r=>setTimeout(r,0));
let p=d.play({cues,profile:'broadcast'});await flush();assert.equal(d.getState().phase,'playing');step(50);assert.deepEqual(events,['sound']);d.pause();step(1000);assert.equal(d.getState().elapsed,50);d.resume();step(50);assert.equal((await p).status,'completed');assert.deepEqual(events,['sound','ready']);assert.equal(progress.at(-1),1);
events=[];p=d.play({cues,profile:'broadcast'});await flush();d.settle();assert.equal((await p).status,'completed');assert.deepEqual(events,['ready']);
p=d.play({cues,prepare:()=>Promise.reject(Error('fail'))});assert.equal((await p).status,'failed');
p=d.play({cues,prepare:()=>new Promise(()=>{})});const next=d.play({cues,profile:'broadcast',sound:false});assert.equal((await p).status,'cancelled');await flush();step(100);assert.equal((await next).status,'completed');assert.equal(events.includes('sound'),false);
const u=compileCues(cues,{profile:'utility',reducedMotion:true});assert.equal(u[0].duration,0);assert.equal(u.find(c=>c.id==='sound').enabled,false);assert.equal(u.find(c=>c.id==='ready').at,100);assert.equal(sampleCues(u,0)[0].progress,1);d.dispose();
console.log('PASS: profile scaling, pause/resume, cancellation, readiness failure, settle, mute, silent scrub');
