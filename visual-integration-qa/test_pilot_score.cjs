'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {paired} = require('../docs/pilot-score.js');

const header = fs.readFileSync(path.join(__dirname,'../docs/pilot-support-scorecard.csv'),'utf8').trim();
const card = (...rows)=>[header,...rows].join('\n');
const reply = (caseId,responseId,review=7,lookup=10)=>
  [caseId,responseId,'edition-1','answer','answer','guide #3','yes','yes','na',0,'yes',lookup,review,''].join(',');
const first = reply('C1','R1');
const second = reply('C2','R2');

test('selecting the same scorecard twice cannot count one reply in both groups',()=>{
  const file = card(first);
  assert.throws(()=>paired(file,file),/duplicate response ID/i);
});

test('a shared response ID is rejected even on a different case or an unscored row',()=>{
  const manual = card(first,second);
  assert.throws(()=>paired(manual,card(reply('C2','R1'),reply('C1','R3'))),/duplicate response ID/i);
  assert.throws(()=>paired(card(first),card(reply('C1','" R1 "',''))),/duplicate response ID/i);
});

test('repeated IDs within either file fail, but a case ID belongs in both',()=>{
  const valid = card(first,second);
  const repeated = card(reply('C1','R3'),reply('C2','R3'));
  assert.throws(()=>paired(valid,repeated),/duplicate response ID/i);
  assert.throws(()=>paired(repeated,valid),/duplicate response ID/i);
  assert.throws(()=>paired(valid,card(reply('C1','R3'),reply('C1','R4'))),/duplicate case ID/i);
  assert.throws(()=>paired(valid,card(reply('C1','R3'))),/same case IDs/i);
});

test('different replies with identical scores count in both groups, in any row order',()=>{
  const manual = card(first,second);
  const assisted = card(reply('C2','R4'),reply('C1','R3'));
  const scores = {assigned:2,complete:2,pending:0,m:2,t:2,times:[[7,7],[7,7]]};
  assert.deepEqual(paired(assisted,manual),scores);
  assert.deepEqual(paired(manual,assisted),scores);
});

test('incomplete pairs stay out of both denominators and review times',()=>{
  const assisted = card(reply('C2','R4',''),reply('C1','R3',11));
  assert.deepEqual(paired(card(first,second),assisted),
    {assigned:2,complete:1,pending:1,m:1,t:1,times:[[7],[11]]});
  assert.deepEqual(paired(header,header),{empty:true});
});

test('a measured zero counts, but clearing either review or lookup excludes both replies',()=>{
  const manual = card(reply('C1','R7',8));
  assert.deepEqual(paired(manual,card(reply('C1','R9',0,10))),
    {assigned:1,complete:1,pending:0,m:1,t:1,times:[[8],[0]]});
  for(const [review,lookup] of [['',10],[0,'']]){
    const assisted = card(reply('C1','R9',review,lookup));
    assert.deepEqual(paired(manual,assisted),
      {assigned:1,complete:0,pending:1,m:0,t:0,times:[[],[]]});
  }
});

function mountPreview(untouched=[]){
  const nodes = {};
  const html = fs.readFileSync(path.join(__dirname,'../docs/evidence-notes.html'),'utf8');
  for(const [,tag,id] of html.matchAll(/<([a-z0-9]+)\b[^>]*\bid="([^"]+)"/g)){
    nodes[id] = {tag,addEventListener(event,handler){this[event]=handler;},
      setAttribute(name,value){this[name]=String(value);}};
  }
  for(const id of untouched){
    for(const key of ['files','value','textContent']){
      const reject = ()=>assert.fail('Example accessed '+id+'.'+key);
      Object.defineProperty(nodes[id],key,{get:reject,set:reject});
    }
  }
  const code = fs.readFileSync(path.join(__dirname,'../docs/pilot-score.js'),'utf8');
  vm.runInNewContext(code,{document:{getElementById:id=>nodes[id]}});
  return nodes;
}

test('the synthetic case changes one field at a time without touching either scorecard',()=>{
  const nodes = mountPreview(['pilot-manual-file','pilot-assisted-file','pilot-docs-file','pilot-support-result','pilot-docs-result']);
  assert.equal(nodes['local-pilot-preview'].hidden,false);
  const modes = ['original','repeat','missing','zero'];
  const button = mode=>nodes['pilot-example-'+mode];
  const outcome = ()=>nodes['pilot-example-result'].textContent;
  const assisted = ()=>nodes['pilot-example-assisted'].textContent;
  function checkMode(active){
    for(const mode of modes){
      assert.equal(button(mode).tag,'button');
      assert.equal(button(mode)['aria-pressed'],String(mode===active));
    }
    assert.equal(nodes['pilot-example-manual'].textContent,'R7 · 8 s');
  }
  checkMode('original');
  const baseline = outcome();
  assert.equal(assisted(),'R9 · 8 s');
  assert.match(baseline,/1 pair scored.*1\/1.*1\/1/);
  button('repeat').click();
  checkMode('repeat');
  assert.equal(assisted(),'R7 · 8 s');
  assert.match(outcome(),/Duplicate response ID R7/);
  assert.doesNotMatch(outcome(),/1\/1/);
  button('missing').click();
  checkMode('missing');
  assert.equal(assisted(),'R9 · missing');
  assert.match(outcome(),/1 pair pending.*zero/);
  assert.doesNotMatch(outcome(),/Duplicate|1\/1|0 s/);
  button('zero').click();
  checkMode('zero');
  assert.equal(assisted(),'R9 · 0 s');
  assert.match(outcome(),/1 pair scored.*1\/1.*1\/1.*0 s/);
  assert.doesNotMatch(outcome(),/pending|missing|Duplicate/);
  button('original').click();
  checkMode('original');
  assert.equal(assisted(),'R9 · 8 s');
  assert.equal(outcome(),baseline);
});

test('a new comparison replaces prior scores on duplicates and pending pairs',async()=>{
  const nodes = mountPreview();
  const compare = async assisted=>{
    nodes['pilot-manual-file'].files=[{text:()=>card(first)}];
    nodes['pilot-assisted-file'].files=[{text:()=>assisted}];
    await nodes['pilot-read-support'].click();
    return nodes['pilot-support-result'].textContent;
  };
  const scores = await compare(card(reply('C1','R3')));
  assert.match(scores,/Manual replies passing review: 1 \/ 1/);
  assert.match(scores,/Tool-assisted replies passing review: 1 \/ 1/);
  assert.match(await compare(card(first)),/^Cannot summarize: Duplicate response ID R1\./);
  assert.equal(await compare(card(reply('C1','R3',''))),'No fully scored pairs yet. 1 incomplete out of 1 assigned.');
});

test('the file comparison shows 0 s and drops all previous results when either time goes missing',async()=>{
  const nodes = mountPreview();
  const compare = async (review,lookup)=>{
    nodes['pilot-manual-file'].files=[{text:()=>card(reply('C1','R7',8,10))}];
    nodes['pilot-assisted-file'].files=[{text:()=>card(reply('C1','R9',review,lookup))}];
    await nodes['pilot-read-support'].click();
    return nodes['pilot-support-result'].textContent;
  };
  for(const [review,lookup] of [['',10],[0,'']]){
    const scored = await compare(0,10);
    assert.match(scored,/Tool-assisted replies passing review: 1 \/ 1/);
    assert.match(scored,/manual 8 s, tool-assisted 0 s\./);
    assert.equal(await compare(review,lookup),'No fully scored pairs yet. 1 incomplete out of 1 assigned.');
  }
});
