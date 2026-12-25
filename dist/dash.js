// Home dashboard: eight tiles over one hillside.
(() => {
  'use strict';
  const dash = document.querySelector('.dash');
  if (!dash) return;
  const deck = dash.querySelector('.deck'), sky = dash.querySelector('.sky');

  // Older links point at sections that now have their own page.
  const moved = { '#work': 'works.html', '#archive': 'works.html', '#brand': 'works.html', '#process': 'about.html#process', '#about': 'about.html', '#contact': 'about.html#contact' };
  if (Object.hasOwn(moved, location.hash)) { location.replace(moved[location.hash]); return; }

  // The hill leans a few pixels towards the pointer.
  let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
  function paint() {
    frame = 0;
    x += (tx - x) * .07; y += (ty - y) * .07;
    sky.style.transform = `translate3d(${x * -12}px,${y * -8}px,0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > .004) frame = requestAnimationFrame(paint);
  }
  dash.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !moves()) return;
    tx = event.clientX / innerWidth * 2 - 1; ty = event.clientY / innerHeight * 2 - 1;
    frame ||= requestAnimationFrame(paint);
  });
  addEventListener('motionchange', () => { if (!moves()) { tx = ty = x = y = 0; sky.style.transform = ''; } });

  // Frame Desk plays its four excerpts in turn while the bars fill cut by cut.
  const film = dash.querySelector('.film'), video = film.querySelector('video'), play = film.querySelector('.play');
  const reels = [...film.querySelectorAll('[data-clip]')];
  const source = key => window.offlineMedia ? { src: offlineMedia[key + '.mp4'], poster: offlineMedia[key] } : { src: 'assets/clips/' + key + '.mp4', poster: 'assets/work/' + key + '.webp' };
  let reel = 0, tick = 0;
  function fill() {
    tick = 0;
    reels.forEach((node, i) => {
      const bars = node.querySelectorAll('i'), part = i < reel ? 1 : i > reel ? 0 : video.currentTime / (video.duration || 1);
      bars.forEach((bar, n) => bar.classList.toggle('on', n < Math.ceil(part * bars.length)));
    });
    if (!video.paused) tick = requestAnimationFrame(fill);
  }
  function load(n) { reel = n; Object.assign(video, source(reels[n].dataset.clip)); }
  function state() {
    const on = !video.paused;
    film.classList.toggle('playing', on);
    play.setAttribute('aria-label', on ? '영상 멈추기' : '편집한 영상 재생');
    tick ||= requestAnimationFrame(fill);
  }
  play.addEventListener('click', () => {
    if (!video.paused) return video.pause();
    if (!video.src) load(0);
    video.play().catch(() => {});
  });
  video.addEventListener('play', state);
  video.addEventListener('pause', state);
  video.addEventListener('ended', () => {
    if (reel + 1 < reels.length) { load(reel + 1); video.play().catch(() => {}); return; }
    video.removeAttribute('src'); video.load(); reel = 0; state();
  });

  // Hovering a tile lets the work itself fill it.
  deck.addEventListener('pointerover', event => {
    const tile = event.target.closest('[data-over]');
    if (!tile || event.pointerType !== 'mouse') return;
    const key = tile.dataset.over, shot = new Image();
    tile.removeAttribute('data-over');
    shot.className = 'fill'; shot.alt = '';
    shot.src = window.offlineMedia ? offlineMedia[key] : 'assets/work/' + key + '.webp';
    shot.decode().then(() => { tile.prepend(shot); shot.offsetWidth; tile.classList.add('filled'); }, () => {});
  });

  const copy = document.querySelector('.copy-mail'), toast = document.querySelector('.toast');
  let timer;
  copy.addEventListener('click', async () => {
    let done = false;
    try { await navigator.clipboard.writeText(copy.dataset.mail); done = true; } catch {}
    toast.textContent = done ? '이메일 주소를 복사했습니다' : copy.dataset.mail;
    clearTimeout(timer);
    timer = setTimeout(() => toast.textContent = '', 2600);
  });
})();
