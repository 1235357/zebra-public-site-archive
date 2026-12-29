(function(){
'use strict';
function parse(s){
 const out=[];let row=[], field='', inQuote=false, after=false;
 s=String(s).replace(/^\uFEFF/,'').replace(/\r\n/g,'\n').replace(/\r/g,'\n');
 const fieldEnd=()=>{row.push(field.trim());field='';after=false};
 const rowEnd=()=>{fieldEnd();if(row.some(Boolean))out.push(row);row=[]};
 for(let i=0;i<s.length;i++){const c=s[i];if(inQuote){if(c==='"'&&s[i+1]==='"'){field+='"';i++;}else if(c==='"'){inQuote=false;after=true;}else field+=c;continue;}
  if(c===','){fieldEnd();continue;}if(c==='\n'){rowEnd();continue;}
  if(after)throw Error('Unexpected content after a quoted field.');
  if(c==='"'){if(field)throw Error('Unexpected quote inside an unquoted field.');inQuote=true;}else field+=c;
 }
 if(inQuote)throw Error('A quoted field is not closed.');
 if(row.length||field||after)rowEnd();
 if(!out.length)throw Error('The file is empty.');
 const keys=out.shift();if(keys.length!==new Set(keys).size)throw Error('Duplicate column headers.');
 return out.map((cells,i)=>{if(cells.length!==keys.length)throw Error('Wrong number of columns on data row '+(i+1)+'.');return Object.fromEntries(keys.map((key,j)=>[key,cells[j]]));});
}
const yesNo=new Set(['yes','no']), status=new Set(['answer','clarify','hold']);
const med=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),i=Math.floor(b.length/2);return b.length%2?b[i]:(b[i-1]+b[i])/2;};
function need(r,keys){for(const k of keys)if(!Object.hasOwn(r,k))throw Error('Missing column: '+k+'.');}
function secs(s){return s!==''&&/^\d+(\.\d+)?$/.test(s)&&Number.isFinite(+s)?+s:null;}
function actual(v){return String(v).toLowerCase();}
function unique(set,key){if(set.has(key))throw Error('Duplicate attempt or case ID: '+key+'.');set.add(key)}
function readDocs(s){
 const rows=parse(s);
 if(!rows.length)return {empty:true};
 const groups={original:{assigned:0,pass:0,incomplete:0,times:[]},revised:{assigned:0,pass:0,incomplete:0,times:[]}};
 const seen=new Set(), people=new Map(), tasks=new Map();
 for(const r of rows){
  need(r,['participant_id','task_id','assigned_guide_original_or_revised','correct_action_yes_no','applicability_correct_yes_no','verification_step_found_yes_no','needed_help_yes_no','completion_yes_no','elapsed_seconds','time_limit_seconds','guide_edition']);
  const arm=actual(r.assigned_guide_original_or_revised);
  if(!Object.hasOwn(groups,arm)||!r.task_id||!r.participant_id)throw Error('Each row needs a participant ID, task ID, and original or revised.');
  unique(seen,r.participant_id+'/'+r.task_id);
  const prev=people.get(r.participant_id);
  if(prev&&prev!==arm)throw Error('A participant appears in both arms. Use a different participant for each arm.');
  people.set(r.participant_id,arm);
  const g=groups[arm];g.assigned++;
  const f=['correct_action_yes_no','applicability_correct_yes_no','verification_step_found_yes_no','needed_help_yes_no','completion_yes_no'].map(k=>actual(r[k]));
  const t=secs(r.elapsed_seconds), limit=secs(r.time_limit_seconds);
  if(f.some(x=>!yesNo.has(x))||t===null||limit===null||limit===0||!r.guide_edition){g.incomplete++;continue;}
  if(!tasks.has(r.task_id))tasks.set(r.task_id,new Set());
  tasks.get(r.task_id).add(r.guide_edition+'|'+limit);
  if(f[0]==='yes'&&f[1]==='yes'&&f[2]==='yes'&&f[3]==='no'&&f[4]==='yes'&&t<=limit){g.pass++;g.times.push(t);}
 }
 return {groups, inconsistent:[...tasks.values()].some(x=>x.size>1)};
}
const supportColumns=['case_id','response_id','guide_edition','response_type_answer_clarify_hold','expected_response_type_answer_clarify_hold','citation_url_and_section','applicable_source_yes_no','material_claims_supported_yes_no_na','necessary_fact_requested_yes_no_na','unsupported_claim_count','sendable_yes_no','lookup_seconds','review_seconds'];
function readSupport(s,responseIds){
 const rows=parse(s);const m=new Map();
 for(const r of rows){
  need(r,supportColumns);
  if(!r.case_id||!r.response_id)throw Error('Each support row needs a case ID and a response ID.');
  if(responseIds.has(r.response_id))throw Error('Duplicate response ID '+r.response_id+'. Check for a repeated reply or file.');
  responseIds.add(r.response_id);
  if(m.has(r.case_id))throw Error('Duplicate case ID: '+r.case_id+'.');
  const expected=actual(r.expected_response_type_answer_clarify_hold), type=actual(r.response_type_answer_clarify_hold), source=actual(r.applicable_source_yes_no), claims=actual(r.material_claims_supported_yes_no_na), ask=actual(r.necessary_fact_requested_yes_no_na), ready=actual(r.sendable_yes_no);
  const unsupported=r.unsupported_claim_count!==''&&/^\d+$/.test(r.unsupported_claim_count)?Number(r.unsupported_claim_count):null;
  const review=secs(r.review_seconds), lookup=secs(r.lookup_seconds);
  const pending=!status.has(expected)||!status.has(type)||!yesNo.has(ready)||unsupported===null||review===null||lookup===null||
  !['yes','no','na'].includes(claims)||!['yes','no','na'].includes(ask)||
  (type==='answer'&&(!yesNo.has(source)||!yesNo.has(claims)))||(type==='clarify'&&!yesNo.has(ask));
  const pass=!pending&&ready==='yes'&&expected===type&&unsupported===0&&claims!=='no'&&
   (type==='answer'?source==='yes'&&claims==='yes'&&Boolean(r.guide_edition&&r.citation_url_and_section):
    (type==='clarify'?ask==='yes':true));
  m.set(r.case_id,{expected,type,review,pending,pass,unsupported});
 }
 return m;
}
function paired(a,b){
 const responseIds=new Set();
 const left=readSupport(a,responseIds),right=readSupport(b,responseIds);
 if(!left.size&&!right.size)return {empty:true};
 if(left.size!==right.size||[...left.keys()].some(k=>!right.has(k)))throw Error('Manual and tool-assisted files must list the same case IDs, including cases without a completed response.');
 let m=0,t=0,pending=0;const times=[[],[]];
 for(const [k,l] of left){const r=right.get(k);
  if(l.expected&&r.expected&&l.expected!==r.expected)throw Error('The expected response differs between arms for '+k+'.');
  if(l.pending||r.pending){pending++;continue;}
  if(l.pass)m++;if(r.pass)t++;times[0].push(l.review);times[1].push(r.review);
 }
 return {assigned:left.size,complete:left.size-pending,pending,m,t,times};
}
const api={parse,readDocs,paired,med};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof document==='undefined')return;
const panel=document.getElementById('local-pilot-preview');
panel.hidden=false;
async function file(id){
 const f=document.getElementById(id).files[0];if(!f)throw Error('Choose the required scorecard file first.');if(f.size>1024*1024)throw Error('Use a CSV no larger than 1 MB.');return f.text();
}
const metric=(label,n,d)=>label+': '+n+' / '+d;
async function show(output,fn){const status=document.getElementById(output);status.textContent='Reading the file in this tab…';try{status.textContent=await fn();}catch(e){status.textContent='Cannot summarize: '+e.message;}}
document.getElementById('pilot-read-docs').addEventListener('click',()=>show('pilot-docs-result',async()=>{
 const s=readDocs(await file('pilot-docs-file'));if(s.empty)return 'Blank scorecard. No attempts were measured.';
 return Object.entries(s.groups).map(([n,g])=>metric(n+' correct unassisted attempts',g.pass,g.assigned)+'; '+g.incomplete+' unscored. Successful attempts only, median: '+(med(g.times)??'not measured')+' seconds.').join('\n')+
 (s.inconsistent?'\nCheck study setup: the same task has different editions or time limits.':'')+'\nThis is task success, not a count of forum posts prevented.';
}));
document.getElementById('pilot-read-support').addEventListener('click',()=>show('pilot-support-result',async()=>{
 const s=paired(await file('pilot-manual-file'),await file('pilot-assisted-file'));if(s.empty)return 'Blank scorecards. No replies were measured.';
 const incomplete=s.pending+' incomplete out of '+s.assigned+' assigned.';
 if(!s.complete)return 'No fully scored pairs yet. '+incomplete;
 return metric('Manual replies passing review',s.m,s.complete)+' scored pairs\n'+metric('Tool-assisted replies passing review',s.t,s.complete)+' scored pairs\n'+incomplete+'\nMedian review time in scored pairs: manual '+med(s.times[0])+' s, tool-assisted '+med(s.times[1])+' s. A justified hold can pass even when the issue remains unresolved.';
}));

