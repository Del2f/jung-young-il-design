// Runs before the first paint. The home screen opens at night and the board by day,
// until a visitor picks one for both.
(() => {
  const root = document.documentElement, page = root.dataset.page;
  let saved;
  try { saved = localStorage.getItem('theme'); if (localStorage.getItem('motion') === 'off') root.classList.add('motion-off'); } catch {}
  root.dataset.theme = page === 'home' ? saved || 'night' : page === 'works' ? saved || 'day' : 'day';
  root.classList.add('js');
})();
