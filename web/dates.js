// Ben&Wicks mechanical date family. ISO civil dates; no UTC conversion or dependencies.
const DAY=86400000;
const pad=(n,w=2)=>String(n).padStart(w,'0');
const civil=(y,m,d)=>{const x=new Date(0);x.setFullYear(y,m,d);x.setHours(12,0,0,0);return x};
export const dateISO=d=>pad(d.getFullYear(),4)+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
export function parseDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
 const [y,m,d]=value.split('-').map(Number);if(y<1||y>9999)return null;
 const result=civil(y,m-1,d);return dateISO(result)===value?result:null;
}
export function addDateDays(value,days){const d=parseDate(value);if(!d)return '';return dateISO(civil(d.getFullYear(),d.getMonth(),d.getDate()+days))}
export function addDateMonths(value,months){
 const d=parseDate(value);if(!d)return '';const start=civil(d.getFullYear(),d.getMonth()+months,1);
 return dateISO(civil(start.getFullYear(),start.getMonth(),Math.min(d.getDate(),civil(start.getFullYear(),start.getMonth()+1,0).getDate())));
}
export function calendarDates(year,month,weekStart=0){
 const first=civil(year,month,1),offset=(first.getDay()-weekStart+7)%7;
 return Array.from({length:42},(_,i)=>{const d=civil(year,month,1-offset+i);return {date:dateISO(d),day:d.getDate(),outside:d.getMonth()!==month}})
}
export function inclusiveDays(start,end){
 const a=parseDate(start),b=parseDate(end);if(!a||!b||start>end)return 0;
 const stamp=d=>{const x=new Date(0);x.setUTCFullYear(d.getFullYear(),d.getMonth(),d.getDate());x.setUTCHours(0,0,0,0);return x.getTime()};
 return Math.round((stamp(b)-stamp(a))/DAY)+1;
}
export const DATE_PICKER_OPTIONS=Object.freeze({
 appearance:['mechanical','lowProfile','minimal'],bezel:['gold','rose','chrome','bronze','nickel'],
 face:['gold','burgundy','ruby','emerald','sapphire','violet','graphite','white','black'],
 surface:['smoked','porcelain','black','ivory'],size:['compact','regular','large'],
 selectionShape:['rounded','circle','square'],presentation:['disclosure','inline']
});
function config(input={}){
 const o={label:'Date',value:'',start:'',end:'',min:'1900-01-01',max:'2100-12-31',required:false,disabled:false,readOnly:false,loading:false,clearable:true,showOutsideDays:true,weekStart:0,locale:'en-US',appearance:'mechanical',bezel:'gold',face:'gold',surface:'smoked',size:'regular',selectionShape:'rounded',presentation:'disclosure',glow:true,motion:true,defaultOpen:false,dismissOnOutside:true,onChange:()=>{},...input};
 for(const [k,values] of Object.entries(DATE_PICKER_OPTIONS))if(!values.includes(o[k]))throw new RangeError('Invalid '+k);
 o.min=o.min||'1900-01-01';o.max=o.max||'2100-12-31';
 if(!parseDate(o.min)||!parseDate(o.max)||o.min>o.max)throw new RangeError('Invalid date bounds');
 if(!Number.isInteger(o.weekStart)||o.weekStart<0||o.weekStart>6)throw new RangeError('weekStart must be 0–6');
 if(o.today&&!parseDate(o.today))throw new RangeError('Invalid today');
 if(o.disabledDates!=null&&(!Array.isArray(o.disabledDates)||o.disabledDates.some(d=>!parseDate(d))))throw new RangeError('Invalid disabledDates');
 if(typeof o.onChange!=='function')throw new TypeError('onChange must be a function');
 o.disabledDates=[...new Set(o.disabledDates||[])].sort();
 // Force Gregorian formatting to match the ISO grid, even for locales with another default calendar.
 new Intl.DateTimeFormat(o.locale,{calendar:'gregory'});
 return o;
}
const available=(v,o)=>!!parseDate(v)&&v>=o.min&&v<=o.max&&!o.disabledDates.includes(v);
export function validateDateSelection(value,options={}){
 const o=config(options),v=value??'';
 if(!v)return o.required?'Choose a date.':'';
 if(!available(v,o))return 'Choose an available date.';
 return '';
}
export function validateDateRangeSelection(start,end,options={}){
 const o=config(options);
 if(!start&&!end)return o.required?'Choose both dates.':'';
 if(!start||!end)return 'Choose both dates.';
 if(!available(start,o)||!available(end,o))return 'Choose available dates.';
 if(start>end)return 'End date must be on or after start date.';
 if(o.disabledDates.some(d=>d>=start&&d<=end))return 'The range includes an unavailable date.';
 return '';
}
const elt=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
function button(cls,text,label,fn){const b=elt('button',cls,text);b.type='button';b.setAttribute('aria-label',label);b.onclick=fn;return b}
let serial=0;
const equal=(a,b)=>a.start===b.start&&a.end===b.end;
function picker(options,range){
 let o=config({label:range?'Date range':'Date',...options}),today=o.today||dateISO(new Date());
 let committed=range?{start:o.value?.start||o.start||'',end:o.value?.end||o.end||''}:{start:o.value||'',end:''},draft={...committed},isOpen=false,disposed=false;
 const uid='bw-date-'+ ++serial;
 const element=elt('div','bw-material bw-date-picker'),label=elt('span','bw-date-label'),shell=elt('button','bw-date-field'),screen=elt('span','bw-date-screen'),readout=elt('span','bw-date-value'),icon=elt('span','bw-date-icon'),panel=elt('div','bw-date-bezel'),well=elt('div','bw-date-well'),toolbar=elt('div','bw-date-toolbar'),month=elt('select','bw-date-month'),year=elt('select','bw-date-year'),week=elt('div','bw-date-week'),grid=elt('div','bw-date-grid'),footer=elt('div','bw-date-footer'),status=elt('p','bw-date-status'),startInput=elt('input'),endInput=elt('input');
 label.id=uid+'-label';readout.id=uid+'-value';panel.id=uid+'-calendar';status.id=uid+'-status';shell.type='button';shell.setAttribute('aria-labelledby',label.id+' '+readout.id);shell.setAttribute('aria-controls',panel.id);shell.setAttribute('aria-describedby',status.id);icon.setAttribute('aria-hidden','true');screen.append(readout,icon);shell.append(screen);
 panel.setAttribute('role','group');panel.setAttribute('aria-labelledby',label.id);grid.setAttribute('role','group');grid.setAttribute('aria-label','Calendar days');week.setAttribute('aria-hidden','true');status.setAttribute('role','status');
 for(const input of [startInput,endInput])input.type='hidden';
 month.setAttribute('aria-label','Month');year.setAttribute('aria-label','Year');
 const prev=button('bw-date-nav','‹','Previous month',()=>navigate(-1)),next=button('bw-date-nav','›','Next month',()=>navigate(1)),clear=button('bw-date-quiet','Clear','Clear dates',()=>commit({start:'',end:''},true)),now=button('bw-date-quiet','Today','Today',()=>{if(range){setView(today);render();focusCursor()}else choose(today)}),apply=button('bw-date-apply','Apply range','Apply range',()=>{if(draft.start&&draft.end&&!error(draft))commit(draft,true)}),cancel=button('bw-date-quiet','Cancel','Cancel selection',()=>close(true));
 toolbar.append(prev,month,year,next);footer.append(clear,now);if(range)footer.append(cancel,apply);well.append(toolbar,week,grid,footer);panel.append(well);element.append(label,shell,panel,status,startInput);if(range)element.append(endInput);
 const locked=()=>o.disabled||o.readOnly||o.loading||disposed;
 const error=v=>range?validateDateRangeSelection(v.start,v.end,o):validateDateSelection(v.start,o);
 const clamp=v=>v<o.min?o.min:v>o.max?o.max:v;
 let cursor='',viewYear=2026,viewMonth=0;
 function setView(v){
  const d=parseDate(clamp(parseDate(v)?v:today));cursor=dateISO(d);viewYear=d.getFullYear();viewMonth=d.getMonth();
 }
 function nearest(v,dir=1,limit=366){
  for(let i=0;i<=limit&&v>=o.min&&v<=o.max;i++,v=addDateDays(v,dir))if(available(v,o))return v;return '';
 }
 const format=(v,opts)=>v?new Intl.DateTimeFormat(o.locale,{calendar:'gregory',...opts}).format(parseDate(v)):'';
 const full=v=>format(v,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 const short=(v,withYear=false)=>format(v,{month:'short',day:'numeric',...(withYear?{year:'numeric'}:{})});
 function currentValue(){return range?{...committed,error:error(committed)}:committed.start}
 function syncField(){
  label.textContent=o.label+(o.required?' *':'');label.title=o.label;
  const a=committed.start,b=committed.end;
  readout.textContent=!a?(o.placeholder||(range?'Select dates':'Select date')):range?(b?short(a,a.slice(0,4)!==b.slice(0,4))+' – '+short(b,true):short(a,true)+' – …'):format(a,{month:'long',day:'numeric',year:'numeric'});
  shell.setAttribute('aria-expanded',String(isOpen));shell.setAttribute('aria-invalid',String(!!error(committed)));shell.setAttribute('aria-disabled',String(locked()));
  shell.disabled=locked();shell.hidden=o.presentation==='inline';panel.hidden=!isOpen&&o.presentation!=='inline';
  startInput.name=range?(o.startName||''):(o.name||'');endInput.name=o.endName||'';startInput.value=a;endInput.value=b;startInput.disabled=endInput.disabled=!!o.disabled;
  element.dataset.open=String(isOpen);element.dataset.invalid=String(!!error(committed));element.setAttribute('aria-busy',String(!!o.loading));
 }
 function syncAppearance(){
  for(const k of Object.keys(DATE_PICKER_OPTIONS))element.dataset[k]=o[k];
  element.dataset.glow=String(!!o.glow);element.dataset.motion=String(!!o.motion);element.dataset.disabled=String(!!o.disabled);element.dataset.readOnly=String(!!o.readOnly);
  for(const [key,css] of Object.entries({selectedFaceColor:'--date-selected-face',selectedInk:'--date-selected-ink',rangeColor:'--date-range-color',rangeInk:'--date-range-ink',todayColor:'--date-today-color',fieldColor:'--date-field-bg',fieldInk:'--date-field-ink',focusColor:'--date-focus',glowColor:'--date-glow-color'})){
   if(o[key])element.style.setProperty(css,String(o[key]));else element.style.removeProperty(css)
  }
 }
 function rangeState(v){return range&&draft.start&&draft.end&&v>draft.start&&v<draft.end}
 function focusCursor(){grid.querySelector('[data-date="'+cursor+'"]')?.focus()}
 function render(focus=false){
  syncField();const min=parseDate(o.min),max=parseDate(o.max),first=civil(viewYear,viewMonth,1);
  const minY=min.getFullYear(),maxY=max.getFullYear();month.replaceChildren();year.replaceChildren();week.replaceChildren();
  for(let m=0;m<12;m++){const opt=elt('option','',format(dateISO(civil(viewYear,m,1)),{month:'long'}));opt.value=String(m);opt.disabled=(viewYear===minY&&m<min.getMonth())||(viewYear===maxY&&m>max.getMonth());month.append(opt)}
  for(let y=minY;y<=maxY;y++){const opt=elt('option','',String(y));opt.value=String(y);year.append(opt)}
  month.value=String(viewMonth);year.value=String(viewYear);
  for(let i=0;i<7;i++){const d=civil(2026,0,4+(o.weekStart+i)%7);week.append(elt('span','',format(dateISO(d),{weekday:'short'})))}
  prev.disabled=locked()||dateISO(first)<=dateISO(civil(minY,min.getMonth(),1));next.disabled=locked()||dateISO(first)>=dateISO(civil(maxY,max.getMonth(),1));month.disabled=year.disabled=locked();
  const days=calendarDates(viewYear,viewMonth,o.weekStart),focusable=days.filter(x=>!x.outside&&available(x.date,o));
  if(!focusable.some(x=>x.date===cursor))cursor=focusable[0]?.date||'';
  grid.replaceChildren();
  for(const {date,day,outside} of days){
   if((outside&&!o.showOutsideDays)||!parseDate(date)){grid.append(elt('span','bw-date-empty'));continue}
   const chosen=date===draft.start||!!(range&&date===draft.end),inside=!!rangeState(date),dayLabel=full(date)+(chosen?(range&&draft.start!==draft.end?(date===draft.start?', start date':', end date'):', selected'):inside?', within selected range':'');
   const b=button('bw-date-day',String(day),dayLabel,()=>choose(date));b.dataset.date=date;b.dataset.outside=String(outside);b.dataset.today=String(date===today);b.dataset.inRange=String(inside);b.dataset.endpoint=chosen?(range?(draft.start===draft.end?'both':date===draft.start?'start':'end'):'single'):'none';b.setAttribute('aria-pressed',String(chosen));if(date===today)b.setAttribute('aria-current','date');
   b.disabled=locked()||!available(date,o);b.tabIndex=!b.disabled&&date===cursor?0:-1;
   b.onkeydown=e=>{
    const d=parseDate(date),offset=(d.getDay()-o.weekStart+7)%7,delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-offset,End:6-offset}[e.key];let target;
    if(delta!==undefined){e.preventDefault();target=addDateDays(date,delta);if(e.key==='Home'||e.key==='End')target=nearest(clamp(target),e.key==='Home'?1:-1,6);else target=nearest(clamp(target),Math.sign(delta)||1)}
    else if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();target=nearest(clamp(addDateMonths(date,(e.key==='PageUp'?-1:1)*(e.shiftKey?12:1))),e.key==='PageUp'?-1:1)}
    if(target&&target>=o.min&&target<=o.max){setView(target);render(true)}
   };grid.append(b);
  }
  clear.hidden=!o.clearable||o.required;clear.disabled=locked()||(!committed.start&&!draft.start);
  now.disabled=locked()||!available(today,o);cancel.hidden=o.presentation==='inline';cancel.disabled=locked();apply.disabled=locked()||!draft.start||!draft.end||!!error(draft);
  const err=isOpen||o.presentation==='inline'?error(draft):error(committed);
  status.textContent=range?(draft.start&&draft.end&&!err?inclusiveDays(draft.start,draft.end)+(draft.start===draft.end?' day selected':' days selected'):err&&draft.start&&draft.end?err:draft.start?'Select an end date.':o.required?'Choose both dates.':'Select a start date.'):(committed.start&&!err?full(committed.start):err||'No date selected.');
  if(locked())status.textContent=o.loading?'Loading…':o.readOnly?'Read only · '+status.textContent:status.textContent;
  if(focus)focusCursor();
 }
 function navigate(n){const v=addDateMonths(dateISO(civil(viewYear,viewMonth,1)),n);if(parseDate(v)){setView(clamp(v));render()}}
 function changeView(){setView(clamp(dateISO(civil(Number(year.value),Number(month.value),1))));render()}
 month.onchange=year.onchange=changeView;
 function choose(date){
  if(locked()||!available(date,o))return;
  if(!range){commit({start:date,end:''},true);return}
  if(!draft.start||draft.end)draft={start:date,end:''};
  else draft=date<draft.start?{start:date,end:draft.start}:{start:draft.start,end:date};
  setView(date);render(true)
 }
 function commit(v,notify){
  if(locked()||((v.start||v.end)&&error(v)))return false;
  const changed=!equal(committed,v);committed={...v};draft={...v};setView(v.start||today);
  if(o.presentation==='disclosure')close(true);else render(true);
  if(changed&&notify)o.onChange(range?{...committed,complete:!!committed.start&&!!committed.end,error:error(committed)}:committed.start);
  return true
 }
 function outside(e){if(!element.contains(e.target))close(false)}
 function open(focus=false){
  if(locked()||disposed)return;isOpen=true;draft={...committed};setView(draft.start||today);render(focus);
  if(o.presentation==='disclosure'&&o.dismissOnOutside)document.addEventListener('pointerdown',outside,true)
 }
 function close(focus=false){
  if(o.presentation==='inline')return;isOpen=false;draft={...committed};document.removeEventListener('pointerdown',outside,true);render();if(focus&&!locked())shell.focus()
 }
 shell.onclick=()=>isOpen?close(true):open(true);
 shell.onkeydown=e=>{if(e.key==='ArrowDown'&&!isOpen){e.preventDefault();open(true)}};
 element.onkeydown=e=>{if(e.key==='Escape'&&isOpen&&o.presentation==='disclosure'){e.preventDefault();e.stopPropagation();close(true)}};
 function normalize(v){return range?{start:v?.start||'',end:v?.end||''}:{start:typeof v==='string'?v:'',end:''}}
 function setValue(v){const val=normalize(v);if((val.start||val.end)&&error(val))return false;committed={...val};draft={...val};setView(val.start||today);render();return true}
 function update(p={}){
  const nextConfig=config({...o,...p});o=nextConfig;today=o.today||dateISO(new Date());
  if((committed.start||committed.end)&&error(committed))committed={start:'',end:''};
  const supplied=range?('start'in p||'end'in p||'value'in p):'value'in p;
  if(supplied)setValue(range?(p.value||{start:p.start??committed.start,end:p.end??committed.end}):p.value);
  else {if((draft.start&&!available(draft.start,o))||(draft.end&&error(draft)))draft={...committed};setView(cursor||committed.start||today)}
  syncAppearance();document.removeEventListener('pointerdown',outside,true);if(locked()||o.presentation==='inline'){isOpen=o.presentation==='inline';if(locked())draft={...committed}}else if(isOpen&&o.dismissOnOutside)document.addEventListener('pointerdown',outside,true);
  render()
 }
 function dispose(){disposed=true;document.removeEventListener('pointerdown',outside,true);isOpen=false;render()}
 if((committed.start||committed.end)&&error(committed))committed={start:'',end:''};draft={...committed};setView(committed.start||today);syncAppearance();isOpen=o.presentation==='inline';render();if(o.defaultOpen&&!isOpen)open();
 return {element,getValue:currentValue,setValue,update,open,close,dispose,validate:()=>error(committed)};
}
export function createDatePicker(options={}){return picker(options,false)}
export function createDateRangePicker(options={}){return picker(options,true)}
