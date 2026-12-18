// Snapshot CAS synchronization. Acknowledged baseline is never advanced on failure.
export function canonical(value){return JSON.stringify(value,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v)}
export function makeSync({cloud,key,getState,apply,active,status,canApply=()=>true}){
 const metaKey=key+':sync';let meta={rev:null,base:null},timer,tail=Promise.resolve(),stopped=false;
 try{const m=JSON.parse(localStorage.getItem(metaKey));if(m&&m.rev!=null){meta={rev:m.rev,base:m.base==null?null:canonical(JSON.parse(m.base))}}}catch{}
 const snapshot=()=>canonical(getState());const valid=()=>!stopped&&active();
 const remember=(rev,base)=>{localStorage.setItem(metaKey,JSON.stringify({rev,base}));meta={rev,base}};
 const report=s=>{if(valid())status(s)};
 const sameRev=(a,b)=>String(a)===String(b);
 async function perform(choice,expected,requested){if(!valid())return;try{
 report('Đang đồng bộ…');const remote=await cloud.read();if(!valid())return;
 const local=snapshot(),other=remote.state==null?null:canonical(remote.state);
 if(choice&&local!==requested)throw Error('Local đã thay đổi sau khi xác nhận. Hãy thử lại.');
 if(choice==='local'&&!sameRev(expected,remote.revision))throw Error('Cloud đã thay đổi sau khi sao lưu. Hãy thử lại.');
 const pull=()=>{if(!remote.state)throw Error('Cloud chưa có dữ liệu');if(choice!=='remote'&&!canApply()){report('Có bản Cloud mới — đang chờ lưu nội dung nhập');return;}apply(remote.state);remember(remote.revision,snapshot());report('Đã tải dữ liệu Cloud')};
 if(choice==='remote'){pull();return;}
 if(choice!=='local'){
 if(other===local){remember(remote.revision,local);report('Đã đồng bộ');return;}
 if(meta.rev===null){if(other!==null){report('Có dữ liệu Cloud và Local — chọn bản cần giữ');return;}}
 else if(!sameRev(meta.rev,remote.revision)){
 if(local===meta.base&&remote.state){pull();return;}
 report('Có xung đột — chọn bản cần giữ');return;}
 else if(local===meta.base){report('Đã đồng bộ');return;}
 }
 const result=await cloud.write(JSON.parse(local),remote.revision);if(!valid())return;
 if(result.revision==null){const check=await cloud.read();if(!valid())return;if(canonical(check.state)!==local)throw Error('Không xác minh được bản ghi Cloud');remember(check.revision,local)}else remember(result.revision,local);
 report(snapshot()===local?'Đã đồng bộ':'Chưa đồng bộ');
 if(snapshot()!==local)schedule();
 }catch(e){report('Đồng bộ lỗi: '+(e.message||String(e)))}}
 function run(choice,expected){const requested=choice?snapshot():null;const job=tail.then(()=>perform(choice,expected,requested));tail=job.catch(()=>{});return job;}
 function schedule(){if(!valid())return;clearTimeout(timer);report('Chưa đồng bộ');timer=setTimeout(()=>run(),900)}
 return {run,schedule,info:()=>({revision:meta.rev}),stop(){stopped=true;clearTimeout(timer)},dirty:()=>snapshot()!==meta.base};
}
