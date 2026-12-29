// Artboard: one camera over the canvas, plus a list view that uses the same markup.
(() => {
  'use strict';
  const board = document.querySelector('.board');
  if (!board) return;
  const $ = s => board.querySelector(s), all = s => [...board.querySelectorAll(s)];
  const view = $('.view'), world = $('.world'), sheet = $('.sheet'), map = $('.map'), finder = document.querySelector('.finder');
  const canvas = { x: 0, y: 0, w: Number(board.dataset.w), h: Number(board.dataset.h) };
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const box = el => Object.fromEntries(['x', 'y', 'w', 'h'].map(k => [k, parseFloat(el.style.getPropertyValue('--' + k))]));
  const frames = all('.frame').map(el => ({ el, zone: el.closest('.zone').dataset.zone, ...el.dataset, ...box(el) }));
  const shots = frames.flatMap(frame => [...frame.el.querySelectorAll('.shot')].map((el, n, list) => {
    const b = box(el), img = el.querySelector('img');
    return { el, img, frame, n, of: list.length, key: el.dataset.key, ...b, x: b.x + frame.x, y: b.y + frame.y,
      words: (img.alt + ' ' + frame.el.querySelector('h3').textContent + ' ' + frame.role).toLowerCase() };
  }));
  const byKey = new Map(shots.map(s => [s.key, s]));
  const zones = Object.groupBy ? Object.groupBy(frames, f => f.zone) : frames.reduce((o, f) => ((o[f.zone] ??= []).push(f), o), {});
  const full = key => window.offlineMedia ? offlineMedia[key] : 'assets/work/' + key + '.webp';
  const clip = key => window.offlineMedia ? offlineMedia[key + '.mp4'] : 'assets/clips/' + key + '.mp4';
  const around = list => {
    const x = Math.min(...list.map(b => b.x)), y = Math.min(...list.map(b => b.y));
    return { x, y, w: Math.max(...list.map(b => b.x + b.w)) - x, h: Math.max(...list.map(b => b.y + b.h)) - y };
  };

  // cam.x and cam.y are the canvas point in the middle of the window, cam.k the scale.
  const cam = { x: canvas.w / 2, y: canvas.h / 2, k: .1 };
  let W = innerWidth, H = innerHeight, current = null, before = null, run = 0, step = null, settled = 0;
  const small = () => W <= 760;
  const edges = () => small() ? { t: 72, r: 14, b: 116, l: 14 } : { t: 96, r: 40, b: 112, l: 40 };
  function fit(b, e = edges(), most = 4) {
    const k = Math.min((W - e.l - e.r) / b.w, (H - e.t - e.b) / b.h, most);
    return { k, x: b.x + b.w / 2 - (e.l - e.r) / 2 / k, y: b.y + b.h / 2 - (e.t - e.b) / 2 / k };
  }
  // A project comes into view with a little room for the heading above it.
  const whole = f => fit(around([f, { x: f.x, y: f.y - 130, w: 1, h: 1 }]));
  const least = () => fit(canvas).k * .72;
  const start = () => H > W * 1.15 ? fit(around([{ x: 0, y: 0, w: 1, h: 1 }, ...zones.commerce])) : fit(canvas);

  function draw() {
    const { x, y, k } = cam, left = W / 2 - x * k, top = H / 2 - y * k;
    world.style.transform = `translate(${left}px,${top}px) scale(${k})`;
    world.style.setProperty('--z', 1 / k);
    view.classList.toggle('far', k < .22);
    let gap = 100 * k; while (gap < 22) gap *= 2; while (gap > 60) gap /= 2;
    view.style.backgroundSize = gap + 'px ' + gap + 'px';
    view.style.backgroundPosition = left % gap + 'px ' + top % gap + 'px';
    $('.percent').textContent = Math.round(k * 100) + '%';
    const lens = map.lastElementChild.style, x0 = clamp((x - W / 2 / k) / canvas.w, 0, 1), y0 = clamp((y - H / 2 / k) / canvas.h, 0, 1);
    lens.left = x0 * 100 + '%'; lens.top = y0 * 100 + '%';
    lens.width = (clamp((x + W / 2 / k) / canvas.w, 0, 1) - x0) * 100 + '%';
    lens.height = (clamp((y + H / 2 / k) / canvas.h, 0, 1) - y0) * 100 + '%';
    view.classList.add('moving');
    clearTimeout(settled);
    settled = setTimeout(settle, 170);
  }
  // Once the camera rests, redraw crisply and swap in originals where a thumbnail
  // would be stretched.
  function settle() {
    view.classList.remove('moving');
    const l = cam.x - W / 2 / cam.k, r = cam.x + W / 2 / cam.k, t = cam.y - H / 2 / cam.k, b = cam.y + H / 2 / cam.k;
    for (const s of shots) {
      if (s.full || s.x > r || s.x + s.w < l || s.y > b || s.y + s.h < t) continue;
      if (s.w * cam.k * devicePixelRatio > (s.img.naturalWidth || 400) * 1.15) sharpen(s);
    }
  }
  function sharpen(s) {
    if (s.full) return s.full;
    const big = new Image();
    big.src = full(s.key);
    return s.full = big.decode().then(() => { s.img.src = big.src; }, () => { s.full = null; });
  }
  function animate(fn) { step = fn; if (!run) run = requestAnimationFrame(tick); }
  function tick(now) {
    run = 0;
    if (!step) return;
    if (step(now) === false) step = null;
    draw();
    if (step) run = requestAnimationFrame(tick);
  }
  const stop = () => { step = null; };
  function hold() {
    const m = 120 / cam.k;
    cam.x = clamp(cam.x, -m, canvas.w + m); cam.y = clamp(cam.y, -m, canvas.h + m);
  }
  function fly(to, ms = 850) {
    if (!moves()) { Object.assign(cam, to); stop(); draw(); return Promise.resolve(); }
    const from = { ...cam }, far = Math.hypot(to.x - from.x, to.y - from.y) * Math.min(from.k, to.k);
    const lift = Math.abs(Math.log(to.k / from.k)) < .9 ? clamp(1 - 1.6 * W / Math.max(far, 1), 0, .7) : 0;
    ms = clamp(ms + far * .12, ms, ms * 1.5);
    return new Promise(done => {
      let t0;
      animate(now => {
        t0 ??= now;
        const t = clamp((now - t0) / ms, 0, 1), e = t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2;
        cam.k = Math.exp(Math.log(from.k) + (Math.log(to.k) - Math.log(from.k)) * e);
        const p = lift || Math.abs(to.k / from.k - 1) < .02 ? e : (1 - from.k / cam.k) / (1 - from.k / to.k);
        cam.x = from.x + (to.x - from.x) * p; cam.y = from.y + (to.y - from.y) * p;
        cam.k *= 1 - lift * Math.sin(Math.PI * e);
        if (t < 1) return true;
        Object.assign(cam, to); done(); return false;
      });
    });
  }
  const under = (sx, sy) => ({ x: cam.x + (sx - W / 2) / cam.k, y: cam.y + (sy - H / 2) / cam.k });
  function pin(point, sx, sy) { cam.x = point.x - (sx - W / 2) / cam.k; cam.y = point.y - (sy - H / 2) / cam.k; hold(); }
  let goal = 0;
  function zoom(ratio, sx = W / 2, sy = H / 2) {
    const point = under(sx, sy);
    goal = clamp((step && goal || cam.k) * ratio, least(), 4);
    if (!moves()) { cam.k = goal; pin(point, sx, sy); draw(); return; }
    animate(() => {
      cam.k *= (goal / cam.k) ** .24;
      if (Math.abs(goal / cam.k - 1) < .002) { cam.k = goal; pin(point, sx, sy); goal = 0; return false; }
      pin(point, sx, sy);
    });
  }

  // Pointer: drag with a little glide, two fingers to pinch.
  const fingers = new Map();
  let drag = null, pinch = null, dragged = false;
  const middle = () => { const [a, b] = [...fingers.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }; };
  const boardMode = () => board.dataset.mode === 'board';
  view.addEventListener('pointerdown', event => {
    if (!boardMode() || event.button > 1) return;
    if (event.button === 1) event.preventDefault();
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stop(); goal = 0;
    if (fingers.size === 1) { dragged = false; drag = { x: event.clientX, y: event.clientY, vx: 0, vy: 0, at: event.timeStamp }; }
    else if (fingers.size === 2) { const m = middle(); pinch = { ...m, k: cam.k, point: under(m.x, m.y) }; dragged = true; }
  });
  addEventListener('pointermove', event => {
    if (!fingers.has(event.pointerId)) return;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pinch && fingers.size > 1) {
      const m = middle();
      cam.k = clamp(pinch.k * m.d / pinch.d, least(), 4);
      pin(pinch.point, m.x, m.y); draw();
      return;
    }
    if (!drag) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!dragged) {
      if (Math.hypot(dx, dy) < 5) return;
      dragged = true;
      view.classList.add('dragging');
      try { view.setPointerCapture(event.pointerId); } catch {}
    }
    const dt = Math.max(1, event.timeStamp - drag.at);
    drag.vx = drag.vx * .7 + dx / dt * .3; drag.vy = drag.vy * .7 + dy / dt * .3;
    drag.x = event.clientX; drag.y = event.clientY; drag.at = event.timeStamp;
    cam.x -= dx / cam.k; cam.y -= dy / cam.k; hold(); draw();
  });
  function release(event) {
    if (!fingers.delete(event.pointerId)) return;
    if (fingers.size === 1) { const [f] = fingers.values(); pinch = null; drag = { ...f, vx: 0, vy: 0, at: event.timeStamp }; return; }
    view.classList.remove('dragging');
    const thrown = drag; drag = pinch = null;
    if (!dragged || !thrown || !moves() || event.timeStamp - thrown.at > 60) return;
    let { vx, vy } = thrown, last;
    const calm = Math.min(1, 2.4 / (Math.hypot(vx, vy) || 1));
    vx *= calm; vy *= calm;
    animate(now => {
      const dt = Math.min(40, now - (last ?? now)); last = now;
      cam.x -= vx * dt / cam.k; cam.y -= vy * dt / cam.k; hold();
      const slow = .994 ** dt; vx *= slow; vy *= slow;
      return Math.hypot(vx, vy) > .02;
    });
  }
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  board.addEventListener('wheel', event => {
    if (!boardMode() || event.target.closest('.sheet,.search')) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? H : 1, dx = event.deltaX * unit, dy = event.deltaY * unit;
    if (!event.ctrlKey && (event.shiftKey || Math.abs(dx) > Math.abs(dy))) {
      stop(); goal = 0; cam.x += (dx || dy) / cam.k; hold(); draw(); return;
    }
    zoom(Math.exp(clamp(-dy, -140, 140) * (event.ctrlKey ? .009 : .0021)), event.clientX, event.clientY);
  }, { passive: false });

  // Opening one piece keeps its neighbours in place and dims them.
  const hits = () => { const h = shots.filter(s => s.el.classList.contains('hit')); return board.classList.contains('searching') && h.length ? h : shots; };
  const link = s => '#view/' + s.key;
  const bare = () => location.pathname + location.search;
  const boxed = document.documentElement.classList.contains('boxed');
  function record(kind, url) { if (boxed) kind = 'replaceState'; try { history[kind]({ board: true }, '', url); } catch {} }
  function light(s) {
    if (current) { current.el.classList.remove('on'); current.el.querySelector('video')?.remove(); }
    current = s;
    if (!s) return;
    s.el.classList.add('on');
    if (s.el.hasAttribute('data-clip')) {
      const v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, autoplay: moves(), controls: !moves(), src: clip(s.key), poster: full(s.key) });
      v.setAttribute('aria-label', s.img.alt + ' · 무음 영상');
      s.el.append(v);
    }
  }
  function open(s, kind = current ? 'replaceState' : 'pushState') {
    if (!current) before = { ...cam };
    light(s);
    board.classList.add('open');
    $('.sheet-project').textContent = s.frame.name;
    $('.sheet-title').textContent = s.img.alt;
    $('.sheet-role').textContent = s.frame.href ? '담당 업무　' + s.frame.role : '개인 콘셉트 작업 · 실무 프로젝트와 구분';
    $('.sheet-count').textContent = (s.n + 1) + ' / ' + s.of;
    const go = $('.sheet-link');
    go.hidden = !s.frame.href;
    go.href = s.frame.href || '#top';
    go.textContent = s.frame.href.startsWith('#') ? '프로젝트 보기' : '제작 과정 보기';
    sheet.hidden = false;
    if (kind) record(kind, link(s));
    sharpen(s);
    const top = small() ? 70 : 96, side = small() ? 14 : 60;
    fly(fit(s, { t: top, r: side, b: sheet.offsetHeight + (small() ? 28 : 56), l: side }, 2.4), 800);
    s.el.focus({ preventScroll: true });
  }
  function shut() {
    if (!current) return;
    const s = current, e = before || start();
    light(null);
    board.classList.remove('open');
    sheet.hidden = true;
    const seen = Math.abs(s.x + s.w / 2 - e.x) < W / 2 / e.k && Math.abs(s.y + s.h / 2 - e.y) < H / 2 / e.k;
    fly(seen ? e : { k: e.k, x: s.x + s.w / 2, y: s.y + s.h / 2 }, 750);
    before = null;
  }
  function leave() {
    if (!boxed && history.state?.board) history.back();
    else { try { history.replaceState(null, '', bare()); } catch {} shut(); }
  }
  function next(n) {
    const list = hits(), i = list.indexOf(current);
    open(list[(i + n + list.length) % list.length]);
  }
  function follow(first) {
    const hash = decodeURIComponent(location.hash);
    if (hash.startsWith('#view/') && byKey.has(hash.slice(6))) {
      const s = byKey.get(hash.slice(6));
      if (boardMode()) { if (s !== current) open(s, null); } else s.el.scrollIntoView({ block: 'center' });
      return true;
    }
    if (hash.startsWith('#project/')) return false;
    if (current) shut();
    if (hash === '#search') { seek(true); return false; }
    if (hash.startsWith('#zone-') && zones[hash.slice(6)] && boardMode()) { choose(hash.slice(6)); return true; }
    const frame = hash.startsWith('#frame-') && frames.find(f => '#' + f.el.id === hash);
    if (frame && boardMode()) { fly(whole(frame), first ? 1300 : 900); return true; }
    return false;
  }
  addEventListener('popstate', () => follow());

  view.addEventListener('click', event => {
    if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; return; }
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    const el = event.target.closest('.shot');
    if (el) {
      event.preventDefault();
      const s = byKey.get(el.dataset.key);
      if (!boardMode()) return enlarge(s);
      if (s !== current) open(s);
      return;
    }
    if (!boardMode() || event.target.closest('a')) return;
    if (current) return leave();
    const label = event.target.closest('h3');
    if (label) fly(whole(frames.find(f => f.el.contains(label))));
  }, true);
  function enlarge(s) {
    const zoomBox = document.querySelector('#zoom'), big = new Image(s.img.width, s.img.height);
    big.src = full(s.key); big.alt = s.img.alt;
    zoomBox.querySelector('.zoom-canvas').replaceChildren(big);
    zoomBox.showModal();
  }
  // Tabbing through the pieces brings each one into view.
  world.addEventListener('focusin', event => {
    const s = byKey.get(event.target.dataset?.key);
    if (!s || !boardMode() || current || !event.target.matches(':focus-visible')) return;
    const b = s.el.getBoundingClientRect();
    if (b.width < 70 || b.left < 0 || b.top < 80 || b.right > W || b.bottom > H - 90) fly(whole(s.frame));
  });
  $('.sheet-prev').onclick = () => next(-1);
  $('.sheet-next').onclick = () => next(1);
  $('.sheet-close').onclick = leave;
  $('[data-zoom=in]').onclick = () => zoom(1.6);
  $('[data-zoom=out]').onclick = () => zoom(1 / 1.6);
  $('.percent').onclick = () => choose('');

  function choose(id) {
    all('.zones button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.go === id)));
    if (!boardMode()) return id ? $('#zone-' + id).scrollIntoView({ behavior: moves() ? 'smooth' : 'instant' }) : scrollTo({ top: 0, behavior: moves() ? 'smooth' : 'instant' });
    world.querySelectorAll('.frame,.zone h2').forEach(el => el.classList.toggle('dim', Boolean(id) && el.closest('.zone').dataset.zone !== id));
    const area = id ? around([...zones[id], { ...box($('#zone-' + id)), h: 1 }]) : canvas, to = fit(area);
    if (id) {
      // A tall zone opens from its top, close enough to read.
      const k = Math.min(fit({ ...area, h: 1 }).k, to.k * 1.9);
      if (k > to.k * 1.02) Object.assign(to, { k, y: area.y + (H / 2 - edges().t) / k });
    }
    fly(to);
  }
  all('.zones button').forEach(b => b.addEventListener('click', () => choose(b.dataset.go)));

  function aim(event) {
    const r = map.getBoundingClientRect(), pad = map.clientLeft;
    cam.x = clamp((event.clientX - r.left - pad) / map.clientWidth, 0, 1) * canvas.w;
    cam.y = clamp((event.clientY - r.top - pad) / map.clientHeight, 0, 1) * canvas.h;
    stop(); draw();
  }
  map.addEventListener('pointerdown', event => { map.setPointerCapture(event.pointerId); aim(event); });
  map.addEventListener('pointermove', event => { if (map.hasPointerCapture(event.pointerId)) aim(event); });

  // Search narrows the board; Enter frames the matches, then opens them one by one.
  let framed = false;
  const search = $('.search'), field = $('.search input'), found = $('.search output');
  function seek(show) {
    search.hidden = !show;
    finder.setAttribute('aria-expanded', String(show));
    if (show) field.focus({ preventScroll: true });
    else { field.value = ''; sift(); if (search.contains(document.activeElement)) finder.focus(); }
  }
  function sift() {
    const words = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    framed = false;
    for (const s of shots) { const hit = words.length > 0 && words.every(w => s.words.includes(w)); s.el.classList.toggle('hit', hit); n += hit; }
    board.classList.toggle('searching', words.length > 0);
    found.textContent = words.length ? n + '장' : '';
    return n;
  }
  field.addEventListener('input', sift);
  search.addEventListener('submit', event => {
    event.preventDefault();
    if (current) return next(1);
    if (framed) return open(hits()[0]);
    if (!sift()) return;
    if (!boardMode()) return hits()[0].el.scrollIntoView({ block: 'center' });
    all('.dim').forEach(el => el.classList.remove('dim'));
    all('.zones button').forEach(b => b.setAttribute('aria-pressed', String(!b.dataset.go)));
    const room = edges();
    fly(fit(around(hits().flatMap(s => [s, { ...s, y: s.frame.y, h: 1 }])), { ...room, t: room.t + 58 }, .7));
    framed = true;
    if (small()) field.blur();
  });
  finder.onclick = () => seek(search.hidden);
  $('.search-close').onclick = () => seek(false);

  const swap = $('.layout');
  function mode(name) {
    if (current) { light(null); board.classList.remove('open'); sheet.hidden = true; try { history.replaceState(null, '', bare()); } catch {} }
    stop();
    board.dataset.mode = name;
    swap.textContent = name === 'board' ? '목록' : '보드';
    swap.setAttribute('aria-label', name === 'board' ? '목록으로 보기' : '보드로 보기');
    if (name === 'board') { scrollTo(0, 0); view.tabIndex = 0; Object.assign(cam, start()); draw(); }
    else {
      clearTimeout(settled);
      view.classList.remove('moving', 'far');
      view.removeAttribute('tabindex');
      view.style.cssText = world.style.transform = '';
    }
    choose('');
  }
  swap.onclick = () => mode(boardMode() ? 'list' : 'board');

  addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') { if (current) leave(); else if (!search.hidden) seek(false); else return; event.preventDefault(); return; }
    if (event.target.matches('input') || !boardMode()) return;
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (way) {
      event.preventDefault();
      if (current) { if (way[0]) next(way[0]); return; }
      fly({ k: cam.k, x: clamp(cam.x + way[0] * W * .3 / cam.k, 0, canvas.w), y: clamp(cam.y + way[1] * H * .3 / cam.k, 0, canvas.h) }, 320);
    } else if (event.key === '+' || event.key === '=') zoom(1.6);
    else if (event.key === '-') zoom(1 / 1.6);
    else if (event.key === '0') { if (current) leave(); else choose(''); }
    else if (event.key === '/') { event.preventDefault(); seek(true); }
  });
  addEventListener('resize', () => {
    W = innerWidth; H = innerHeight;
    if (!boardMode() || region) return;
    if (current) open(current, null); else { hold(); draw(); }
  });
  addEventListener('pagehide', () => { if (boxed) return; try { sessionStorage.setItem('board', JSON.stringify(cam)); } catch {} });

  // On the home screen the board opens out of a small round picture in the dock: parked, that
  // piece exactly covers the circle, so it seems to grow from there and to return to it.
  let region = null;
  const cover = (r, s) => { const b = s || { x: 0, y: 0, ...canvas }, k = Math.max(r.w / b.w, r.h / b.h); return { k, x: b.x + b.w / 2 - (r.x + r.w / 2 - W / 2) / k, y: b.y + b.h / 2 - (r.y + r.h / 2 - H / 2) / k }; };
  function clear(r) {
    if (current) { shut(); record('replaceState', bare()); }
    if (!boardMode()) mode('board');
    if (!search.hidden) seek(false);
    choose(''); stop(); region = r; W = innerWidth; H = innerHeight; document.documentElement.classList.add('at-rest');
  }
  if (boxed) window.boardBox = {
    park(r, key) { clear(r); Object.assign(cam, cover(r, byKey.get(key))); draw(); },
    full({ zone, key } = {}) {
      region = null; stop(); document.documentElement.classList.remove('at-rest'); const s = byKey.get(key);
      if (s) { open(s); before = start(); } else if (zone) choose(zone); else { fly(start(), 780); if (key === 'search') seek(true); }
    },
    tuck(r, key) { clear(r); fly(cover(r, byKey.get(key)), 700); }
  };

  // First view: one piece fills the window, then the camera pulls back to all of them.
  board.dataset.mode = 'board';
  all('img').forEach(img => img.loading = 'eager');
  Object.assign(cam, start());
  let saved;
  if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward') try { saved = JSON.parse(sessionStorage.getItem('board')); } catch {}
  if (boxed) draw();
  else if (saved?.k) { Object.assign(cam, saved); draw(); if (location.hash.startsWith('#view/')) follow(true); }
  else if (location.hash.length > 1) { draw(); follow(true); }
  else if (!moves()) draw();
  else {
    const first = byKey.get('charcoal'), k = Math.max(W / first.w, H / first.h) * 1.02;
    Object.assign(cam, { k, x: first.x + first.w / 2, y: first.y + first.h / 2 });
    draw();
    Promise.race([sharpen(first), new Promise(r => setTimeout(r, 900))]).then(() => setTimeout(() => { if (!step && !current && !dragged) fly(start(), 1700); }, 350));
  }
})();
