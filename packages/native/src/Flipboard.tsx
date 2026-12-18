import React,{memo,useLayoutEffect,useRef,useState} from 'react';
import {Animated,Easing,Text,View} from 'react-native';
import {visualTokens as T} from './visual-tokens.generated';
import {flipModel,type FlipOptions,type PlateFace,type Bezel} from './model';
import {Surface,Frame,useSize,useMotion,font,hiddenDecor,type Sizing} from './graphics';
export interface FlipboardProps extends FlipOptions,Sizing {fontFamily?:string}
// Same face twice, each half clips the same full-height glyph at the hinge.
type HalfProps={char:string;side:'top'|'bottom';width:number;height:number;face:PlateFace;glyphSize:number;fontFamily?:string;radius:number};
function Half({char,side,width,height,face,glyphSize,fontFamily,radius}:HalfProps){
 const p=T.plates[face],half=height/2;
 return <View style={{width,height:half,overflow:'hidden',borderTopLeftRadius:side==='top'?radius:1,borderTopRightRadius:side==='top'?radius:1,borderBottomLeftRadius:side==='bottom'?radius:1,borderBottomRightRadius:side==='bottom'?radius:1}}>
  <Surface paint={p} width={width} height={half} radius={0}/>
  <View style={{position:'absolute',width,height,top:side==='top'?0:-half,alignItems:'center',justifyContent:'center'}}>
   <Text numberOfLines={1} style={{fontSize:glyphSize,lineHeight:glyphSize*1.12,color:p.ink,textAlign:'center',fontVariant:['tabular-nums'],...font('display',fontFamily)}}>{char}</Text>
  </View>
 </View>
}
interface CellProps {char:string;width:number;height:number;bezel:Bezel;face:PlateFace;glyphSize:number;duration:number;motion:boolean;fontFamily?:string}
const FlipCell=memo(function FlipCell({char,width,height,bezel,face,glyphSize,duration,motion,fontFamily}:CellProps){
 const old=useRef(char),revision=useRef(0),progress=useRef(new Animated.Value(0)).current;
 const [transition,setTransition]=useState<{from:string;to:string}|null>(null);
 // Layout effect runs before paint, cancels any obsolete transition; non-motion instantly shows target.
 useLayoutEffect(()=>{
  const from=old.current;old.current=char;
  const rev=++revision.current;progress.stopAnimation();progress.setValue(0);
  if(!motion||duration<=0||from===char){setTransition(null);return}
  setTransition({from,to:char});
  const a=Animated.timing(progress,{toValue:1,duration,easing:Easing.linear,useNativeDriver:true,isInteraction:false});
  a.start(({finished})=>{if(finished&&revision.current===rev)setTransition(null)});
  return()=>{revision.current++;a.stop();};
 },[char,duration,motion,progress]);
 const g=T.flip,k=width/g.cellWidth,i=g.windowInset*k,iw=Math.max(0,width-i*2),ih=Math.max(0,height-i*2),h=ih/2;
 const changing=motion&&transition?.to===char&&transition.from!==char;
 const from=changing?transition.from:char;
 const top=progress.interpolate({inputRange:[0,.48,1],outputRange:[1,.001,.001],extrapolate:'clamp'}),bottom=progress.interpolate({inputRange:[0,.48,1],outputRange:[.001,.001,1],extrapolate:'clamp'});
 const common={width:iw,height:ih,face,glyphSize,fontFamily,radius:g.halfRadius*k};
 return <View style={{width,height}}>
  <Surface paint={T.bezels[bezel]} width={width} height={height} radius={g.radius*k}/>
  <View style={{position:'absolute',left:i,top:i,width:iw,height:ih,backgroundColor:g.window,borderRadius:g.windowRadius*k,overflow:'hidden'}}>
   <View style={{position:'absolute',top:0}}><Half {...common} side="top" char={char}/></View>
   <View style={{position:'absolute',top:h}}><Half {...common} side="bottom" char={from}/></View>
   {changing?<><Animated.View style={{position:'absolute',top:0,width:iw,height:h,transformOrigin:'50% 100%',transform:[{scaleY:top}]}}><Half {...common} side="top" char={from}/></Animated.View>
    <Animated.View style={{position:'absolute',top:h,width:iw,height:h,transformOrigin:'50% 0%',transform:[{scaleY:bottom}]}}><Half {...common} side="bottom" char={char}/></Animated.View></>:null}
  </View>
  <View style={{position:'absolute',width,height:g.seamHeight*k,top:(height-g.seamHeight*k)/2,backgroundColor:g.seam}}/>
  {[2*k,width-2*k-g.pinWidth*k].map((left,index)=><View key={index} style={{position:'absolute',left,top:(height-g.pinHeight*k)/2,width:g.pinWidth*k,height:g.pinHeight*k,backgroundColor:g.pin,borderRadius:k}}/>)}
 </View>
});
export function Flipboard(props:FlipboardProps){
 const m=flipModel(props),[s,onLayout]=useSize(),motion=useMotion(m.motion),g=T.flip;
 const units=m.items.reduce((sum,c)=>sum+(c.separator ? .34 : 1),0),gaps=Math.max(0,m.items.length-1);
 const desired=m.cellWidth,baseGap=Math.max(4,Math.min(10,desired*.1));
 const fit=s.width>0?Math.max(0,s.width/(Math.max(1,units)*desired+gaps*baseGap)):1;
 const heightFit=s.height>0?s.height*g.ratio/desired:1,scale=Math.min(1,fit,heightFit);
 const width=desired*scale,height=width/g.ratio,gap=baseGap*scale;
 return <Frame label={m.ariaLabel} defaultStyle={{width:'100%',height:desired/g.ratio}} style={props.style} testID={props.testID} onLayout={onLayout}>
  <View key={m.key} {...hiddenDecor} style={{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',gap}}>
   {s.width>0&&s.height>0&&m.items.map((c,i)=>c.separator?<View key={i} style={{width:width*.34,height,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:g.separatorSize*width/g.cellWidth,color:g.separator,...font('display',props.fontFamily)}}>{c.char===' '?'\u00a0':c.char}</Text></View>:<FlipCell key={i} {...{char:c.char,width,height,bezel:m.bezel,face:m.face,glyphSize:m.glyphSize*scale,duration:m.duration,motion,fontFamily:props.fontFamily}}/>)}
  </View>
 </Frame>
}
