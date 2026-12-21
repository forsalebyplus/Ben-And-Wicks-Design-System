export type SlideState={phase:'idle'|'drag'|'armed'|'hold'|'confirmed';progress:number;deadline:number;started:number};
export type SlideAction=({type:'reset'|'cancel'|'drag-start'|'drag-end'|'hold-end'}|{type:'drag';progress:number}|{type:'activate'|'expire'|'hold-start'|'hold-tick';now:number})&{blocked?:boolean};
export const DRAG_THRESHOLD:number, ACTIVATE_WINDOW:number,HOLD_MS:number;
export function initialSlideState():SlideState;
export function reduceSlide(s:SlideState,a:SlideAction):SlideState;
