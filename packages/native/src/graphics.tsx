import React,{useId,useLayoutEffect,useState,useEffect} from 'react';
import {AccessibilityInfo,AppState,StyleSheet,Platform,View,type ViewStyle,type StyleProp,type LayoutChangeEvent} from 'react-native';
import Svg,{Defs,LinearGradient,Stop,Rect} from 'react-native-svg';
import {visualTokens as T} from './visual-tokens.generated';
export type Paint={angle:number;colors:readonly string[];stops:readonly number[]};
export type Sizing={style?:StyleProp<ViewStyle>;testID?:string};
export function useSize(){const [size,set]=useState({width:0,height:0});return [size,(e:LayoutChangeEvent)=>{const {width,height}=e.nativeEvent.layout;set(s=>s.width===width&&s.height===height?s:{width,height})}] as const}
export function useMotion(requested=true){
 // Fail closed until platform preference is known. AppState prevents off-air animation.
 const [reduced,set]=useState(true),[active,setActive]=useState(AppState.currentState==='active');
 useEffect(()=>{let live=true,revision=0;const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>{revision++;if(live)set(v)});const app=AppState.addEventListener('change',s=>setActive(s==='active'));const rev=revision;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live&&rev===revision)set(v)}).catch(()=>{});return()=>{live=false;sub.remove();app.remove()}},[]);
 return requested&&!reduced&&active;
}
// Native linear gradients in SVG user-space; CSS angle is clockwise from up.
export function Surface({paint,width,height,radius,edge,edgeWidth=1,overlay}:{paint:Paint;width:number;height:number;radius:number;edge?:string;edgeWidth?:number;overlay?:string}){
 const id='bw'+useId().replace(/[^a-zA-Z0-9]/g,'');
 if(width<=0||height<=0)return null;
 const radians=paint.angle*Math.PI/180,dx=Math.sin(radians),dy=-Math.cos(radians),len=(Math.abs(width*dx)+Math.abs(height*dy))/2;
 const x1=width/2-dx*len,y1=height/2-dy*len,x2=width/2+dx*len,y2=height/2+dy*len;
 return <Svg pointerEvents="none" width={width} height={height} style={StyleSheet.absoluteFill} viewBox={`0 0 ${width} ${height}`} accessible={Platform.OS==='web'?undefined:false}>
  <Defs><LinearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>{paint.colors.map((c,i)=><Stop key={i} offset={paint.stops[i]} stopColor={c}/>)}</LinearGradient></Defs>
  <Rect x={edge?edgeWidth/2:0} y={edge?edgeWidth/2:0} width={Math.max(0,width-(edge?edgeWidth:0))} height={Math.max(0,height-(edge?edgeWidth:0))} rx={Math.min(radius,height/2,width/2)} fill={'url(#'+id+')'} stroke={edge} strokeWidth={edge?edgeWidth:0}/>
  {overlay?<Rect width={width} height={height} rx={radius} fill={overlay}/>:null}
 </Svg>
}
export const absolute=StyleSheet.absoluteFill;
export function font(role:keyof typeof T.types,override?:string){
 // Expo Font must register the documented aliases, with one static weight per alias.
 const t=T.types[role];return {fontFamily:override??t.family.replaceAll(' ','')+'-'+(t.weight===800?'ExtraBold':t.weight===700?'Bold':'Medium')};
}
export const hiddenDecor={'aria-hidden':true,accessible:false,accessibilityElementsHidden:true,importantForAccessibility:'no-hide-descendants' as const};
export function Frame({style,defaultStyle,children,testID,label,role='image',onLayout}:{style?:StyleProp<ViewStyle>;defaultStyle:ViewStyle;children:React.ReactNode;testID?:string;label:string;role?:'image'|'summary';onLayout:(e:LayoutChangeEvent)=>void}){
 return <View accessible accessibilityRole={role} accessibilityLabel={label} testID={testID} onLayout={onLayout} style={[defaultStyle,style]}>{children}</View>
}
