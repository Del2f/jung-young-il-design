// Static pages have their own URLs. In the portable copy, switch between the same
// articles locally and share one copy of every image with the project viewer.
(() => {
  for (const link of document.querySelectorAll('a[data-download]')) link.href=offlineMedia.book;
  const home = document.querySelector('main');
  const title = document.title;
  const chapters = [...document.querySelectorAll('[data-story]')];
  let current = home;
  function fill(container) {
    for (const clip of container.querySelectorAll('video[data-clip]')) {
      clip.poster = offlineMedia[clip.dataset.poster];
      clip.src = offlineMedia[clip.dataset.clip+'.mp4'];
      clip.removeAttribute('data-clip');
    }
    for (const image of container.querySelectorAll('img[data-art]')) {
      image.src = offlineMedia[image.dataset.art];
      image.removeAttribute('data-art');
    }
  }
  function render() {
    if (location.hash.startsWith('#project/')) return;
    const target = document.getElementById(location.hash.slice(1));
    const next = target?.closest('[data-story]') ||
      (['top','contact'].includes(target?.id) ? current : home);
    document.title = next === home ? title : next.querySelector('h1').textContent+' — 정영일';
    if (next === current) return;
    current.querySelectorAll('video').forEach(clip => clip.pause());
    current.hidden = true;
    next.hidden = false;
    current = next;
    fill(next);
    const point = target || home;
    point.tabIndex = -1;
    point.focus({preventScroll:true});
    if (next === point || !target) window.scrollTo({top:0, behavior:'instant'});
    else point.scrollIntoView({behavior:'instant'});
  }
  fill(home);
  fill(document.querySelector('footer'));
  render();
  addEventListener('hashchange',render);
})();
