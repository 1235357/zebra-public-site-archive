// A browser can restore the scroll position on Back while putting Tab at
// the top of the page. Keep only the position of the activated drawing link
// on this history entry. Modified clicks and downloaded drawings stay native.
(() => {
  const figures = () => [...document.querySelectorAll('a[href$=".svg"]:not([download])')];
  const key = 'zebraFigureLink';
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href]');
    if (!link || (link.target && link.target !== '_self')) return;
    const i = figures().indexOf(link);
    if (i < 0 || link.origin !== location.origin) return;
    try {
      history.replaceState({...history.state, [key]: i}, '');
    } catch { /* A local copy still follows the original link. */ }
  });
  window.addEventListener('pageshow', event => {
    const state = history.state;
    const i = state?.[key];
    if (!Number.isInteger(i)) return;
    const next = {...state};
    delete next[key];
    try { history.replaceState(next, ''); } catch { /* Optional in file previews. */ }
    const navigation = window.performance?.getEntriesByType?.('navigation')?.[0];
    if (!event.persisted && navigation && navigation.type !== 'back_forward') return;
    requestAnimationFrame(() => {
      const link = figures()[i];
      if (!link || !link.getClientRects().length || document.activeElement !== document.body) return;
      link.focus({preventScroll:true});
      const r = link.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) link.scrollIntoView({block:'center'});
    });
  });
})();
