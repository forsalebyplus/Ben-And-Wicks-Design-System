import React,{forwardRef,useEffect,useImperativeHandle,useRef,useState} from 'react';
import {AccessibilityInfo,ActivityIndicator,Animated,AppState,Platform,Pressable,StyleSheet,Text,View,type GestureResponderEvent,type LayoutChangeEvent} from 'react-native';
import {initialSlideState,reduceSlide,ACTIVATE_WINDOW,type SlideAction} from '../../../web/slide-confirm-state.js';
import {visualTokens as T} from './visual-tokens.generated';
import {buttonModel,type ButtonFace,type Bezel,type ButtonShape} from './model';
import {Surface,useMotion,font,hiddenDecor,type Sizing} from './graphics';

export interface SlideConfirmProps extends Sizing {
 label?:string;confirmedLabel?:string;face?:ButtonFace;bezel?:Bezel;shape?:ButtonShape;
 disabled?:boolean;loading?:boolean;onConfirm?:()=>void;hasTVPreferredFocus?:boolean;
}
export interface SlideConfirmHandle {reset():void}
const now=()=> (globalThis as typeof globalThis & {performance?:{now():number}}).performance?.now()??Date.now();
const radius=(shape:ButtonShape|undefined,h:number)=>h*(shape==='bubble'?T.button.bubbleRadiusRatio:.5);

