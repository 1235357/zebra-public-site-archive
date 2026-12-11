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
  count.textContent=n+' of '+cases.length+' cases shown';
}
function reveal(){
  const id=location.hash.slice(1);
  if(!/^ZF-[a-f0-9]{16}$/.test(id))return;
  const item=document.getElementById(id);
  if(item){select.value='';pattern.value='';query.value='';update();item.querySelector('details').open=true;item.scrollIntoView();}
}
document.querySelector('.case-filter').hidden=false;
count.hidden=false;
query.addEventListener('input',update);
select.addEventListener('change',update);
pattern.addEventListener('change',update);
window.addEventListener('hashchange',reveal);
const chosen=new URLSearchParams(location.search).get('pattern');
if([...pattern.options].some(x=>x.value===chosen))pattern.value=chosen;
update();reveal();
