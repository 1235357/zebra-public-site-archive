'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {paired} = require('../docs/pilot-score.js');

const header = fs.readFileSync(path.join(__dirname,'../docs/pilot-support-scorecard.csv'),'utf8').trim();
const card = (...rows)=>[header,...rows].join('\n');
const reply = (caseId,responseId,seconds=7)=>
  [caseId,responseId,'edition-1','answer','answer','guide #3','yes','yes','na',0,'yes',10,seconds,''].join(',');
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

test('a new comparison replaces prior scores on duplicates and pending pairs',async()=>{
  const nodes = {};
  const getElementById = id=>nodes[id]??={addEventListener(event,handler){this[event]=handler;}};
  const code = fs.readFileSync(path.join(__dirname,'../docs/pilot-score.js'),'utf8');
  vm.runInNewContext(code,{document:{getElementById}});
  const compare = async assisted=>{
    getElementById('pilot-manual-file').files=[{text:()=>card(first)}];
    getElementById('pilot-assisted-file').files=[{text:()=>assisted}];
    await nodes['pilot-read-support'].click();
    return nodes['pilot-support-result'].textContent;
  };
  const scores = await compare(card(reply('C1','R3')));
  assert.match(scores,/Manual replies passing review: 1 \/ 1/);
  assert.match(scores,/Tool-assisted replies passing review: 1 \/ 1/);
  assert.match(await compare(card(first)),/^Cannot summarize: Duplicate response ID R1\./);
  assert.equal(await compare(card(reply('C1','R3',''))),'No fully scored pairs yet. 1 incomplete out of 1 assigned.');
});
