// Runs before the first paint. The home screen opens at night and the board by day,
// until a visitor picks one for both.
(() => {
  const root = document.documentElement, page = root.dataset.page;
  let saved;
  try { saved = localStorage.getItem('theme'); if (localStorage.getItem('motion') === 'off') root.classList.add('motion-off'); } catch {}
  root.dataset.theme = page === 'home' ? saved || 'night' : page === 'works' ? saved || 'day' : 'day';
  root.classList.add('js');
  // The opening plays once per visit, and never for people who turned motion off.
  if (page === 'home' && !root.classList.contains('motion-off') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const again = location.hash === '#intro';
    let seen = false;
    try { seen = sessionStorage.getItem('prelude'); sessionStorage.setItem('prelude', 'seen'); } catch { seen = true; }
    if (again || !seen && !location.hash) {
      root.classList.add('prelude');
      // If the script never arrives, the page must not stay hidden.
      setTimeout(() => document.getElementById('prelude') || root.classList.remove('prelude'), 4000);
    }
  }
})();
