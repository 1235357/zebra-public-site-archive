const query=document.querySelector('#case-search');
const select=document.querySelector('#case-disposition');
const pattern=document.querySelector('#case-pattern');
const count=document.querySelector('#case-count');
const cases=[...document.querySelectorAll('.case-register > li')];
function update(){
  const term=query.value.trim().toLocaleLowerCase();
  let n=0;
  for(const item of cases){
    item.hidden=Boolean(select.value && select.value!==item.dataset.disposition) || Boolean(pattern.value && pattern.value!==item.dataset.pattern) || !item.textContent.toLocaleLowerCase().includes(term);
    if(!item.hidden)n++;
  }
  count.textContent=n+' of '+cases.length+' cases shown'+(pattern.value?' · '+pattern.selectedOptions[0].textContent:'')+(select.value?' · '+select.selectedOptions[0].textContent:'');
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
