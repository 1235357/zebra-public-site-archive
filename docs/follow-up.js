function openLinkedCase() {
  const id = location.hash.slice(1);
  if (!/^(?:NEW|BODY)-[a-f0-9]{10}$/.test(id)) return;
  const caseCard = document.getElementById(id);
  if (!caseCard?.matches('.case-record')) return;
  caseCard.querySelector('details').open = true;
  caseCard.scrollIntoView();
}
window.addEventListener('hashchange', openLinkedCase);
openLinkedCase();
