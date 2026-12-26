function openLinkedCase() {
  const id = location.hash.slice(1);
  if (!/^(?:NEW|BODY|targeted-BODY)-[a-f0-9]{10}$/.test(id)) return;
  const caseCard = document.getElementById(id);
  if (!caseCard) return;
  const details = caseCard.matches('details') ? caseCard : caseCard.querySelector('details');
  if (!details) return;
  details.open = true;
  details.querySelector('summary').focus({preventScroll: true});
  caseCard.scrollIntoView();
}
window.addEventListener('hashchange', openLinkedCase);
openLinkedCase();

const finder = document.querySelector('#support-finder');
if (finder) {
  const form = finder.querySelector('form');
  const search = form.elements.namedItem('term');
  const sample = form.elements.namedItem('sample');
  const decision = form.elements.namedItem('decision');
  const count = finder.querySelector('[role="status"]');
  const list = finder.querySelector('ol');
  const more = finder.querySelector('#support-more');
  let shown = 8;
  const broadRecords = Array.from(document.querySelectorAll('.case-register > li[data-review]'), row => ({
    id: row.id,
    sample: row.dataset.review,
    decision: row.dataset.outcome,
    title: row.querySelector('summary strong')?.textContent.trim() ?? row.querySelector('summary').textContent.trim(),
    indexed: row.textContent.toLocaleLowerCase(),
  }));
  const targetedRecords = Array.from(document.querySelectorAll('section[aria-labelledby="targeted-eb-ehs"] > details[id]'), row => {
    const summary = row.querySelector('summary').textContent.trim();
    const decision = summary.endsWith(': Partly answer now') ? 'scoped'
      : summary.endsWith(': Ask for a missing detail') ? 'clarify'
      : summary.endsWith(': Outside scope') ? 'screened' : 'hold';
    return {
      id: row.id,
      sample: 'targeted',
      decision,
      title: summary.replace(/: (Partly answer now|Ask for a missing detail|Hold for evidence|Outside scope)$/, ''),
      indexed: row.textContent.toLocaleLowerCase(),
    };
  });
  const records = [...broadRecords, ...targetedRecords];
  const outcome = {
    scoped: 'Answer a specific part',
    clarify: 'Ask for a missing fact',
    hold: 'Hold the reply',
    screened: 'Screened out or scope uncertain',
  };
  function show() {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const matches = records.filter(r => (sample.value === 'all' || r.sample === sample.value) &&
      (decision.value ? r.decision === decision.value : r.decision !== 'screened') && terms.every(word => r.indexed.includes(word)));
    const cards = matches.slice(0, shown).map(r => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const tag = document.createElement('small');
      a.href = '#' + r.id;
      a.textContent = r.title;
      tag.dataset.outcome = r.decision;
      tag.textContent = outcome[r.decision] + ' · ' + (r.sample === 'targeted' ? 'Targeted follow-up' : r.sample === 'opening' ? 'Opening post' : 'Title');
      li.append(a, tag);
      return li;
    });
    list.replaceChildren(...cards);
    list.hidden = !matches.length;
    count.textContent = matches.length === 0 ? 'No matching cases. Try fewer words, choose both samples, or change the decision filter.'
      : 'Showing ' + cards.length + ' of ' + matches.length + ' matching follow-up cases (title, opening-post and targeted EB/EHS samples).';
    more.hidden = matches.length <= shown;
  }
  const opts = new URLSearchParams(location.search);
  if ([...sample.options].some(o => o.value === opts.get('sample'))) sample.value = opts.get('sample');
  if ([...decision.options].some(o => o.value === opts.get('decision'))) decision.value = opts.get('decision');
  for (const el of [sample, decision]) el.addEventListener('change', () => {
    const url = new URL(location.href);
    for (const [key, field] of [['sample', sample], ['decision', decision]]) {
      if (field.value && field.value !== 'all') url.searchParams.set(key, field.value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, '', url);
    shown = 8;
    show();
  });
  search.addEventListener('input', () => { shown = 8; show(); });
  more.addEventListener('click', () => {
    const previous = list.children.length;
    shown += 8;
    show();
    list.children[previous]?.querySelector('a').focus();
  });
  form.addEventListener('submit', event => { event.preventDefault(); show(); });
  list.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link?.hash === location.hash) openLinkedCase();
  });
  show();
  finder.hidden = false;
}
