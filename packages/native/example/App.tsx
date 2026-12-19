import React,{useState} from 'react';
import {Platform,ScrollView,StyleSheet,Text,View,useWindowDimensions} from 'react-native';
import {LedDisplay,Flipboard,AnswerPanel,MechanicalButton,visualTokens as T} from '../src';
/** Mount as the app's root in a development build. No game-specific layout/assets. */
export default function App(){
 const {width,height}=useWindowDimensions(),tv=Platform.isTV,wide=width>=900,unit=Math.max(1,Math.min(2.3,width/900)),[revealed,setRevealed]=useState(false),[motion,setMotion]=useState(true),[hint,setHint]=useState('G__P'),[selected,setSelected]=useState(true);
 const title={color:'#f1e7d5',fontSize:20*unit,fontWeight:'700' as const};
 const panel={flex:1,minWidth:0,gap:12*unit},btnHeight=70*unit,answerHeight=100*unit;
 return <ScrollView contentContainerStyle={{padding:tv?Math.max(44,width*.04):20,gap:16*unit,minHeight:height,backgroundColor:'#171419'}}>
  <Text accessibilityRole="header" style={[title,{fontSize:28*unit}]}>Ben&Wicks Native Controls · Modern</Text>
  <View style={{flexDirection:wide?'row':'column',gap:16*unit}}>
   <View style={panel}><Text style={title}>LED instruments</Text><View style={{flexDirection:'row',gap:8*unit}}>
    <LedDisplay label="TIME" value="1:18" cells={3} color="ice" bezel="nickel" style={{flex:1,height:110*unit,width:undefined}}/>
    <LedDisplay label="SCORE" value="595" cells={4} color="violet" bezel="nickel" style={{flex:1,height:110*unit,width:undefined}}/>
   </View><LedDisplay label="ROUND" value="12" cells={3} color="amber" bezel="nickel" style={{height:96*unit}}/>
   <Text style={title}>Split-flap hint</Text><Flipboard label="Hint" value={hint} motion={motion} bezel="nickel" face="graphite" cellWidth={74*unit} glyphSize={52*unit}/>
   </View>
   <View style={panel}><Text style={title}>Concealed and revealed panels</Text>
    <AnswerPanel rank={1} motion={motion} revealed={revealed} answer={revealed?'SAMPLE ANSWER':undefined} points={revealed?42:undefined} bezel="chrome" concealedFace="graphite" revealedFace="white" style={{height:answerHeight}}/>
    <AnswerPanel rank={2} revealed answer="ANOTHER ANSWER" points={37} motion={motion} bezel="chrome" concealedFace="graphite" revealedFace="white" style={{height:answerHeight}}/>
    <MechanicalButton label="Reveal / change hint" face="white" bezel="chrome" onPress={()=>{setRevealed(v=>!v);setHint(v=>v==='G__P'?'GR_P':'G__P')}} hasTVPreferredFocus={tv} style={{height:btnHeight}} motion={motion}/>
    <MechanicalButton label={motion?'Motion on':'Motion off'} face="black" bezel="chrome" mode="latch" selected={motion} onChange={setMotion} style={{height:btnHeight}}/>
   </View>
  </View>
  <Text style={title}>Mechanical buttons · focus with remote</Text>
  <View style={{flexDirection:wide?'row':'column',gap:10*unit}}>
   <MechanicalButton label="Violet latch" face="violet" bezel="chrome" mode="latch" selected={selected} onChange={setSelected} glow={false} style={{width:wide?undefined:'100%',flex:wide?1:undefined,height:btnHeight}}/>
   <MechanicalButton label="Disabled" face="ruby" bezel="chrome" disabled style={{width:wide?undefined:'100%',flex:wide?1:undefined,height:btnHeight}}/>
   <MechanicalButton label="Loading" face="emerald" bezel="chrome" loading style={{width:wide?undefined:'100%',flex:wide?1:undefined,height:btnHeight}}/>
  </View>
  <Text style={title}>Pill vs. bubble · measured shape</Text>
  <View style={{flexDirection:'row',gap:10*unit}}>
   <MechanicalButton label="Pill" face="violet" bezel="nickel" shape="pill" onPress={()=>{}} style={{flex:1,width:undefined,height:btnHeight}}/>
   <MechanicalButton label="Bubble" face="violet" bezel="nickel" shape="bubble" onPress={()=>{}} style={{flex:1,width:undefined,height:btnHeight}}/>
  </View>
 </ScrollView>
}
