/** Platform independent, deterministic deliberate-confirm state machine. */
export const DRAG_THRESHOLD=.9, ACTIVATE_WINDOW=3000, HOLD_MS=1000;
export const initialSlideState=()=>({phase:'idle',progress:0,deadline:0,started:0});
const done=()=>({phase:'confirmed',progress:1,deadline:0,started:0});
export function reduceSlide(s,a){
 if(a.type==='reset')return initialSlideState();
 if(s.phase==='confirmed')return s;
 if(a.blocked||a.type==='cancel')return initialSlideState();
 switch(a.type){
 case 'drag-start':return {...initialSlideState(),phase:'drag'};
 case 'drag':{
  if(s.phase!=='drag'||!Number.isFinite(a.progress))return s;
  const p=Math.max(0,Math.min(1,a.progress));return p>=DRAG_THRESHOLD?done():{...s,progress:p};
 }
 case 'drag-end':return s.phase==='drag'?initialSlideState():s;
 case 'activate':return s.phase==='armed'&&a.now<=s.deadline?done():{...initialSlideState(),phase:'armed',deadline:a.now+ACTIVATE_WINDOW};
 case 'expire':return s.phase==='armed'&&a.now>=s.deadline?initialSlideState():s;
 case 'hold-start':return s.phase==='hold'?s:{...initialSlideState(),phase:'hold',started:a.now};
 case 'hold-tick':return s.phase==='hold'?(a.now-s.started>=HOLD_MS?done():{...s,progress:Math.max(0,(a.now-s.started)/HOLD_MS)}):s;
 case 'hold-end':return s.phase==='hold'?initialSlideState():s;
 default:return s;
 }
}
