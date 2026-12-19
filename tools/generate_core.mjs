import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const tokens=JSON.parse(await readFile(new URL('core/tokens.json',root),'utf8'));
const output="// Generated from core/tokens.json. Run node tools/generate_core.mjs. Do not hand-edit.\nconst deepFreeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))deepFreeze(v);Object.freeze(o)}return o};\nexport const TOKENS=deepFreeze("+JSON.stringify(tokens,null,2)+");\n";
const path=new URL('web/core-tokens.js',root);
if(process.argv.includes('--check')){if(await readFile(path,'utf8')!==output)throw Error('Generated core tokens are stale');console.log('Core token module is current')}else{await writeFile(path,output);console.log('Generated core token module')}

// Keep the standalone CSS and both self-contained labs synchronized from the same token.
const shape=tokens.geometry.button.shape;
const block='/* BEGIN generated button shape tokens */\n.bw-control{--_bw-pill-radius:'+shape.pillRadius+'px;--_bw-bubble-ratio:'+shape.bubbleRadiusRatio+'}\n/* END generated button shape tokens */';
for(const file of ['web/button.css','index.html','typography.html']){
 const dest=new URL(file,root),before=await readFile(dest,'utf8');
 const pattern=/\/\* BEGIN generated button shape tokens \*\/[\s\S]*?\/\* END generated button shape tokens \*\//;
 if(!pattern.test(before))throw Error('Missing button shape markers in '+file);
 const after=before.replace(pattern,block);
 if(process.argv.includes('--check')){if(after!==before)throw Error('Stale button shape token: '+file)}else if(after!==before)await writeFile(dest,after);
}
