// Route bookmarks for sections moved to the evidence notes.
const moved = new Set(['case-triage', 'datawedge', 'datawedge-title', 'decision-brief-title', 'edit-or-cite', 'edit-or-cite-title', 'ehs', 'ehs-title', 'findings-title', 'local-pilot-preview', 'method', 'method-title', 'pattern-clarity', 'pattern-findability', 'pattern-scope', 'pattern-verification', 'pilot', 'pilot-assisted-file', 'pilot-docs-file', 'pilot-docs-result', 'pilot-manual-file', 'pilot-read-docs', 'pilot-read-support', 'pilot-support-result', 'pilot-title', 'resources-title', 'score-pilot', 'stagenow', 'stagenow-title', 'success-signal', 'success-signal-title', 'writer-review', 'writer-review-title']);
function openMovedSection() {
  let id;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  if (moved.has(id)) location.replace('evidence-notes.html' + location.hash);
}
window.addEventListener('hashchange', openMovedSection);
openMovedSection();
