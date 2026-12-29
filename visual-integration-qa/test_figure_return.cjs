'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = path.join(__dirname,'../docs');
const code = fs.readFileSync(path.join(dir,'figure-return.js'), 'utf8');

function scenario(type='back_forward') {
  const events = {};
  const history = {state:{other:'preserved'}, replaceState(value) { this.state = value; }};
  const body = {};
  const origin = 'https://example.test';
  const addEventListener = (event,listener) => { events[event] = listener; };
  const document = {body,activeElement:body,addEventListener,querySelectorAll:()=>links};
  const links = [0,1,2,3].map(()=>({
    origin, target:'', getClientRects:()=>[{}],
    getBoundingClientRect:()=>({top:70,bottom:114}),
    focus(options) { assert.ok(options.preventScroll); document.activeElement = this; }
  }));
  vm.runInNewContext(code, {
    history, document, location:{origin}, innerHeight:640, requestAnimationFrame:fn=>fn(),
    window:{addEventListener,performance:{getEntriesByType:()=>[{type}]}}
  });
  const click = (index,rest={})=>events.click({button:0, target:{closest:()=>links[index]}, ...rest});
  const show = (persisted=false)=>events.pageshow({persisted});
  return {history,click,show,document,links};
}
test('the same tab remembers just its originating figure and preserves the rest of history',()=>{
  const {history,click,show,document,links}=scenario();
  click(2);
  assert.equal(history.state.zebraFigureLink,2);
  show();
  assert.equal(document.activeElement,links[2]);
  assert.equal(history.state.other,'preserved');
  assert.ok(!('zebraFigureLink' in history.state));
  document.activeElement=document.body;
  show();
  assert.equal(document.activeElement,document.body);
});
test('new tabs, cancelled clicks, reloads and an existing focus are left alone',()=>{
  const {history,click,show,document,links}=scenario('reload');
  for(const opt of [{ctrlKey:true},{metaKey:true},{button:1},{defaultPrevented:true},{shiftKey:true},{altKey:true}]) {
    click(1,opt);
    assert.ok(!('zebraFigureLink' in history.state));
  }
  links[0].target='_blank';
  click(0);
  assert.ok(!('zebraFigureLink' in history.state));
  click(2);
  show();
  assert.equal(document.activeElement,document.body);
  click(2);
  document.activeElement=links[3];
  show(true);
  assert.equal(document.activeElement,links[3]);
});
test('each page offering original SVGs shares the same keyboard return behavior',()=>{
  const html = fs.readdirSync(dir).filter(f=>f.endsWith('.html'));
  const figures = new Map();
  for (const name of html) {
    const source=fs.readFileSync(path.join(dir,name),'utf8');
    const links = [...source.matchAll(/<a\b[^>]*\bhref=["']([^"']+\.svg)["']/gi)];
    if (!links.length) continue;
    for (const [, href] of links) {
      assert.ok(fs.statSync(path.join(dir, href)).isFile(), name + ' → ' + href);
    }
    assert.equal(source.split('src="figure-return.js"').length,2,name);
    figures.set(name, links.length);
  }
  // The handoff and install pages now link to the evidence pages.
  // Every drawing, including any on a new page, must support Back.
  for (const [page, minimum] of [
    ['cases.html', 2], ['evidence-notes.html', 23],
    ['original-docs-pilot.html', 24], ['report-print.html', 4],
  ]) assert.ok(figures.get(page) >= minimum, page);
});
