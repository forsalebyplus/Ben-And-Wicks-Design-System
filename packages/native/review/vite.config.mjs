import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import path from 'node:path';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const modules=process.env.BW_REVIEW_NODE_MODULES||path.join(root,'node_modules');
const rootModules=path.join(root,'node_modules');
const req=createRequire(path.join(modules,'_resolve.cjs'));
const pkg=name=>path.dirname(req.resolve(name+'/package.json'));
const react=pkg('react'),dom=pkg('react-dom'),rnw=pkg('react-native-web');
export default {root,resolve:{alias:[
 {find:/^react-native$/,replacement:rnw},
 {find:/^react-native-svg$/,replacement:path.join(rootModules,'react-native-svg/lib/module/elements.web.js')},
 {find:'react-dom',replacement:dom},{find:'react',replacement:react},
 {find:'@fontsource/barlow-semi-condensed',replacement:pkg('@fontsource/barlow-semi-condensed')},
 {find:'@fontsource/barlow',replacement:pkg('@fontsource/barlow')}
 ],extensions:['.web.mjs','.web.js','.web.ts','.web.tsx','.mjs','.js','.mts','.ts','.jsx','.tsx','.json']},
 server:{host:'127.0.0.1',port:5174,strictPort:true,fs:{allow:[root,modules]}},esbuild:{jsx:'automatic'},optimizeDeps:{include:['react-native-svg']}};
