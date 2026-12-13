/** Original seven-segment vector instrument; data is controlled by caller. */
const SEGMENTS={"a":"10,4 46,4 51,9 46,14 10,14 5,9","b":"47,16 52,11 57,16 57,43 52,48 47,43","c":"47,53 52,48 57,53 57,80 52,85 47,80","d":"10,82 46,82 51,87 46,92 10,92 5,87","e":"4,53 9,48 14,53 14,80 9,85 4,80","f":"4,16 9,11 14,16 14,43 9,48 4,43","g":"10,43 46,43 51,48 46,53 10,53 5,48"};
const DIGITS={"0":"abcdef","1":"bc","2":"abdeg","3":"abcdg","4":"bcfg","5":"acdfg","6":"acdefg","7":"abc","8":"abcdefg","9":"abcdfg","-":"g"," ":""};
const COLORS=new Set(["amber","ruby","emerald","sapphire","ice","violet"]);
const METALS=new Set(["gold","rose","chrome","bronze","nickel"]);
const NS='http://www.w3.org/2000/svg';
function node(tag,cls){const e=document.createElement(tag);e.className=cls;return e}
function vector(tag,attrs={}){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e}
export function createLedDisplay(initial={}){
 const el=node('div','bw-instrument'),glass=node('div','bw-glass'),label=node('div','bw-instrument-label'),overflow=node('div','bw-overflow');
 const svg=vector('svg',{'aria-hidden':'true',preserveAspectRatio:'xMidYMid meet'});label.setAttribute('aria-hidden','true');overflow.textContent='VALUE OUT OF RANGE';overflow.hidden=true;overflow.setAttribute('aria-hidden','true');
 glass.append(label,svg,overflow);el.append(glass);el.setAttribute('role','img');
 let o={value:'0',label:'SCORE',cells:4,color:'amber',bezel:'gold',brightness:1,power:true},layoutKey='',groups=[];
 function update(patch={}){
  o={...o,...patch};const n=Math.min(12,Math.max(1,Math.trunc(Number(o.cells)||4))),raw=String(o.value??'');
  const valid=/^[0-9 :.-]+$/.test(raw),digitCount=raw.replace(/[:.]/g,'').length, bad=!valid||digitCount>n||raw.length>n*2;
  const formatted=bad?'-'.repeat(n):' '.repeat(n-digitCount)+raw;
  // Decimal and colon occupy fixed narrow separator positions; choose a stable value format for timers.
  const key=[...formatted].map(c=>c===':'?':':c==='.'?'.':'D').join('');
  if(key!==layoutKey){
   layoutKey=key;svg.replaceChildren();groups=[];let x=4;
   for(const ch of formatted){
    const g=vector('g',{transform:'translate('+x+' 4)'}),parts={};
    if(ch===':'||ch==='.'){
     const ys=ch===':'?[32,63]:[86];for(let i=0;i<ys.length;i++){const dot=vector('circle',{cx:7,cy:ys[i],r:4,class:'bw-seg'});g.append(dot);parts[i]=dot}x+=19;
    }else{
     for(const [k,points] of Object.entries(SEGMENTS)){const p=vector('polygon',{points,class:'bw-seg'});g.append(p);parts[k]=p}x+=64;
    }
    svg.append(g);groups.push(parts);
   }
   svg.setAttribute('viewBox','0 0 '+(x+1)+' 104');
  }
  [...formatted].forEach((ch,i)=>{const active=ch===':'||ch==='.'?Object.keys(groups[i]):[...(DIGITS[ch]||'')];for(const [k,p] of Object.entries(groups[i]))p.setAttribute('class','bw-seg'+(active.includes(k)?' on':''))});
  el.dataset.color=COLORS.has(o.color)?o.color:'amber';el.dataset.bezel=METALS.has(o.bezel)?o.bezel:'gold';el.dataset.power=String(o.power!==false);
  const intensity=Number(o.brightness);el.style.setProperty('--intensity',String(Number.isFinite(intensity)?Math.min(1,Math.max(.25,intensity)):1));
  label.textContent=String(o.label??'');overflow.hidden=!bad||o.power===false;
  el.setAttribute('aria-label',label.textContent+': '+(o.power===false?'display off':bad?'value out of range':raw.trim()));
 }
 update(initial);return{element:el,update};
}
