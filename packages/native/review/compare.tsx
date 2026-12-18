import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createLedDisplay as webLed} from '../../../web/led.js';
import {createFlipboard as webFlip} from '../../../web/flipboards.js';
import {createAnswerPanel as webAnswer} from '../../../web/mechanical.js';
import {createButton as webButton} from '../../../web/button.js';
import {LedDisplay,Flipboard,AnswerPanel,MechanicalButton} from '../src';
import './review-fonts.css';
const leds=[{label:'TIME',value:'1:18',cells:3,color:'ice',bezel:'nickel'},{label:'SCORE',value:'595',cells:4,color:'violet',bezel:'nickel'},{label:'ROUND',value:'12',cells:3,color:'amber',bezel:'nickel'}] as const;
const answers=[{rank:1,revealed:false,bezel:'chrome',concealedFace:'graphite',revealedFace:'white'},{rank:2,revealed:true,answer:'SAMPLE ANSWER',points:42,bezel:'chrome',concealedFace:'graphite',revealedFace:'white'}] as const;
const buttons=[{label:'White',face:'white'},{label:'Black',face:'black'},{label:'Violet selected',face:'violet',mode:'latch',selected:true},{label:'Disabled',face:'ruby',disabled:true},{label:'Loading',face:'emerald',loading:true},{label:'Sapphire',face:'sapphire'}] as const;
for(const o of leds){const slot=document.createElement('div');slot.className='webled';slot.append(webLed(o).element);document.querySelector('#web-leds')!.append(slot)}
document.querySelector('#web-flap')!.append(webFlip({label:'Hint',value:'G__P',motion:false}).element);
for(const o of answers){const slot=document.createElement('div');slot.className='webpanel';slot.append(webAnswer(o).element);document.querySelector('#web-answers')!.append(slot)}
for(const o of buttons)document.querySelector('#web-buttons')!.append(webButton({...o,bezel:'chrome',glow:false}).element);
function App(){const [changed,setChanged]=useState(false),[latched,setLatched]=useState(true);return <><h2>React Native · browser renderer proxy</h2><div className="section"><p className="rowtitle">Seven segment LED</p><div className="leds">{leds.map(o=><div className="webled" key={o.label}><LedDisplay {...o} style={{height:o.cells===4?160:180}}/></div>)}</div></div><div><p className="rowtitle">Split flap · graphite / nickel</p><div className="hint"><Flipboard label="Hint" value={changed?"GR_P":"G__P"} motion={false} bezel="nickel" face="graphite" cellWidth={85} glyphSize={58}/></div></div><div><p className="rowtitle">Answer panel · graphite / white, chrome</p><div className="samples">{answers.map(o=><AnswerPanel key={o.rank} {...o} {...(o.rank===1&&changed?{revealed:true,answer:"REVEALED",points:17}:{})} motion={false} style={{height:100}}/>)}</div></div><div><p className="rowtitle">Mechanical cap · chrome</p><div className="samples">{buttons.map(o=><MechanicalButton key={o.label} {...o} {...(o.label==="Violet selected"?{selected:latched,onChange:setLatched}:o.label==="White"?{onPress:()=>setChanged(v=>!v)}:{})} bezel="chrome" glow={false} motion={false} style={{height:70}}/>)}</div></div><p className="caption">Actual native React components via react-native-web / SVG web adapter. Not an Apple-platform rendering claim.</p></>}
createRoot(document.getElementById('native-root')!).render(<App/>);