/** One confirmation per reset, independent of rendering or input source. */
export const SlideConfirm=forwardRef<SlideConfirmHandle,SlideConfirmProps>(function SlideConfirm(props,ref){
 const latest=useRef(props);latest.current=props;
 const state=useRef(initialSlideState()),[snapshot,setSnapshot]=useState(state.current);
 const [size,setSize]=useState({width:0,height:0}),[focused,setFocused]=useState(false);
 const geometry=useRef({width:0,height:0,travel:0,thumb:0});
 const gesture=useRef<{x:number;travel:number}|null>(null);
 const lastAT=useRef<{source:string;time:number}|null>(null);
 const interval=useRef<ReturnType<typeof setInterval>|null>(null),expiry=useRef<ReturnType<typeof setTimeout>|null>(null);
 const motion=useMotion(),motionRef=useRef(motion);motionRef.current=motion;
 const progress=useRef(new Animated.Value(0)).current;
 const blocked=()=>!!(latest.current.disabled||latest.current.loading);
 const stopTimers=()=>{if(interval.current!==null){clearInterval(interval.current);interval.current=null}if(expiry.current!==null){clearTimeout(expiry.current);expiry.current=null}};
 function dispatch(action:SlideAction){
  const prev=state.current,next=reduceSlide(prev,{...action,blocked:blocked()});state.current=next;
  if(next.phase!=='hold'&&interval.current!==null){clearInterval(interval.current);interval.current=null}
  if(next.phase!=='armed'&&expiry.current!==null){clearTimeout(expiry.current);expiry.current=null}
  if(next.phase!=='drag')gesture.current=null;
  if(next===prev)return;
  setSnapshot(next);progress.stopAnimation();
  if(next.phase==='idle'&&prev.progress>0&&action.type!=='reset'&&!blocked()&&motionRef.current){
   Animated.spring(progress,{toValue:0,damping:15,stiffness:190,mass:.7,useNativeDriver:true,isInteraction:false,overshootClamping:true}).start();
  }else progress.setValue(next.progress);
  if(prev.phase!=='confirmed'&&next.phase==='confirmed')latest.current.onConfirm?.();
 }
 function reset(){lastAT.current=null;stopTimers();gesture.current=null;dispatch({type:'reset'})}
 useImperativeHandle(ref,()=>({reset}));
 useEffect(()=>{if(props.disabled||props.loading){stopTimers();dispatch({type:'cancel'})}},[props.disabled,props.loading]);
 useEffect(()=>{if(!motion){progress.stopAnimation();progress.setValue(state.current.progress)}},[motion,progress]);
 useEffect(()=>{const app=AppState.addEventListener('change',s=>{if(s!=='active'){stopTimers();dispatch({type:'cancel'})}});return()=>{app.remove();stopTimers();progress.stopAnimation()}},[]);
 function onLayout(e:LayoutChangeEvent){
  const {width,height}=e.nativeEvent.layout,thumb=Math.max(0,height-12),travel=Math.max(0,width-12-thumb);
  if(geometry.current.width!==width||geometry.current.height!==height){
   if(state.current.phase==='drag')dispatch({type:'cancel'});
   geometry.current={width,height,thumb,travel};setSize({width,height});
  }
 }
 function accessibleActivate(source:string){
  if(blocked()||state.current.phase==='confirmed')return;
  const time=now(),prev=lastAT.current;if(prev&&prev.source!==source&&time-prev.time<125)return;lastAT.current={source,time};
  dispatch({type:'activate',now:time});
  if(state.current.phase==='armed'){AccessibilityInfo.announceForAccessibility('Activate again to confirm');if(expiry.current!==null)clearTimeout(expiry.current);expiry.current=setTimeout(()=>dispatch({type:'expire',now:now()}),ACTIVATE_WINDOW+1)}
 }
 function startHold(){
  if(blocked()||state.current.phase==='confirmed'||state.current.phase==='hold')return;
  dispatch({type:'hold-start',now:now()});
  interval.current=setInterval(()=>dispatch({type:'hold-tick',now:now()}),25);
 }
 function endHold(){if(state.current.phase==='hold'){dispatch({type:'hold-tick',now:now()});dispatch({type:'hold-end'})}}
 function shouldDrag(e:GestureResponderEvent){const x=e.nativeEvent.locationX;return !blocked()&&state.current.phase!=='confirmed'&&geometry.current.travel>0&&x>=0&&x<=6+geometry.current.thumb}
 function startDrag(e:GestureResponderEvent){if(!shouldDrag(e))return;dispatch({type:'drag-start'});gesture.current={x:e.nativeEvent.pageX,travel:geometry.current.travel}}
 function moveDrag(e:GestureResponderEvent){if(e.nativeEvent.touches.length>1){dispatch({type:'cancel'});return}const g=gesture.current;if(g)dispatch({type:'drag',progress:(e.nativeEvent.pageX-g.x)/g.travel})}
 function endDrag(e:GestureResponderEvent){moveDrag(e);dispatch({type:'drag-end'})}
 const m=buttonModel(props),b=T.bezels[m.bezel],f=T.caps[m.face],h=size.height,w=size.width,thumb=Math.max(0,h-12),travel=Math.max(0,w-12-thumb),r=radius(props.shape,h);
 const confirmed=snapshot.phase==='confirmed',label=props.label??'Slide to confirm',visible=confirmed?(props.confirmedLabel??'Confirmed'):label;
 const shared={accessible:true,accessibilityRole:'button' as const,accessibilityLabel:label,accessibilityHint:confirmed?visible:snapshot.phase==='armed'?'Activate again to confirm':Platform.isTV?'Hold select for one second, or activate twice':'Slide the thumb, or activate twice to confirm',accessibilityState:{disabled:m.disabled,busy:m.loading},testID:props.testID,onLayout,
  onAccessibilityTap:()=>accessibleActivate('tap'),accessibilityActions:[{name:'activate' as const}],onAccessibilityAction:(e:{nativeEvent:{actionName:string}})=>{if(e.nativeEvent.actionName==='activate')accessibleActivate('action')},
  onFocus:()=>setFocused(true),onBlur:()=>{setFocused(false);dispatch({type:'cancel'})}};
 const style=[{width:'100%' as const,height:56,minHeight:48},props.style,{opacity:m.opacity}];
 const visuals=h>0&&w>0?<View {...hiddenDecor} pointerEvents="none" style={StyleSheet.absoluteFill}>
  <Surface paint={b} width={w} height={h} radius={r} edge={b.edge} edgeWidth={2}/>
  <View style={{position:'absolute',left:4,right:4,top:4,bottom:4,borderRadius:Math.max(0,r-4),overflow:'hidden',backgroundColor:b.well}}>
   <Surface paint={f} width={Math.max(0,w-8)} height={Math.max(0,h-8)} radius={Math.max(0,r-4)} edge={f.shadow}/>
   <Animated.View style={{position:'absolute',left:0,top:0,bottom:0,width:Math.max(0,w-8),backgroundColor:b.well,opacity:.22,transformOrigin:'left center',transform:[{scaleX:progress}]}}/>
   <View style={{flex:1,flexDirection:'row',justifyContent:'center',alignItems:'center',gap:6,paddingHorizontal:thumb+2}}>
    <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.65} style={{color:f.ink,fontSize:Math.min(17,h*.29),...font('control'),flexShrink:1}}>{visible}</Text>
    {m.loading?(motion?<ActivityIndicator color={f.ink}/>:<Text style={{color:f.ink}}>◌</Text>):null}
   </View>
   <Animated.View style={{position:'absolute',top:2,left:2,width:thumb,height:thumb,transform:[{translateX:progress.interpolate({inputRange:[0,1],outputRange:[0,travel]})}]}}>
    <Surface paint={b} width={thumb} height={thumb} radius={radius(props.shape,thumb)} edge={b.edge}/>
    <View style={{flex:1,alignItems:'center',justifyContent:'center'}}><Text style={{color:b.well,fontWeight:'800',fontSize:24}}>{confirmed?'✓':'›'}</Text></View>
   </Animated.View>
  </View>
  {focused&&!m.disabled?<View style={{position:'absolute',inset:-5,borderRadius:r+5,borderWidth:2,borderColor:T.button.focus}}/>:null}
 </View>:null;
 return Platform.isTV?<Pressable {...shared} style={style} disabled={m.disabled} focusable={!m.disabled} hasTVPreferredFocus={props.hasTVPreferredFocus} onPressIn={startHold} onPressOut={endHold}>{visuals}</Pressable>:
  <View {...shared} style={style} onStartShouldSetResponder={shouldDrag} onResponderGrant={startDrag} onResponderMove={moveDrag} onResponderRelease={endDrag} onResponderTerminate={()=>dispatch({type:'cancel'})}>{visuals}</View>;
});
