import React,{useEffect,useRef,useState} from 'react';
import {Animated,Easing,Pressable,StyleSheet,Text,View,ActivityIndicator,Platform} from 'react-native';
import Svg,{Defs,RadialGradient,Rect,Stop,Circle} from 'react-native-svg';
import {visualTokens as T} from './visual-tokens.generated';
import {activateButton,buttonModel,buttonRadii,type ButtonOptions} from './model';
import {Surface,useSize,useMotion,font,hiddenDecor,type Paint,type Sizing} from './graphics';
export interface MechanicalButtonProps extends ButtonOptions,Sizing {fontFamily?:string;hasTVPreferredFocus?:boolean}
function darken(hex:string,amount:number){
 return '#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*amount).toString(16).padStart(2,'0')).join('');
}
function desaturate(hex:string,amount:number){
 const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const l=.213*r+.715*g+.072*b;
 return '#'+[r,g,b].map(c=>Math.round(l+(c-l)*amount).toString(16).padStart(2,'0')).join('');
}
export function MechanicalButton(props:MechanicalButtonProps){
 const [focused,setFocused]=useState(false),[held,setHeld]=useState(false),[s,onLayout]=useSize();
 const m=buttonModel(props,held,focused),motion=useMotion(props.motion!==false),g=T.button,b=T.bezels[m.bezel],f=T.caps[m.face],k=s.height/g.height;
 const capScale=useRef(new Animated.Value(m.pressed?1:0)).current,halo=useRef(new Animated.Value(m.halo)).current;
 useEffect(()=>{if(m.disabled)setHeld(false)},[m.disabled]);
 useEffect(()=>{capScale.stopAnimation();if(!motion){capScale.setValue(m.pressed?1:0);return}const a=Animated.timing(capScale,{toValue:m.pressed?1:0,duration:m.pressed?g.motion.pressMs:g.motion.releaseMs,useNativeDriver:true,isInteraction:false});a.start();return()=>a.stop()},[m.pressed,motion,capScale,g.motion]);
 useEffect(()=>{halo.stopAnimation();halo.setValue(m.halo);if(!m.animateGlow||!motion)return;const a=Animated.loop(Animated.sequence([Animated.timing(halo,{toValue:.38,duration:g.motion.cycleMs/2,easing:Easing.inOut(Easing.sin),useNativeDriver:true,isInteraction:false}),Animated.timing(halo,{toValue:.12,duration:g.motion.cycleMs/2,easing:Easing.inOut(Easing.sin),useNativeDriver:true,isInteraction:false})]));a.start();return()=>a.stop()},[m.halo,m.animateGlow,motion,halo,g.motion]);
 const radii=buttonRadii(m.shape,s.height);
 const [v,h]=g.capInset,iw=Math.max(0,s.width-2*h*k),ih=Math.max(0,s.height-2*v*k);
 const attenuate=(c:string)=>{let color=m.pressed?darken(c,g.pressBrightness):c;return m.disabled&&!m.loading?desaturate(color,g.disabledSaturation):color};
 const capPaint:Paint={...f,colors:f.colors.map(attenuate)};
 const focus=focused&&!m.disabled;
 return <Pressable accessible accessibilityRole="button" accessibilityLabel={m.ariaLabel} aria-selected={m.mode==='latch'?m.selected:undefined} aria-busy={m.loading} aria-disabled={m.disabled} accessibilityState={{disabled:m.disabled,busy:m.loading, ...(m.mode==='latch'?{selected:m.selected}:{})}}
  testID={props.testID} disabled={m.disabled} focusable={!m.disabled} hasTVPreferredFocus={props.hasTVPreferredFocus} onFocus={()=>setFocused(true)} onBlur={()=>{setFocused(false);setHeld(false)}}
  onPressIn={()=>{if(!m.disabled)setHeld(true)}} onPressOut={()=>setHeld(false)} onPress={()=>activateButton(props)} onLayout={onLayout}
  style={[{width:'100%',height:g.height,opacity:m.opacity},props.style]}>
  {/* Fixed bezel. Selected halo matches the current web specificity, even glow=false. */}
  {s.width>0&&s.height>0?<View {...hiddenDecor} pointerEvents="none" style={StyleSheet.absoluteFill}>
   {(m.halo>0||m.animateGlow)?<Animated.View style={{...StyleSheet.absoluteFill,opacity:halo,shadowColor:f.halo,shadowOpacity:1,shadowRadius:18*k,shadowOffset:{width:0,height:0},borderRadius:radii.outer,backgroundColor:f.halo}}/>:null}
   <Surface paint={b} width={s.width} height={s.height} radius={radii.outer} edge={b.edge} edgeWidth={2*k}/>
   <View style={{position:'absolute',left:g.wellInset*k,right:g.wellInset*k,top:g.wellInset*k,bottom:g.wellInset*k,borderRadius:radii.well,backgroundColor:b.well}}/>
   {iw>0&&ih>0?<Animated.View style={{position:'absolute',left:h*k,top:v*k,width:iw,height:ih,transform:motion?[{translateY:capScale.interpolate({inputRange:[0,1],outputRange:[0,g.pressY*k]})},{scaleX:capScale.interpolate({inputRange:[0,1],outputRange:[1,g.pressX]})},{scaleY:capScale.interpolate({inputRange:[0,1],outputRange:[1,g.pressScaleY]})}]:[{translateY:m.pressed?g.pressY*k:0},{scaleX:m.pressed?g.pressX:1},{scaleY:m.pressed?g.pressScaleY:1}]}}>
    <Surface paint={capPaint} width={iw} height={ih} radius={radii.cap} edge={m.pressed?f.shadow:f.highlight} edgeWidth={k}/>
    <Svg width={iw} height={ih} style={StyleSheet.absoluteFill} accessible={Platform.OS==='web'?undefined:false}><Defs><RadialGradient id="cap-light" cx="42%" cy="25%" rx="70%" ry="70%"><Stop offset="0" stopColor={f.light} stopOpacity={m.selected?g.latchHalo:m.glow ? .28 : g.offLight}/><Stop offset="1" stopColor={f.light} stopOpacity={0}/></RadialGradient></Defs><Rect width={iw} height={ih} rx={radii.cap} fill="url(#cap-light)"/></Svg>
    <View style={{flex:1,flexDirection:'row',gap:8*k,alignItems:'center',justifyContent:'center',paddingHorizontal:12*k}}><Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={.65} style={{flexShrink:1,textAlign:'center',fontSize:g.textSize*k,color:attenuate(f.ink),...font('control',props.fontFamily)}}>{m.label}</Text>
     {m.loading?(motion?<ActivityIndicator color={f.ink} size="small"/>:<Svg width={18*k} height={18*k} viewBox="0 0 24 24"><Circle cx={12} cy={12} r={9} fill="none" stroke={f.ink} strokeWidth={3} strokeDasharray="42 15"/></Svg>):null}
    </View>
   </Animated.View>:null}
   {focus?<View style={{position:'absolute',top:-g.focusOffset*k,left:-g.focusOffset*k,right:-g.focusOffset*k,bottom:-g.focusOffset*k,borderRadius:radii.focus,borderWidth:2*k,borderColor:g.focus}}/>:null}
  </View>:null}
 </Pressable>
}
