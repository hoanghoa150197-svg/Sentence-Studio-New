import {align} from './reading.js?v=1.4.4';

// Preserve the stored pronunciation, including contextual readings. Split joined
// Hanyu Pinyin only when the number of Han characters makes the split unambiguous.
const syllables=new Set(`a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lü lüe ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nun nuo nü nüe o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo m n ng hm hng ê`.split(/\s+/));
const han=/\p{Script=Han}/u, hanCount=s=>(s.match(/\p{Script=Han}/gu)||[]).length;
const toneMarks=/[\u0300\u0301\u0304\u030c]/g;
function legalSyllable(s){const n=s.toLowerCase().normalize('NFD'),base=n.replace(toneMarks,'').replace(/[1-5]$/,'').normalize('NFC').replace(/v/g,'ü');return syllables.has(base)&&(n.match(toneMarks)||[]).length<=1&&!/[1-5]./.test(n)&&!(/[1-5]$/.test(n)&&n.match(toneMarks));}
export function splitPinyin(phon,count){
 const chunks=(phon||'').normalize('NFC').match(/[a-züvêāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ\u0300-\u036f]+[1-5]?/giu)||[];
 if(chunks.length===count&&chunks.every(legalSyllable))return chunks;
 if(!count||!chunks.length||chunks.length>count)return null;
 // Memoize and retain at most two paths per syllable count. Never select an
 // arbitrary segmentation when more than one is possible.
 let totals=new Map([[0,[[]]]]);
 for(const chunk of chunks){
  const a=Array.from(chunk),memo=new Map();
  function paths(i){if(i===a.length)return new Map([[0,[[]]]]);if(memo.has(i))return memo.get(i);const out=new Map();for(let j=i+1;j<=Math.min(a.length,i+8);j++){const part=a.slice(i,j).join('');if(!legalSyllable(part))continue;for(const [n,tail] of paths(j)){if(n+1>count)continue;const list=out.get(n+1)||[];for(const x of tail)if(list.length<2)list.push([part,...x]);out.set(n+1,list);}}memo.set(i,out);return out;}
  const next=new Map();for(const [n,prev] of totals)for(const [m,ends] of paths(0)){if(n+m>count)continue;const list=next.get(n+m)||[];for(const p of prev)for(const e of ends)if(list.length<2)list.push([...p,...e]);next.set(n+m,list);}totals=next;
 }
 const choices=totals.get(count);return choices?.length===1?choices[0]:null;
}
export function hintPairs(parts,phon,language,pinyinEntry=false){
 if(pinyinEntry)return parts.map(text=>({text,reading:''}));
 if(language!=='zh')return align(parts,phon,language);
 const readings=splitPinyin(phon,parts.reduce((n,t)=>n+hanCount(t),0));let i=0;
 return parts.map(text=>({text,reading:readings?readings.slice(i,i+=hanCount(text)).join(' '):''}));
}
export function ghostUnits(target,phon,language,pinyinEntry=false){
 const parts=language==='zh'&&!pinyinEntry?Array.from(target):target.match(/\r\n|\n|\r|[^\S\r\n]+|\S+/gu)||[];
 return hintPairs(parts,phon,language,pinyinEntry);
}
export function missingReadings(pairs,language,pinyinEntry=false){return !pinyinEntry&&pairs.some(p=>language==='zh'?han.test(p.text)&&!p.reading:/[A-Za-z0-9]/.test(p.text)&&(!p.reading||p.reading.includes('—')));}
export function canonicalCase(value,target){const refs=Array.from(target);return Array.from(value).map((ch,i)=>{const ref=refs[i];return ref&&ch.toLowerCase()===ref.toLowerCase()&&ref.length===ch.length?ref:ch;}).join('');}

