// Route bookmarks for sections moved to the evidence notes.
const moved = new Set(['case-triage', 'datawedge', 'datawedge-title', 'decision-brief-title', 'edit-or-cite', 'edit-or-cite-title', 'ehs', 'ehs-title', 'findings-title', 'local-pilot-preview', 'method', 'method-title', 'pattern-clarity', 'pattern-findability', 'pattern-scope', 'pattern-verification', 'pilot', 'pilot-assisted-file', 'pilot-docs-file', 'pilot-docs-result', 'pilot-manual-file', 'pilot-read-docs', 'pilot-read-support', 'pilot-support-result', 'pilot-title', 'resources-title', 'score-pilot', 'stagenow', 'stagenow-title', 'success-signal', 'success-signal-title', 'writer-review', 'writer-review-title']);
moved.add('release-check');
function openReportSection() {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) {
    if (moved.has(id)) {
      const notes = new URL('evidence-notes.html', location.href);
      if (notes.pathname !== location.pathname) {
        notes.search = location.search;
        notes.hash = location.hash;
        location.replace(notes);
      }
    }
    return;
  }

  // A bookmarked heading or input may be inside several closed disclosures.
  if (!target.closest('details')) return;
  for (let node = target; node; node = node.parentElement) {
    if (node.matches('details')) node.open = true;
  }
  const focus = target.matches('details') ? target.querySelector('summary') : target;
  if (focus.tabIndex < 0) focus.tabIndex = -1;
  focus.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', openReportSection);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (link && link.href === location.href && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    openReportSection();
  }
});

// Only the hypothetical installed edition varies. The archived post stays unchanged.
const check = document.querySelector('#release-check');
if (check) {
  const choices = check.querySelector('fieldset');
  const status = check.querySelector('[role="status"]');
  const heading = status.querySelector('strong');
  const decisions = new Map([
    ['unknown', [heading.textContent, status.lastChild.textContent.trim()]],
    ['2-8', ['Cite Link Removal for User Mode.', 'For EHS 2.8, the guide says to remove the link entry from enterprisehomescreen.xml and redeploy the file. A reviewer still needs to confirm the device is in User Mode.']],
    ['other', ['Hold the 2.8 instructions.', 'Find the Link Removal section for the installed release. A reviewer must check that it covers the same task.']],
  ]);
  function renderRelease(value) {
    const release = decisions.has(value) ? value : 'unknown';
    const [title, reason] = decisions.get(release);
    for (const option of choices.querySelectorAll('input')) option.checked = option.value === release;
    heading.textContent = title;
    status.replaceChildren(heading, ' ' + reason);
  }
  function readRelease() {
    renderRelease(new URL(location.href).searchParams.get('release'));
  }
  choices.addEventListener('change', event => {
    if (!event.target.checked) return;
    const release = event.target.value;
    renderRelease(release);
    const url = new URL(location.href);
    if (release === 'unknown') url.searchParams.delete('release');
    else url.searchParams.set('release', release);
    url.hash = 'release-check';
    history.replaceState(history.state, '', url);
  });
  window.addEventListener('popstate', readRelease);
  readRelease();
  choices.hidden = false;
}
openReportSection();
