import {visualTokens as T} from './visual-tokens.generated.ts';
export type Bezel = keyof typeof T.bezels;
export type LedColor = keyof typeof T.led;
export type PlateFace = keyof typeof T.plates;
export type ButtonFace = keyof typeof T.caps;
export type Value = string | number;
const pick=<K extends string>(obj:Record<K,unknown>,value:unknown,fallback:K):K=>typeof value==='string'&&Object.prototype.hasOwnProperty.call(obj,value)?value as K:fallback;
export const bezelOf=(v:unknown)=>pick<Bezel>(T.bezels,v,'gold');
export const faceOf=(v:unknown,fallback:PlateFace='gold')=>pick<PlateFace>(T.plates,v,fallback);
export const buttonFaceOf=(v:unknown)=>pick<ButtonFace>(T.caps,v,'gold');
export const colorOf=(v:unknown)=>pick<LedColor>(T.led,v,'amber');
export interface LedOptions {label?:string;value?:Value;cells?:number;color?:LedColor;bezel?:Bezel;brightness?:number;power?:boolean;glow?:boolean}
export interface LedCell {kind:'digit'|'colon'|'decimal';char:string;x:number;active:string;dots:readonly number[]}
export const clamp=(v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v));
export function ledModel(o:LedOptions={}){
 const cells=clamp(Math.trunc(Number(o.cells)||4),1,12),raw=String(o.value===undefined?'0':o.value??'');
 const bad=!/^[0-9 :.-]+$/.test(raw)||raw.replace(/[:.]/g,'').length>cells||raw.length>cells*2;
 const formatted=bad?'-'.repeat(cells):' '.repeat(cells-raw.replace(/[:.]/g,'').length)+raw;
 let x=4;
 const items:LedCell[]=[...formatted].map(char=>{
  const at=x;
  if(char===':'||char==='.'){x+=19;return {char,x:at,kind:char===':'?'colon':'decimal',dots:char===':'?[32,63]:[86],active:''}}
  x+=64;return {char,x:at,kind:'digit',dots:[],active:T.digits[char as keyof typeof T.digits]??''};
 });
 const power=o.power!==false,label=String(o.label===undefined?'SCORE':o.label??''),n=Number(o.brightness===undefined?1:o.brightness);
 return {cells,formatted,raw,bad,power,label,items,width:x+1,height:104,color:colorOf(o.color),bezel:bezelOf(o.bezel),brightness:Number.isFinite(n)?clamp(n,.25,1):1,glow:o.glow===true,ariaLabel:label+': '+(!power?'display off':bad?'value out of range':raw.trim())};
}
export interface FlipOptions {value?:Value;label?:string;duration?:number;motion?:boolean;bezel?:Bezel;face?:PlateFace;cellWidth?:number;glyphSize?:number}
export function flipModel(o:FlipOptions={}){
 const value=String(o.value===undefined?'00:00':o.value).slice(0,20);const items=[...value].map(char=>({char,separator:':. -'.includes(char)}));
 const duration=clamp(Number(o.duration===undefined?T.flip.duration:o.duration)||0,0,2000);
 const positive=(v:number|undefined,d:number)=>typeof v==='number'&&Number.isFinite(v)&&v>0?v:d;
 return {value,items,key:items.map(c=>c.separator?c.char:'D').join(''),label:o.label??'Display',ariaLabel:(o.label??'Display')+': '+value,duration,motion:o.motion!==false,bezel:bezelOf(o.bezel),face:faceOf(o.face,'black'),cellWidth:positive(o.cellWidth,T.flip.cellWidth),glyphSize:positive(o.glyphSize,T.flip.glyphSize)};
}
export interface AnswerOptions {rank?:Value;revealed?:boolean;answer?:Value;points?:Value;bezel?:Bezel;concealedFace?:PlateFace;revealedFace?:PlateFace;motion?:boolean}
export function answerModel(o:AnswerOptions={}){
 const rank=String(o.rank??1),revealed=o.revealed===true;
 // No concealed answer/points in model, render or accessibility text.
 const answer=revealed?String(o.answer??''):'',points=revealed?String(o.points??''):'';
 return {rank,revealed,answer,points,motion:o.motion!==false,bezel:bezelOf(o.bezel),concealedFace:faceOf(o.concealedFace,'burgundy'),revealedFace:faceOf(o.revealedFace,'gold'),ariaLabel:revealed?'Answer '+rank+': '+answer+', '+points+' points':'Answer '+rank+', concealed'};
}
export type ButtonShape='pill'|'bubble';
/** Match the canonical shape token; keep legacy native pill scaling unchanged. */
export function buttonRadii(shape:ButtonShape,height:number){
 const g=T.button,k=height/g.height,outer=shape==='bubble'?height*g.bubbleRadiusRatio:g.radius*k;
 return {outer,well:Math.max(0,outer-g.wellInset*k),cap:Math.max(0,outer-g.capInset[0]*k),focus:outer+g.focusOffset*k};
}
export interface ButtonOptions {shape?:ButtonShape;label?:string;face?:ButtonFace;bezel?:Bezel;glow?:boolean;mode?:'momentary'|'latch';selected?:boolean;disabled?:boolean;loading?:boolean;motion?:boolean;onPress?:()=>void;onChange?:(selected:boolean)=>void}
export function buttonModel(o:ButtonOptions={},pressed=false,focused=false){
 const mode=o.mode==='latch'?'latch':'momentary',selected=mode==='latch'&&o.selected===true,loading=o.loading===true,disabled=o.disabled===true||loading,face=buttonFaceOf(o.face);
 // Web specificity: steady selected/focus indication wins over glow=false and disabled.
 const halo=selected?T.button.latchHalo:focused&&!disabled?0.65:!disabled&&o.glow===true?0.18:0;
 return {shape:o.shape==='bubble'?'bubble' as const:'pill' as const,mode,selected,loading,disabled,face,bezel:bezelOf(o.bezel),label:o.label??'Join the Room',pressed:selected||(!disabled&&pressed),halo,glow:o.glow===true,animateGlow:o.glow===true&&!selected&&!focused&&!disabled&&o.motion!==false,opacity:o.disabled&&!loading?(face==='white'||face==='black'?T.button.neutralDisabledOpacity:T.button.disabledOpacity):1,ariaLabel:o.label??'Join the Room'};
}
export function activateButton(o:ButtonOptions){const b=buttonModel(o);if(b.disabled)return false;if(b.mode==='momentary')o.onPress?.();else o.onChange?.(!b.selected);return true;}
