import React,{useEffect,useRef,useState} from 'react';
import {AccessibilityInfo,ActivityIndicator,Animated,AppState,Easing,Image,Pressable,StyleSheet,Text,View,type StyleProp,type ViewStyle} from 'react-native';
import {faces,bezels,type Face,type Bezel} from './materials';
type Common={label:string;face?:Face;bezel?:Bezel;disabled?:boolean;loading?:boolean;glow?:boolean;height?:number;style?:StyleProp<ViewStyle>;testID?:string};
export type MechanicalButtonProps=Common & ({mode?:'momentary';onPress:()=>void;selected?:never;onChange?:never}|{mode:'latch'|'switch';selected:boolean;onChange:(next:boolean)=>void;onPress?:never});
/** Controlled persistent state; only the cap moves. No extra animation dependency. */
export function MechanicalButton(props:MechanicalButtonProps){
 const {label,face='gold',bezel='gold',mode='momentary',selected=false,disabled=false,loading=false,glow=true,height=70,style,testID}=props;
 const [size,setSize]=useState({width:0,height});const [held,setHeld]=useState(false),[focused,setFocused]=useState(false),[reduced,setReduced]=useState(true),[active,setActive]=useState(AppState.currentState==='active');
 const phase=useRef(new Animated.Value(0)).current,travel=useRef(new Animated.Value(0)).current,knob=useRef(new Animated.Value(selected?1:0)).current;
 const blocked=disabled||loading,latched=mode==='latch'&&selected,down=latched||(held&&!blocked),moving=glow&&active&&!reduced&&!blocked&&!latched;
 useEffect(()=>{let live=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live)setReduced(v)}).catch(()=>{});const r=AccessibilityInfo.addEventListener('reduceMotionChanged',setReduced);const a=AppState.addEventListener('change',v=>{setActive(v==='active');if(v!=='active')setHeld(false)});return()=>{live=false;r.remove();a.remove()}},[]);
 useEffect(()=>{phase.setValue(0);if(!moving)return;const loop=Animated.loop(Animated.sequence([Animated.timing(phase,{toValue:1,duration:4100,easing:Easing.inOut(Easing.sin),useNativeDriver:true,isInteraction:false}),Animated.timing(phase,{toValue:0,duration:4100,easing:Easing.inOut(Easing.sin),useNativeDriver:true,isInteraction:false})]));loop.start();return()=>loop.stop()},[moving,phase]);
 useEffect(()=>{if(blocked)setHeld(false)},[blocked]);
 useEffect(()=>{const t=Animated.timing(travel,{toValue:down?1:0,duration:reduced?0:down?70:145,easing:Easing.out(Easing.cubic),useNativeDriver:true});t.start();return()=>t.stop()},[down,reduced,travel]);
 useEffect(()=>{const t=Animated.timing(knob,{toValue:selected?1:0,duration:reduced?0:145,useNativeDriver:true});t.start();return()=>t.stop()},[selected,reduced,knob]);
 const {width:w,height:h}=size,sx=w/430,sy=h/70,mat=faces[face];const art={position:'absolute' as const,left:-48*sx,top:-48*sy,width:526*sx,height:166*sy};
 const halo=phase.interpolate({inputRange:[0,1],outputRange:[.12,.38]}),light=phase.interpolate({inputRange:[0,1],outputRange:[.08,.56]});
 const transform=[{translateY:travel.interpolate({inputRange:[0,1],outputRange:[0,1.5*sy]})},{scaleX:travel.interpolate({inputRange:[0,1],outputRange:[1,.985]})},{scaleY:travel.interpolate({inputRange:[0,1],outputRange:[1,.90]})}];
 function activate(){if(blocked)return;if(props.mode==='latch'||props.mode==='switch')props.onChange(!props.selected);else props.onPress()}
 return <Pressable testID={testID} accessibilityRole={mode==='switch'?'switch':mode==='latch'?'togglebutton':'button'} accessibilityLabel={label} accessibilityState={{disabled:blocked,busy:loading,...(mode==='switch'?{checked:selected}:mode==='latch'?{checked:selected}:{})}} disabled={blocked} onPress={activate} onPressIn={()=>setHeld(true)} onPressOut={()=>setHeld(false)} onFocus={()=>setFocused(true)} onBlur={()=>{setFocused(false);setHeld(false)}} onLayout={e=>setSize(e.nativeEvent.layout)} style={[styles.button,{height:Math.max(48,height)},style]}>
 <View pointerEvents="none" style={[StyleSheet.absoluteFill,{opacity:disabled ? .5 : 1}]}>
 {w>0&&<>{!blocked&&glow&&<Animated.Image source={mat.halo} resizeMode="stretch" style={[art,{opacity:focused ? .65 : latched ? .48 : moving ? halo : .18}]}/>}
 <Image source={bezels[bezel]} resizeMode="stretch" style={art}/>
 <Animated.View style={[StyleSheet.absoluteFill,{transform}]}>
 <Image source={mat.cap} resizeMode="stretch" style={art}/><Animated.Image source={mat.pressed} resizeMode="stretch" style={[art,{opacity:travel}]}/>
 {mode==='switch'&&!selected&&<View style={{position:'absolute',left:10*sx,right:10*sx,top:9*sy,bottom:9*sy,borderRadius:16*sy,backgroundColor:'#3f291c'}}/>}
 <Animated.Image source={mat.light} resizeMode="stretch" style={[art,{opacity:blocked ? .08 : held ? .05 : latched ? .48 : moving ? light : .16}]}/>
 <View style={[styles.labelWrap,{paddingLeft:mode==='switch'&&!selected?56:22,paddingRight:mode==='switch'&&selected?56:22}]}>{loading?<ActivityIndicator color={mode==='switch'&&!selected?'#fff0cb':mat.label}/>:<Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.75} style={[styles.label,{fontSize:21*sy,color:mode==='switch'&&!selected?'#fff0cb':mat.label}]}>{label}</Text>}</View>
 {mode==='switch'&&<Animated.View style={{position:'absolute',left:14*sx,top:14*sy,width:42*sy,height:42*sy,borderRadius:21*sy,backgroundColor:'#eac47b',borderColor:'#fff0ac',borderWidth:1,transform:[{translateX:knob.interpolate({inputRange:[0,1],outputRange:[0,Math.max(0,w-28*sx-42*sy)]})}]}}/>}
 </Animated.View></>}
 {focused&&!blocked&&<View style={[styles.focus,{borderRadius:25*sy}]}/>}
 </View></Pressable>
}
const styles=StyleSheet.create({button:{alignSelf:'stretch',minWidth:100,position:'relative',overflow:'visible'},labelWrap:{...StyleSheet.absoluteFillObject,alignItems:'center',justifyContent:'center'},label:{fontWeight:'800',textAlign:'center'},focus:{position:'absolute',left:-4,right:-4,top:-4,bottom:-4,borderWidth:2,borderColor:'#fff4b7'}});
