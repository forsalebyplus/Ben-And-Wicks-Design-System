import React from 'react';
import {View,Text,Platform,StyleSheet} from 'react-native';
import Svg,{G,Polygon,Circle} from 'react-native-svg';
import {visualTokens as T} from './visual-tokens.generated';
import {ledModel,type LedOptions} from './model';
import {Surface,Frame,useSize,font,hiddenDecor,type Sizing} from './graphics';
export interface LedDisplayProps extends LedOptions,Sizing {fontFamily?:string}
export function LedDisplay(props:LedDisplayProps){
 const m=ledModel(props),[s,onLayout]=useSize(),g=T.ledGeometry,b=T.bezels[m.bezel],colors=T.led[m.color];
 const scale=s.height>0?Math.max(.5,s.height/150):1,inset=g.inset*scale,labelHeight=Math.max(12,g.labelSize*scale*1.7);
 const w=Math.max(0,s.width-2*inset),h=Math.max(0,s.height-2*inset);
 return <Frame label={m.ariaLabel} defaultStyle={{width:'100%',aspectRatio:(m.width+42)/150}} style={props.style} testID={props.testID} onLayout={onLayout}>
  <Surface paint={b} width={s.width} height={s.height} radius={g.radius*scale} edge={b.edge}/>
  <View {...hiddenDecor} style={{position:'absolute',left:inset,right:inset,top:inset,bottom:inset,overflow:'hidden',borderRadius:g.glassRadius*scale}}>
   <Surface paint={g.glass} width={w} height={h} radius={g.glassRadius*scale} edge={g.glassBorder} edgeWidth={2*scale}/>
   <View style={{flex:1,paddingHorizontal:g.glassPadding[1]*scale,paddingVertical:Math.min(12*scale,h*.09)}}>
    {m.label!==''?<Text numberOfLines={1} style={{height:labelHeight,textAlign:'center',fontSize:g.labelSize*scale,letterSpacing:g.labelSize*scale*g.labelTracking,color:g.labelColor,textTransform:'uppercase',...font('utility',props.fontFamily)}}>{m.label}</Text>:null}
    <View style={{flex:1,minHeight:1}}>
    <Svg width="100%" height="100%" viewBox={`0 0 ${m.width} ${m.height}`} preserveAspectRatio="xMidYMid meet" accessible={Platform.OS==='web'?undefined:false}>
     {m.items.map((c,i)=><G key={i} transform={`translate(${c.x} 4)`}>
      {c.kind==='digit'?Object.entries(T.segments).map(([key,p])=>{const on=m.power&&c.active.includes(key);return <G key={key}>{on&&m.glow?<Polygon points={p} fill={colors[2]} stroke={colors[2]} strokeWidth={3} opacity={.22}/>:null}<Polygon points={p} fill={on?colors[0]:g.offFill} stroke={on?colors[1]:g.offStroke} strokeWidth={on?g.onStrokeWidth:g.offStrokeWidth} opacity={on?m.brightness:g.offOpacity}/></G>}):c.dots.map(y=><G key={y}>{m.power&&m.glow?<Circle cx={7} cy={y} r={5.5} fill={colors[2]} opacity={.22}/>:null}<Circle cx={7} cy={y} r={4} fill={m.power?colors[0]:g.offFill} stroke={m.power?colors[1]:g.offStroke} strokeWidth={m.power?g.onStrokeWidth:g.offStrokeWidth} opacity={m.power?m.brightness:g.offOpacity}/></G>)}
     </G>)}
    </Svg>
    </View>
    {m.bad&&m.power?<Text numberOfLines={1} style={{textAlign:'center',color:g.overflowColor,fontSize:Math.max(9,10*scale),...font('utility',props.fontFamily)}}>VALUE OUT OF RANGE</Text>:null}
   </View>
  </View>
 </Frame>
}
