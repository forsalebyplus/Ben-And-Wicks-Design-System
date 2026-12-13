const make=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e};
const btn=(text,fn,label=text)=>{const e=make('button','',text);e.type='button';e.setAttribute('aria-label',label);e.onclick=fn;return e};
const rack=()=>{const element=make('div','bw-rack'),body=make('div','bw-well');element.append(body);return{element,body}};
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return null;const [y,m,d]=s.split('-').map(Number),x=new Date(y,m-1,d,12);return iso(x)===s?x:null};
const spoken=d=>d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
export function createCalendar({value='',onChange=()=>{}}={}){
 const {element,body}=rack(),head=make('div','bw-toolbar'),month=make('strong'),grid=make('div','bw-calendar'),foot=make('div','bw-toolbar'),status=make('div','bw-note');status.setAttribute('role','status');grid.setAttribute('role','group');grid.setAttribute('aria-label','Choose date');
 let selected=parse(value),today=new Date(),cursor=selected||today,view=new Date(cursor.getFullYear(),cursor.getMonth(),1,12);
 function move(n){view=new Date(view.getFullYear(),view.getMonth()+n,1,12);cursor=view;render()}
 head.append(btn('‹',()=>move(-1),'Previous month'),month,btn('›',()=>move(1),'Next month'));foot.append(btn('− year',()=>move(-12),'Previous year'),btn('Today',()=>{cursor=new Date();view=new Date(cursor.getFullYear(),cursor.getMonth(),1,12);render()}),btn('+ year',()=>move(12),'Next year'));body.append(head,grid,foot,status);
 function render(focus=false){month.textContent=view.toLocaleDateString('en-US',{month:'long',year:'numeric'});grid.replaceChildren();for(const n of ['Su','Mo','Tu','We','Th','Fr','Sa'])grid.append(make('span','day',n));for(let i=0;i<view.getDay();i++)grid.append(make('span'));const max=new Date(view.getFullYear(),view.getMonth()+1,0,12).getDate();
 for(let i=1;i<=max;i++){const d=new Date(view.getFullYear(),view.getMonth(),i,12),b=btn(String(i),()=>{selected=d;cursor=d;render(true);onChange(iso(d))},spoken(d));b.dataset.date=iso(d);b.dataset.today=String(iso(d)===iso(today));b.setAttribute('aria-pressed',String(Boolean(selected&&iso(selected)===iso(d))));b.tabIndex=iso(cursor)===iso(d)?0:-1;b.onkeydown=e=>{const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-d.getDay(),End:6-d.getDay()}[e.key];if(delta===undefined)return;e.preventDefault();cursor=new Date(d.getFullYear(),d.getMonth(),d.getDate()+delta,12);view=new Date(cursor.getFullYear(),cursor.getMonth(),1,12);render(true)};grid.append(b)}
 status.textContent=selected?'Selected: '+spoken(selected):'No date selected';if(focus)grid.querySelector('[data-date="'+iso(cursor)+'"]')?.focus()
 }render();return{element,getValue:()=>selected?iso(selected):'',setValue:v=>{selected=parse(v);if(selected){cursor=selected;view=new Date(cursor.getFullYear(),cursor.getMonth(),1,12)}render()}};
}
export function createTimePicker({value='19:30',minuteStep=5,onChange=()=>{}}={}){
 const {element,body}=rack(),row=make('div','bw-time'),status=make('div','bw-note');status.setAttribute('role','status');let h=19,m=30;const step=Math.min(60,Math.max(1,Math.trunc(minuteStep)||5));
 function wheel(label,change){const w=make('div','bw-wheel'),input=make('input');input.type='text';input.inputMode='numeric';input.maxLength=2;input.setAttribute('aria-label',label);w.append(btn('+',()=>change(1),'Increase '+label),input,btn('−',()=>change(-1),'Decrease '+label));return{w,input}}
 const hour=wheel('hour',n=>{h=(h+n+24)%24;commit()}),minute=wheel('minute',n=>{const total=(h*60+m+n*step+1440)%1440;h=Math.floor(total/60);m=total%60;commit()}),mer=make('div','bw-ampm'),am=btn('AM',()=>{h%=12;commit()}),pm=btn('PM',()=>{h=h%12+12;commit()});mer.append(am,pm);row.append(hour.w,make('strong','',':'),minute.w,mer);body.append(row,status);
 function render(){hour.input.value=pad(h%12||12);minute.input.value=pad(m);am.setAttribute('aria-pressed',String(h<12));pm.setAttribute('aria-pressed',String(h>=12));status.textContent='Selected: '+(h%12||12)+':'+pad(m)+' '+(h<12?'AM':'PM')}
 const getValue=()=>pad(h)+':'+pad(m);function commit(){render();onChange(getValue())}function setValue(v){if(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v))[h,m]=v.split(':').map(Number);render()}
 hour.input.onchange=()=>{const n=Number(hour.input.value);if(/^\d{1,2}$/.test(hour.input.value)&&n>=1&&n<=12)h=(h>=12?12:0)+n%12;else{render();status.textContent='Enter an hour from 1 to 12.';return}commit()};minute.input.onchange=()=>{const n=Number(minute.input.value);if(/^\d{1,2}$/.test(minute.input.value)&&n>=0&&n<60)m=n;else{render();status.textContent='Enter a minute from 00 to 59.';return}commit()};setValue(value);return{element,getValue,setValue};
}
export function createFileDrop({accept='',multiple=true,maxBytes=20*1024*1024,maxFiles=12,onChange=()=>{}}={}){
 const {element,body}=rack(),drop=make('div','bw-drop'),input=make('input'),list=make('ul','bw-file-list'),status=make('div','bw-note');let files=[];input.type='file';input.accept=accept;input.multiple=multiple;input.hidden=true;status.setAttribute('role','status');const browse=btn('Browse files',()=>input.click());drop.append(make('strong','','Drop files here'),make('p','bw-note','or choose from your device'),browse,input);body.append(drop,list,status);
 const matches=f=>!accept||accept.split(',').some(a=>{a=a.trim().toLowerCase();return a.startsWith('.')?f.name.toLowerCase().endsWith(a):a.endsWith('/*')?f.type.startsWith(a.slice(0,-1)):f.type===a});
 function render(){list.replaceChildren();files.forEach((f,i)=>{const li=make('li'),remove=btn('Remove',()=>{files.splice(i,1);render();status.textContent='Removed '+f.name;onChange([...files]);browse.focus()},'Remove '+f.name);li.append(make('span','',f.name+' · '+Math.max(1,Math.round(f.size/1024))+' KB'),remove);list.append(li)})}
 function add(items){const next=multiple?[...files]:[];let rejected=0;for(const f of items){if(!matches(f)||f.size>maxBytes||next.length>=(multiple?maxFiles:1)){rejected++;continue}if(!next.some(x=>x.name===f.name&&x.size===f.size&&x.lastModified===f.lastModified))next.push(f)}if(multiple||next.length)files=next;render();status.textContent=files.length+' selected'+(rejected?' · '+rejected+' rejected (type, size or count limit)':'');onChange([...files])}
 input.onchange=()=>{add(input.files);input.value=''};drop.ondragover=e=>{e.preventDefault();drop.dataset.drag='true'};drop.ondragleave=()=>drop.dataset.drag='false';drop.ondrop=e=>{e.preventDefault();drop.dataset.drag='false';add(e.dataTransfer.files)};return{element,getFiles:()=>[...files]};
}
export function createPhotoSelector({items=[],selectedId=null,onChange=()=>{}}={}){
 const {element,body}=rack(),image=make('img','bw-photo'),head=make('div','bw-toolbar'),title=make('strong'),counter=make('span','bw-note'),thumbs=make('div','bw-thumbs');let photos=[...items],index=Math.max(0,photos.findIndex(x=>x.id===selectedId));thumbs.setAttribute('role','group');thumbs.setAttribute('aria-label','Choose photo');const prev=btn('‹',()=>choose(index-1),'Previous photo'),next=btn('›',()=>choose(index+1),'Next photo');head.append(prev,title,counter,next);body.append(image,head,thumbs);
 function choose(i,notify=true){index=Math.max(0,Math.min(photos.length-1,i));const p=photos[index];image.hidden=!p;if(p){image.src=p.src;image.alt=p.alt||p.label||'Photo'}else{image.removeAttribute('src');image.alt=''}title.textContent=p?.label||'No photos';counter.textContent=p?(index+1)+' / '+photos.length:'';prev.disabled=index<=0;next.disabled=index>=photos.length-1;thumbs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));if(notify&&p)onChange(p.id)}
 function setItems(items){photos=[...items];thumbs.replaceChildren();photos.forEach((p,i)=>{const b=btn('',()=>choose(i),'Select '+(p.label||'photo '+(i+1))),img=make('img');img.src=p.src;img.alt='';b.append(img);thumbs.append(b)});choose(index,false)}setItems(photos);return{element,getValue:()=>photos[index]?.id??null,setItems};
}
let sequence=0;
export function createGameCode({length=6,minLength=4,maxLength=8,adaptive=false,alphabet='alphanumeric',placeholder='dash',emptyStyle='solid',value='',onChange=()=>{}}={}){
 const bound=(v,f)=>Math.min(10,Math.max(3,Math.trunc(Number(v))||f));
 const min=adaptive?bound(minLength,4):bound(length,6),max=adaptive?Math.max(min,bound(maxLength,8)):min;
 const element=make('div'),label=make('label','','Game code'),wrap=make('div','bw-code-wrap'),slots=make('div','bw-code-slots'),input=make('input','bw-code-input'),status=make('div','bw-note');
 input.id='bw-code-'+(++sequence);label.htmlFor=input.id;status.id=input.id+'-help';input.setAttribute('aria-describedby',status.id);input.type='text';input.inputMode=alphabet==='numeric'?'numeric':'text';input.autocomplete='off';input.autocapitalize='characters';input.spellcheck=false;slots.setAttribute('aria-hidden','true');wrap.append(slots,input);element.append(label,wrap,status);wrap.dataset.adaptive=String(adaptive);wrap.dataset.emptyStyle=['solid','dashed','outline','bare'].includes(emptyStyle)?emptyStyle:'solid';
 const clean=v=>String(v).toUpperCase().replace(alphabet==='numeric'?/[^0-9]/g:alphabet==='letters'?/[^A-Z]/g:/[^A-Z0-9]/g,'').slice(0,max);
 const eligible=v=>v.length>=min&&v.length<=max;
 function render(){const v=input.value,pos=input.selectionStart??v.length,n=adaptive?Math.max(min,Math.min(max,v.length+1)):min;slots.style.setProperty('--slots',n);wrap.style.setProperty('--slots',n);
 slots.replaceChildren();for(let i=0;i<n;i++){const s=make('div','bw-slot'),c=make('span','',v[i]||(placeholder==='dash'?'–':placeholder==='zero'?'0':placeholder==='letter'?'A':''));s.dataset.empty=String(!v[i]);s.dataset.current=String(document.activeElement===input&&i===Math.min(pos,n-1));s.append(c);slots.append(s)}
 status.textContent=(adaptive?min+'–'+max:min)+' '+(alphabet==='numeric'?'digits':alphabet==='letters'?'letters':'letters or digits')+' · '+v.length+' entered'+(eligible(v)?adaptive?' · Ready to submit':' · Complete':'');
 }
 function setValue(v,notify=false){input.value=clean(v);render();if(notify)onChange(input.value,eligible(input.value))}
 input.oninput=()=>{const raw=input.value,pos=input.selectionStart??raw.length,cleanPos=clean(raw.slice(0,pos)).length;input.value=clean(raw);input.setSelectionRange(cleanPos,cleanPos);render();onChange(input.value,eligible(input.value))};
 for(const event of ['focus','blur','keyup','select','click'])input.addEventListener(event,render);setValue(value);
 return{element,input,getValue:()=>input.value,setValue,isEligible:()=>eligible(input.value)};
}