// The textarea is the sole input and occupies the entire editor. The inert
// visual layer renders typed and untyped glyphs in the very same slots. This
// avoids font/line wrapping drift between independent text layers, even when
// Pinyin/IPA needs a wider column. Native textarea retains keyboard/IME support.
export function mountGhostEditor(input,units,{showReading=true,opacity=25,caseInsensitive=false,onInput=()=>{}}={}){
 const host=input.closest('.ghost-editor'),visual=host.querySelector('.ghost-visual');
 const target=units.map(u=>u.text).join('');let composing=false,slots=[],caret,selectionStart=0,selectionEnd=0;
 const targetChars=Array.from(target);let chars=[];
 host.style.setProperty('--ghost-opacity',String(opacity/100));
 host.classList.toggle('ghost-no-reading',!showReading);
 const make=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls;if(text!==undefined)el.textContent=text;return el;};
 function selection(){
  if(!input.isConnected)return;
  selectionStart=Array.from(input.value.slice(0,input.selectionStart??0)).length;selectionEnd=Array.from(input.value.slice(0,input.selectionEnd??0)).length;
  slots.forEach((el,i)=>el?.classList.toggle('ghost-selected',document.activeElement===input&&i>=selectionStart&&i<selectionEnd));
  if(!caret)return;caret.hidden=document.activeElement!==input||input.disabled||selectionStart!==selectionEnd;
  if(caret.hidden)return;
  const at=slots[selectionStart],prev=slots[selectionStart-1],el=at||prev;
  const root=visual.getBoundingClientRect();
  const b=el?.getBoundingClientRect();
  caret.style.left=(b?(at?b.left:b.right)-root.left:0)+'px';caret.style.top=(b?b.top-root.top:0)+'px';caret.style.height=(b?.height||28)+'px';
 }
 function render(){
  chars=Array.from(input.value);visual.replaceChildren();slots=[];let offset=0;
  const add=(unit,extra=false)=>{
   if(/^\r?\n$|^\r$/.test(unit.text)&&!extra){const marker=make('span','ghost-linebreak');slots[offset]=marker;offset+=Array.from(unit.text).length;visual.append(marker);return;}
   const space=!extra&&/^\s+$/.test(unit.text),wrap=make('span','ghost-unit'+(space?' ghost-space':''));
   const reading=make('span','ghost-reading',showReading?unit.reading||'':'');
   const line=make('span','ghost-glyphs');wrap.append(reading,line);
   for(const ref of Array.from(unit.text)){
    const i=offset++,actual=chars[i],cell=make('span','ghost-cell');
    const sample=make('span','ghost-measure',ref===' '?'\u00a0':ref);cell.append(sample);
    const glyph=make('span','ghost-glyph'+(actual===undefined?' ghost-untyped':extra||actual!==ref?(composing?' ghost-provisional':' ghost-wrong'):' ghost-correct'),actual===undefined?ref:actual);cell.append(glyph);line.append(cell);slots[i]=cell;
   }
   visual.append(wrap);
  };
  units.forEach(u=>add(u));if(chars.length>targetChars.length)add({text:chars.slice(targetChars.length).join(''),reading:''},true);
  caret=make('span','ghost-caret');visual.append(caret);selection();
 }
 function change(){if(!composing&&caseInsensitive){const a=input.selectionStart,b=input.selectionEnd,dir=input.selectionDirection,next=canonicalCase(input.value,target);if(next!==input.value){input.value=next;input.setSelectionRange(a,b,dir);}}render();onInput();}
 // Keep the real textarea value untouched until the IME commits its text.
 input.addEventListener('compositionstart',()=>{composing=true;host.classList.add('ghost-composing')});
 input.addEventListener('compositionend',()=>{composing=false;host.classList.remove('ghost-composing');change()});
 input.addEventListener('input',change);
 for(const ev of ['focus','blur','select','keyup','click'])input.addEventListener(ev,()=>requestAnimationFrame(selection));
 // Map a click to a glyph position in the visible layout (not the invisible
 // textarea's independent wrapping). Keep native drag/long-press selection.
 let down;
 input.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()}});
 input.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>8||performance.now()-down.t>350||composing){down=null;return;}down=null;
  let nearest=chars.length,best=Infinity;slots.forEach((el,i)=>{if(!el)return;const b=el.getBoundingClientRect(),dx=e.clientX-(b.left+b.right)/2,dy=e.clientY-(b.top+b.bottom)/2,d=dx*dx+dy*dy*4;if(d<best){best=d;nearest=i+(dx>0?1:0)}});
  const pos=chars.slice(0,Math.min(nearest,chars.length)).join('').length;requestAnimationFrame(()=>{if(!input.isConnected||composing)return;input.setSelectionRange(pos,pos);selection()});
 });
 // Caller disconnects on render; also guard against detached editors.
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(!input.isConnected)observer.disconnect();else selection()}):null;observer?.observe(visual);
 change();
 return {setOpacity(v){host.style.setProperty('--ghost-opacity',String(v/100));},render,disconnect(){observer?.disconnect()}};
}
