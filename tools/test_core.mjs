import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const generated=await readFile(new URL('web/core-tokens.js',root),'utf8');
const src=await readFile(new URL('web/core.js',root),'utf8');
const combined=generated+src.replace("import {TOKENS} from './core-tokens.js';","").replace("export {TOKENS};","");
const {TOKENS,resolveTheme,validateTheme,productionOptions,buttonProps,ledProps,themeVariables,exportTheme}=await import('data:text/javascript;base64,'+Buffer.from(combined).toString('base64'));
const legacy=JSON.parse(await readFile(new URL('tokens.json',root),'utf8'));
assert.deepEqual(TOKENS.materials.buttonFace,legacy.face);assert.deepEqual(TOKENS.materials.bezel,legacy.bezel);
const t=resolveTheme({bezel:'gold',sound:true},{bezel:'chrome',production:'showtime'},{buttonFace:'emerald',motion:true},{reducedMotion:true,sound:false,haptics:false,lighting:false});
assert.equal(t.bezel,'chrome');assert.equal(t.motion,false);assert.equal(t.glow,false);assert.equal(t.sound,false);assert.equal(t.haptics,false);assert.deepEqual(buttonProps(t),{face:'emerald',bezel:'chrome',glow:false});assert.equal(ledProps(t).bezel,'chrome');assert.equal(productionOptions(t).overrides.lighting,false);assert.equal(themeVariables(t)['--bw-core-rim'],'#aeb7bf');assert.throws(()=>validateTheme({bezel:'missing'}));assert.throws(()=>validateTheme({sound:'false'}));assert.throws(()=>validateTheme({unknown:true}));assert.equal(JSON.parse(exportTheme({bezel:'rose'})).bezel,'rose');assert(Object.isFrozen(TOKENS.materials.bezel.gold));console.log('PASS: core token parity, precedence, preferences, validation and export');

for(const face of ['white','black']){const neutral=resolveTheme({buttonFace:face});assert.equal(buttonProps(neutral).face,face);assert.equal(validateTheme({buttonFace:face}).buttonFace,face)}console.log('PASS: core theme accepts white and black button faces');
