// Runs before the first paint. The board and the case pages open by day until a visitor
// picks another theme for the board.
(() => {
  const root = document.documentElement, page = root.dataset.page;
  let saved;
  try { saved = localStorage.getItem('theme'); if (localStorage.getItem('motion') === 'off') root.classList.add('motion-off'); } catch {}
  root.dataset.theme = page === 'works' ? saved || 'day' : 'day';
  root.classList.add('js');
  // Inside the home screen a page drops its own menu; see box.js.
  if (parent !== window && /[?&]box\b/.test(location.search)) { root.classList.add('boxed'); root.dataset.theme = 'night'; if (page === 'works') root.classList.add('at-rest'); }
})();
