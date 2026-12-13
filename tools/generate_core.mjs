import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const tokens=JSON.parse(await readFile(new URL('core/tokens.json',root),'utf8'));
const output="// Generated from core/tokens.json. Run node tools/generate_core.mjs. Do not hand-edit.\nconst deepFreeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))deepFreeze(v);Object.freeze(o)}return o};\nexport const TOKENS=deepFreeze("+JSON.stringify(tokens,null,2)+");\n";
const path=new URL('web/core-tokens.js',root);
if(process.argv.includes('--check')){if(await readFile(path,'utf8')!==output)throw Error('Generated core tokens are stale');console.log('Core token module is current')}else{await writeFile(path,output);console.log('Generated core token module')}
