export const cumulativeDefaults=()=>({method:'mixed',size:3,reps:1,finish:true,mode:'recall',entry:'hanzi',strict:false,phon:true,ghostOpacity:25});
export function makePlan(ids,settings){
 const c={...cumulativeDefaults(),...settings},n=ids.length,k=Math.max(2,Math.min(10,Math.floor(Number(c.size)||3))),plan=[];
 if(c.method==='mixed'){for(const id of ids)plan.push([id]);for(let i=1;i<n;i++)plan.push(ids.slice(Math.max(0,i-k+1),i+1));}
 else for(let i=0;i<n;i++){let start=c.method==='full'?0:c.method==='group'?Math.floor(i/k)*k:c.method==='rolling'?Math.max(0,i-k+1):i;plan.push(ids.slice(start,i+1));}
 if(c.finish&&n&&plan.at(-1)?.length!==n)plan.push([...ids]);return plan;
}
export function createCumulative(ids,settings){return {signature:JSON.stringify(ids),settings:{...cumulativeDefaults(),...settings},index:0,count:0,right:0,wrong:0,errors:{},finished:!ids.length};}
export function gradeCumulative(s,items,answers,normalize,lang){
 if(s.finished||!items.length||answers.length!==items.length)return null;
 const c=s.settings,normal=v=>{const n=normalize(v,lang,c.strict,c.entry);return lang==='en'&&c.mode==='ghost'?n.toLowerCase():n;},results=items.map((x,i)=>{const expected=lang==='zh'&&c.entry==='pinyin'?x.phon:x.text;return !!expected.trim()&&!!answers[i].trim()&&normal(expected)===normal(answers[i]);});
 if(results.every(Boolean)){s.right++;s.count++;}else{s.wrong++;items.forEach((x,i)=>{if(!results[i])s.errors[x.id]=(s.errors[x.id]||0)+1;});}return results;
}
export function nextCumulative(s,plan){if(s.finished||s.count<s.settings.reps)return false;s.index++;s.count=0;s.finished=s.index>=plan.length;return true;}
