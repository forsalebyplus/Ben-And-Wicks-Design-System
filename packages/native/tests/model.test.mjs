import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ledModel,flipModel,answerModel,buttonModel,activateButton,buttonRadii} from '../src/model.ts';
import {visualTokens as T} from '../src/visual-tokens.generated.ts';
test('LED timer punctuation, padding, segments and vector positions',()=>{
 const a=ledModel({value:'1:18',cells:3,label:'TIME',color:'ice',bezel:'nickel'});
 assert.equal(a.formatted,'1:18');assert.equal(a.width,216);assert.deepEqual(a.items.map(c=>c.x),[4,68,87,151]);assert.deepEqual(a.items[1].dots,[32,63]);assert.equal(a.ariaLabel,'TIME: 1:18');
 assert.equal(ledModel({value:'595',cells:4}).formatted,' 595');assert.equal(ledModel({value:'1.2',cells:3}).formatted,' 1.2');
 assert.equal(ledModel({value:'-2',cells:3}).formatted,' -2');assert.equal(ledModel({value:'0',cells:1}).items[0].active,'abcdef');
});
test('LED limits, invalid, power, brightness, enum handling',()=>{
 for(const v of ['ABC','12345','','1:2:3:4:5'])assert.equal(ledModel({value:v,cells:3}).formatted,'---');
 assert.equal(ledModel({value:'595',cells:2}).ariaLabel,'SCORE: value out of range');assert.equal(ledModel({value:'9',power:false}).ariaLabel,'SCORE: display off');
 assert.equal(ledModel({cells:99}).cells,12);assert.equal(ledModel({cells:0}).cells,4);assert.equal(ledModel({brightness:0}).brightness,.25);assert.equal(ledModel({brightness:2}).brightness,1);
 assert.equal(ledModel({color:'fake',bezel:'bad'}).color,'amber');assert.equal(ledModel({bezel:'nickel'}).bezel,'nickel');assert.equal(ledModel().glow,false);
});
test('flap masked letters and punctuation match web; TV sizing is independent',()=>{
 const m=flipModel({value:'G__P',label:'Hint',cellWidth:100,glyphSize:64,motion:false,bezel:'nickel',face:'graphite'});
 assert.equal(m.ariaLabel,'Hint: G__P');assert.deepEqual(m.items.map(x=>x.char),['G','_','_','P']);assert.equal(m.key,'DDDD');
 assert.equal(flipModel({value:'G__P'}).key,flipModel({value:'GR_P'}).key);assert.equal(m.cellWidth,100);assert.equal(m.glyphSize,64);assert.equal(m.motion,false);
 assert.equal(flipModel({value:'1:18- A.'}).key,'D:DD- D.');assert.equal(flipModel({value:'X'.repeat(30)}).items.length,20);
 assert.equal(flipModel({duration:10000}).duration,2000);assert.equal(flipModel({cellWidth:-1}).cellWidth,T.flip.cellWidth);
});
test('answer concealed data is discarded, reveal is authoritative and accessible',()=>{
 const hidden=answerModel({rank:3,answer:'classified',points:99,revealed:false,bezel:'chrome',concealedFace:'graphite',revealedFace:'white'});
 assert.equal(hidden.ariaLabel,'Answer 3, concealed');assert(!JSON.stringify(hidden).includes('classified'));assert(!JSON.stringify(hidden).includes('99'));assert.equal(hidden.answer,'');
 const shown=answerModel({rank:3,answer:'GROUP',points:99,revealed:true});assert.equal(shown.ariaLabel,'Answer 3: GROUP, 99 points');
 assert.equal(answerModel({rank:1,concealedFace:'bad'}).concealedFace,'burgundy');
});
test('button palette, mode, focus, disabled/loading and selected halo compatibility',()=>{
 for(const face of Object.keys(T.caps))for(const bezel of Object.keys(T.bezels)){const b=buttonModel({face,bezel});assert.equal(b.face,face);assert.equal(b.bezel,bezel);assert.equal(b.halo,0);}
 assert.equal(buttonModel({face:'violet',mode:'latch',selected:true,glow:false}).halo,.48);
 assert.equal(buttonModel({glow:false},false,true).halo,.65);
 let n=0,changes=[];assert(activateButton({onPress:()=>n++}));assert.equal(n,1);
 assert(!activateButton({onPress:()=>n++,disabled:true}));assert(!activateButton({onPress:()=>n++,loading:true}));assert.equal(n,1);
 assert(activateButton({mode:'latch',selected:true,onChange:v=>changes.push(v)}));assert.deepEqual(changes,[false]);
 assert.equal(buttonModel({mode:'latch',selected:true}).pressed,true);assert.equal(buttonModel({mode:'momentary',selected:true}).selected,false);
 assert.equal(buttonModel({glow:true,motion:false}).animateGlow,false);
});

test('button shape is opt-in; measured height derives concentric native layer radii',()=>{
 assert.equal(buttonModel().shape,'pill');
 assert.equal(buttonModel({shape:'bubble'}).shape,'bubble');
 assert.equal(buttonModel({shape:'invalid'}).shape,'pill');
 for(const h of [48,56,70,112,180]){
  const k=h/T.button.height,b=buttonRadii('bubble',h),p=buttonRadii('pill',h);
  assert.equal(b.outer,h*T.button.bubbleRadiusRatio);
  assert.equal(b.well,b.outer-T.button.wellInset*k);
  assert.equal(b.cap,b.outer-T.button.capInset[0]*k);
  assert.equal(b.focus,b.outer+T.button.focusOffset*k);
  assert.equal(p.outer,T.button.radius*k);
  assert(Math.abs(p.well-T.button.wellRadius*k)<1e-9);
  assert(Math.abs(p.cap-T.button.capRadius*k)<1e-9);
  for(const face of Object.keys(T.caps))for(const bezel of Object.keys(T.bezels)){
   const options={shape:'bubble',face,bezel};
   assert.equal(buttonModel(options,true).pressed,true);
   assert.equal(buttonModel({...options,disabled:true},true).pressed,false);
   assert.equal(buttonModel({...options,loading:true},true).disabled,true);
   assert.equal(buttonModel({...options,mode:'latch',selected:true}).pressed,true);
   assert.equal(buttonModel(options,false,true).halo,.65);
  }
 }
});
