import React,{useLayoutEffect,useRef,useState} from 'react';
import {Animated,Easing,Text,View} from 'react-native';
import {visualTokens as T} from './visual-tokens.generated';
import {answerModel,type AnswerOptions} from './model';
import {Surface,Frame,useSize,useMotion,font,hiddenDecor,type Sizing} from './graphics';
export interface AnswerPanelProps extends AnswerOptions,Sizing {fontFamily?:string}
export function AnswerPanel(props:AnswerPanelProps){
 const m=answerModel(props),[s,onLayout]=useSize(),motion=useMotion(m.motion),g=T.answer;
 const previous=useRef(m.revealed),rev=useRef(0),scaleY=useRef(new Animated.Value(1)).current;
 const [show,setShow]=useState(m.revealed);
 useLayoutEffect(()=>{
  const was=previous.current;previous.current=m.revealed;const revision=++rev.current;
  scaleY.stopAnimation();
  // Never retain or display a previously revealed answer after conceal, including during animation.
  if(!motion||was===m.revealed||!m.revealed){setShow(m.revealed);scaleY.setValue(1);return}
  setShow(false);scaleY.setValue(1);
  const first=Animated.timing(scaleY,{toValue:.001,duration:g.duration/2,easing:Easing.in(Easing.cubic),useNativeDriver:true,isInteraction:false});
  let second:Animated.CompositeAnimation|undefined;
  first.start(({finished})=>{if(finished&&rev.current===revision){setShow(true);second=Animated.timing(scaleY,{toValue:1,duration:g.duration/2,easing:Easing.out(Easing.cubic),useNativeDriver:true,isInteraction:false});second.start()}});
  return()=>{rev.current++;first.stop();second?.stop();};
 },[m.revealed,motion,scaleY,g.duration]);
 const k=s.height/g.height,r=g.rotorInset*k,w=Math.max(0,s.width-r*2),h=Math.max(0,s.height-r*2);
 const bezel=m.bezel==='gold'?g.goldBezel:T.bezels[m.bezel],displayRevealed=m.revealed&&(!motion||show);
 const paint=displayRevealed?T.plates[m.revealedFace].revealed:T.plates[m.concealedFace].concealed;
 return <Frame label={m.ariaLabel} defaultStyle={{width:'100%',height:g.height}} style={props.style} testID={props.testID} onLayout={onLayout}>
  <Surface paint={bezel} width={s.width} height={s.height} radius={g.radius*k}/>
  <View {...hiddenDecor} style={{position:'absolute',left:g.wellInset*k,right:g.wellInset*k,top:g.wellInset*k,bottom:g.wellInset*k,borderRadius:g.wellRadius*k,backgroundColor:g.well}}/>
  {w>0&&h>0?<Animated.View {...hiddenDecor} style={{position:'absolute',left:r,top:r,width:w,height:h,transform:[{scaleY:motion&&m.revealed?scaleY:1}]}}>
   <Surface paint={paint} width={w} height={h} radius={g.rotorRadius*k}/>
   {displayRevealed?<View style={{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:g.padding*k,gap:12*k}}>
    <Text numberOfLines={2} adjustsFontSizeToFit minimumFontScale={.65} style={{flex:1,color:paint.ink,fontSize:g.textSize*k,...font('broadcast',props.fontFamily)}}>{m.answer}</Text>
    <View style={{height:'62%',justifyContent:'center',borderLeftWidth:k,borderLeftColor:paint.ink+'52',paddingLeft:14*k}}><Text numberOfLines={1} style={{color:paint.ink,fontSize:g.pointsSize*k,fontVariant:['tabular-nums'],...font('broadcast',props.fontFamily)}}>{m.points}</Text></View>
   </View>:<View style={{flex:1,alignItems:'center',justifyContent:'center'}}><Text style={{color:paint.ink,fontSize:g.rankSize*k,...font('broadcast',props.fontFamily)}}>{m.rank}</Text></View>}
  </Animated.View>:null}
 </Frame>
}