// Synthetic rows stay in memory and use the same scorer as the two CSV files.
function setupExample(){
 const element=name=>document.getElementById('pilot-example-'+name);
 const modes=['original','repeat','missing','zero'];
 const result=element('result');
 function exampleRow(side,id,seconds){
  element(side).textContent=id+' · '+(seconds===''?'missing':seconds+' s');
  return supportColumns.join(',')+'\n'+['C1',id,'edition-1','answer','answer','guide #3','yes','yes','na',0,'yes',10,seconds].join(',');
 }
 function compare(mode){
  for(const name of modes)element(name).setAttribute('aria-pressed',String(name===mode));
  const manual=exampleRow('manual','R7','8');
  const assisted=exampleRow('assisted',mode==='repeat'?'R7':'R9',mode==='missing'?'':mode==='zero'?'0':'8');
  try{
   const s=paired(manual,assisted);
   result.textContent=s.pending
    ? s.pending+' pair pending. R9 needs a review time, even if it was zero.'
    : s.complete+' pair scored. Manual '+s.m+'/'+s.complete+' · Tool-assisted '+s.t+'/'+s.complete+'.'+(mode==='zero'?' R9 took '+med(s.times[1])+' s. A recorded zero counts.':'');
  }catch(error){
   result.textContent='Scoring stopped. '+error.message;
  }
 }
 for(const mode of modes)element(mode).addEventListener('click',()=>compare(mode));
 compare('original');
}
if(document.getElementById('pilot-example-result'))setupExample();
})();
