function openAncestors(node) {
  let cur = node?.parentElement;
  while (cur) {
    if (cur.tagName === 'DETAILS' && !cur.open) cur.open = true;
    cur = cur.parentElement;
  }
}

function openLinkedCase(event) {
  const id = location.hash.slice(1);
  if (!id) return;
  if (id === 'support-finder') {
    const previous = event?.oldURL ? new URL(event.oldURL).hash : '';
    const result = Array.from(document.querySelectorAll('#support-finder ol a')).find(a => a.hash === previous);
    const target = result || document.getElementById('support-finder-title');
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'nearest'});
    return;
  }
  const targetEl = document.getElementById(id);
  if (!targetEl) return;
  openAncestors(targetEl);
  if (targetEl.tagName === 'DETAILS' && !targetEl.open) targetEl.open = true;
  if (!/^(?:NEW|BODY|targeted-BODY)-[a-f0-9]{10}$/.test(id)) {
    targetEl.scrollIntoView();
    return;
  }
  const details = targetEl.matches('details') ? targetEl : targetEl.querySelector('details');
  if (!details) return;
  details.open = true;
  details.querySelector('summary').focus({preventScroll: true});
  targetEl.scrollIntoView();
}
window.addEventListener('hashchange', openLinkedCase);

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
  // Index the original review text before adding navigation to each record.
  for (const record of records) {
    const row = document.getElementById(record.id);
    const details = row.matches('details') ? row : row.querySelector('details');
    const back = document.createElement('a');
    back.href = '#support-finder';
    back.className = 'case-return';
    back.textContent = 'Back to support results';
    details.append(back);
    details.querySelector('summary').addEventListener('click', () => {
      if (details.open && location.hash !== '#' + record.id) return;
      const url = new URL(location.href);
      url.hash = details.open ? 'support-finder' : record.id;
      history.replaceState(history.state, '', url);
    });
  }
  const outcome = {
    scoped: 'Answer a specific part',
    clarify: 'Ask for a missing fact',
    hold: 'Hold the reply',
    screened: 'Screened out or scope uncertain',
  };
  const samples = {
    title: 'Title review',
    opening: 'Opening-post review',
    targeted: 'Targeted EB/EHS follow-up',
    all: 'All samples, including overlaps',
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
      tag.id = 'outcome-' + r.id;
      a.setAttribute('aria-describedby', tag.id);
      tag.dataset.outcome = r.decision;
      tag.textContent = outcome[r.decision] + ' · ' + (r.sample === 'targeted' ? 'Targeted follow-up' : r.sample === 'opening' ? 'Opening post' : 'Title');
      li.append(a, tag);
      return li;
    });
    list.replaceChildren(...cards);
    list.hidden = !matches.length;
    count.textContent = matches.length === 0
      ? 'No matching reviews. Try fewer words or clear the filters.'
      : 'Showing ' + cards.length + ' of ' + matches.length +
        (matches.length === 1 ? ' review. ' : ' reviews. ') + samples[sample.value] + '.';
    more.hidden = matches.length <= shown;
  }

  const fields = [['sample', sample], ['decision', decision]];
  function restoreFilters() {
    const opts = new URLSearchParams(location.search);
    for (const [key, field] of fields) {
      const value = opts.get(key);
      field.value = [...field.options].some(o => o.value === value) ? value : field.options[0].value;
    }
    show();
  }
  function updateFilters() {
    const url = new URL(location.href);
    for (const [key, field] of fields) {
      if (field.value && field.value !== 'all') url.searchParams.set(key, field.value);
      else url.searchParams.delete(key);
    }
    // Only public categories go into the address. Free text stays in the tab.
    url.hash = 'support-finder';
    history.replaceState(history.state, '', url);
    shown = 8;
    show();
  }
  window.addEventListener('popstate', restoreFilters);
  for (const field of [sample, decision]) field.addEventListener('change', updateFilters);
  search.addEventListener('input', updateFilters);
  form.addEventListener('reset', event => {
    event.preventDefault();
    search.value = '';
    sample.value = 'all';
    decision.value = '';
    updateFilters();
    search.focus();
  });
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
  restoreFilters();
  finder.hidden = false;
}
openLinkedCase();
