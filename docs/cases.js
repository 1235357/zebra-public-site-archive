const query=document.querySelector('#case-search');
const select=document.querySelector('#case-disposition');
const pattern=document.querySelector('#case-pattern');
const count=document.querySelector('#case-count');
const cases=[...document.querySelectorAll('.case-register > li')];
const stopWords=new Set(['a','an','the','i','my','we','do','does','did','how','what','why','can','could','is','are','from','in','on','of','to','for','with','when','after','and','or']);
const aliases={ehs:'enterprise home screen',delete:'remove',deleted:'remove',removing:'remove',removed:'remove',shortcut:'link',shortcuts:'link',links:'link',built:'default',builtin:'default'};
function words(value){
  return value.toLocaleLowerCase().replace(/built[- ]in/g,'builtin').match(/[a-z0-9]+/g)||[];
}
function terms(value){
  return words(value).filter(word=>!stopWords.has(word)).map(word=>aliases[word]||word);
}
function matches(item,searchTerms){
  if(!searchTerms.length)return true;
  const content=words(item.textContent).join(' ');
  return searchTerms.every(term=>content.includes(term));
}
function update(){
  const searchTerms=terms(query.value);
  let n=0;
  for(const item of cases){
    item.hidden=Boolean(select.value && select.value!==item.dataset.disposition) || Boolean(pattern.value && pattern.value!==item.dataset.pattern) || !matches(item,searchTerms);
    if(!item.hidden)n++;
  }
  count.textContent=n+' of '+cases.length+' cases shown'+(pattern.value?' · '+pattern.selectedOptions[0].textContent:'')+(select.value?' · '+select.selectedOptions[0].textContent:'')+(n===0?' · No match. Try a product name or a shorter phrase, or clear the filters.':'');
}
function reveal(){
  const id=location.hash.slice(1);
  if(!/^ZF-[a-f0-9]{16}$/.test(id))return;
  const item=document.getElementById(id);
  if(item){if(item.hidden){select.value='';pattern.value='';query.value='';update();}item.querySelector('details').open=true;item.scrollIntoView();}
}
document.querySelector('.case-filter').hidden=false;
count.hidden=false;
query.addEventListener('input',update);
function updateFilter(){
  const url=new URL(location.href);
  for(const [key,field] of [['pattern',pattern],['decision',select]]){
    if(field.value)url.searchParams.set(key,field.value);
    else url.searchParams.delete(key);
  }
  if(url.hash.startsWith('#ZF-'))url.hash='#case-list';
  history.replaceState(null,'',url);
  update();
}
select.addEventListener('change',updateFilter);
pattern.addEventListener('change',updateFilter);
window.addEventListener('hashchange',reveal);
const params=new URLSearchParams(location.search);
for(const [key,field] of [['pattern',pattern],['decision',select]]){
  const chosen=params.get(key);
  if([...field.options].some(x=>x.value===chosen))field.value=chosen;
}
update();reveal();
