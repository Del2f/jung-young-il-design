// Home. A river of stars drifts behind the name on a black page. One click sends the
// name up and away, and glass widgets spring up between a pill at the top and a dock of works.
// Choosing a work grows its picture out of the dock into the full artboard.
(() => {
  'use strict';
  const root = document.documentElement, $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'), store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch {} };
  let off = store('motion') === 'off';
  const still = () => off || reduced.matches;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
  const spring = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.exp(-6.4 * x) * Math.cos(8.6 * x) * (1 - x * x);
  const END = 2.1, name = $('.name'), go = $('.go'), side = $('.side'), main = $('.stage'), deck = $('.deck'), cards = all('.w'), apps = all('.app'), dock = $('.dock'), tip = $('.tip'), work = $('#work'), about = $('#about'), frame = work?.querySelector('iframe'), pages = about.querySelector('iframe');
  let t = 0, way = 0, W, H, drop, cue = { name: 1, print: 1, done: true };   // t: 0 is the title page, END the cards. cue: how far the opening has come

  // ---- Small things ----
  const said = $('.said'); let timer;
  all('.mail').forEach(m => m.onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(m.dataset.mail); ok = true; } catch {} said.textContent = ok ? '주소를 복사했습니다' : '주소를 직접 복사해 주세요'; m.classList.toggle('ok', ok); clearTimeout(timer); timer = setTimeout(() => said.textContent = '채용 · 프로젝트 문의', 2600); });
  const motion = $('.motion');
  const showMotion = () => { root.classList.toggle('still', still()); motion.hidden = reduced.matches; motion.title = motion.ariaLabel = off ? '모션 켜기' : '모션 끄기'; motion.setAttribute('aria-pressed', String(off)); };
  motion.onclick = () => { off = !off; store('motion', off ? 'off' : 'on'); showMotion(); wake(); };
  reduced.addEventListener('change', () => { showMotion(); wake(); }); showMotion();

  // ---- The widgets, posed by one number ----
  const inset = r => `inset(${r.y.toFixed(1)}px ${(W - r.x - r.w).toFixed(1)}px ${(H - r.y - r.h).toFixed(1)}px ${r.x.toFixed(1)}px round ${r.r}px)`;
  let letters;
  function measure() {
    W = innerWidth; H = innerHeight; letters = Math.max(Math.min(W / 1920, H / 1080), Math.min(W / 1290, H / 700, .75)); drop = Math.max(letters * 282, 120); go.style.setProperty('--drop', drop + 'px');
    lenses();
  }
  function pose() {
    const x = clamp(t / 1.05), e = x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, k = letters * mix(1, .62, e) * (cue.scale || 1), cy = mix(H / 2, -300 * k, e) + Math.sin(Math.PI * clamp(t / .22)) * 5;
    name.style.transform = `translate(${W / 2 - 700 * k}px,${cy - 232 * k}px) scale(${k})`; name.style.opacity = (1 - clamp((x - .5) / .32)) * cue.name; go.firstElementChild.style.opacity = cue.print; root.style.setProperty('--in', cue.print); name.style.visibility = x < 1 ? '' : 'hidden';
    const put = (el, a, d, lift = Math.min(H * .24, 210)) => { const y = (t - a) / d, s = spring(y); el.style.opacity = clamp(y * 5); el.style.transform = y >= 1 ? '' : `translateY(${((1 - s) * lift).toFixed(2)}px) scale(${mix(.88, 1, s).toFixed(4)})`; };
    put($('.hello'), .42, .85, H * .34); cards.forEach((c, i) => put(c, .56 + i * .055, .9)); apps.forEach((c, i) => put(c, .84 + i * .035, .85, 60)); all('.foot .rise').forEach((el, i) => put(el, [.98, .84, 1.04][i], .92));
    thumbs.forEach((el, i) => { const y = (t - .98 - i * .055) / .7; el.firstChild.style.transform = y >= 1 ? '' : `scale(${spring(y).toFixed(4)})`; });
    root.classList.toggle('cards', t > .3); const done = t >= END; go.hidden = t > 0; main.inert = side.inert = !done;
  }
  const forward = () => { if (way || t) return; way = 1; if (still()) { t = END; way = 0; } pose(); wake(); };
  go.onclick = forward;
  addEventListener('wheel', e => { if (!t && e.deltaY > 0) forward(); }, { passive: true });
  addEventListener('keydown', e => { if (!t && ['Escape', 'ArrowDown'].includes(e.key)) forward(); });
  $('.again').onclick = () => { way = -1; if (still()) { t = 0; way = 0; } pose(); wake(); };

  // ---- Glass ----
  // Chromium can bend what lies behind a pane. Each size of card gets a map of how far
  // its rounded rim pushes the picture; other browsers keep the plain frosted pane.
  const bends = !!navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium'), maps = new Map(); let lensOff = false;
  function lenses() {
    root.classList.toggle('lens', bends && !lensOff); if (!bends || lensOff) return;
    for (const el of all('.bent')) {
      const w = el.offsetWidth, h = el.offsetHeight, R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius), h / 2), id = `lens-${w}-${h}`;
      if (!w || !h) continue;
      if (!maps.has(id)) {
        const c = document.createElement('canvas'), rim = Math.min(R * .8, h * .5, 34); c.width = w; c.height = h; const x = c.getContext('2d'), im = x.createImageData(w, h);
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          const px = i + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - w / 2 + R, qy = Math.abs(py) - h / 2 + R, ax = Math.max(qx, 0), ay = Math.max(qy, 0), l = Math.hypot(ax, ay), d = R - l - Math.min(Math.max(qx, qy), 0);
          const nx = l ? ax / l : qx > qy ? 1 : 0, ny = l ? ay / l : qx > qy ? 0 : 1, f = clamp(1 - d / rim), m = f * f * f, o = (j * w + i) * 4;
          im.data[o] = 127.5 - Math.sign(px) * nx * m * 127; im.data[o + 1] = 127.5 - Math.sign(py) * ny * m * 127; im.data[o + 2] = 128; im.data[o + 3] = 255;
        }
        x.putImageData(im, 0, 0); maps.set(id, 1);
        $('#lenses').insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="map" preserveAspectRatio="none"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="soft"/><feDisplacementMap in="soft" in2="map" scale="${(rim * 1.96).toFixed(1)}" xChannelSelector="R" yChannelSelector="G"/></filter>`);
      }
      el.style.setProperty('--bend', `url(#${id}) saturate(1.5)`);
    }
  }

  // Light follows the pointer across a pane, as it does under a finger.
  deck.addEventListener('pointermove', e => { const el = e.target.closest('.w'); if (!el || still()) return; const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`); });

  // ---- Dock ----
  const thumbs = all('.dock .t');
  function swell(x) { thumbs.forEach(el => { if (x == null) { el.style.removeProperty('--s'); return; } const r = el.getBoundingClientRect(), d = (x - r.left - r.width / 2) / (r.height ? 74 : 1); el.style.setProperty('--s', (1 + .42 * Math.exp(-d * d)).toFixed(3)); }); }
  function hint(el) {
    tip.classList.toggle('on', !!el); if (!el) return; tip.querySelector('i').style.backgroundImage = `url(assets/thumbs/${el.dataset.key}.webp)`; tip.querySelector('b').textContent = el.ariaLabel.split(',')[0]; tip.querySelector('small').textContent = el.dataset.role;
    const r = el.getBoundingClientRect(), w = tip.offsetWidth; tip.style.transform = `translate(${clamp(r.left + r.width / 2 - w / 2, 10, W - w - 10)}px,${dock.getBoundingClientRect().bottom - dock.offsetHeight - parseFloat(getComputedStyle(dock).getPropertyValue('--lift') || 0) - tip.offsetHeight - H * .042}px)`;
  }
  dock?.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || t < END) return; if (!still()) swell(e.clientX); hint(e.target.closest('.t')); });
  dock?.addEventListener('pointerleave', () => { swell(null); hint(null); });
  thumbs.forEach(el => { el.onfocus = () => el.matches(':focus-visible') && hint(el); el.onblur = () => hint(null); });

  // ---- Sheets ----
  const board = () => frame.contentWindow?.boardBox;
  let shown = null, opener = null, length0 = 0, mine = false, clock, seatOf = null, pick;
  const names = { ...work && { work }, about, career: about, gear: about, methods: about, 'local-work': about };
  const spot = el => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, r: Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 12, r.height / 2) }; };
  function open(id, from, zone, key) {
    const sheet = names[id]; if (!sheet || shown) return; shown = sheet; opener = from || (sheet === work ? $('.every') : cards[0]);
    clearTimeout(clock); sheet.classList.remove('move'); if (tip) hint(null);
    const f = sheet.querySelector('iframe'), piece = opener.matches('.t,.app') && key, icon = opener.matches('.app') && opener.firstElementChild;
    if (sheet === work) { pick = piece; seatOf = icon || piece && opener || opener.closest('.w') || dock; }
    else { seatOf = icon || opener.closest('.w') || cards[0]; about.style.background = '#14161c'; }
    const r = spot(seatOf); sheet.style.setProperty('--clip', inset(r)); load(f); if (sheet === work) board()?.park(r, pick);
    void sheet.offsetWidth; sheet.classList.add('top'); void sheet.offsetWidth; sheet.classList.add('move', 'full'); if (sheet === about) about.style.background = '#0b0c10';
    root.classList.add('reading'); main.inert = side.inert = true; f.inert = false; f.removeAttribute('aria-hidden');
    ready(f).then(() => { if (shown !== sheet) return; sheet === work ? board().full({ zone, key }) : f.contentWindow.sectionBox?.(id); f.contentWindow.focus(); });
  }
  function shut() {
    if (!shown) return; const sheet = shown; shown = null; swell(null); const r = spot(seatOf); sheet.style.setProperty('--clip', inset(r)); sheet.classList.remove('full'); const f = sheet.querySelector('iframe'); f.inert = true; f.setAttribute('aria-hidden', 'true');
    if (sheet === work) board()?.tuck(r, pick); else about.style.background = '#14161c';
    root.classList.remove('reading'); main.inert = side.inert = false;
    clock = setTimeout(() => sheet.classList.remove('move', 'top'), still() ? 0 : 810); opener?.focus({ preventScroll: true, focusVisible: false }); wake();
  }
  const route = () => { const id = location.hash.slice(1); if (names[id]) { if (t < END) { t = END; way = 0; pose(); } if (!shown) open(id); } else shut(); };
  const visit = (id, from, zone, key) => { if (shown) return; mine = true; history.pushState({ sheet: id }, '', '#' + id); length0 = history.length; open(id, from, zone, key); };
  // Pages inside a sheet call this. Steps they added to the history are left alone.
  window.closeSheet = () => { if (!shown) return; if (mine && history.length === length0 && history.state?.sheet) history.back(); else { history.replaceState(null, '', location.pathname); shut(); } mine = false; };
  addEventListener('popstate', route); addEventListener('hashchange', route);
  addEventListener('keydown', e => { if (e.key === 'Escape') window.closeSheet(); });
  document.addEventListener('click', e => { const a = e.target.closest('[data-open]'); if (!a || location.protocol === 'file:' || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (t >= END) visit(a.dataset.open, a, a.dataset.zone, a.dataset.key); });
  const loads = new Map(), load = f => { if (!f.src) f.src = f.dataset.src; return ready(f); };
  function ready(f) { if (!loads.has(f)) loads.set(f, new Promise(r => { const ok = () => { f.parentNode.classList.add('on'); r(); }; f.addEventListener('load', ok, { once: true }); })); return loads.get(f); }

  // ---- Stars ----
  // The river itself is drawn in galaxy.js. This says where it may lie and where it stays faint.
  let quality = Math.min(devicePixelRatio || 1, 2), tx = 0, ty = 0, hot = 0;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX - W / 2; ty = e.clientY - H / 2; hot = 1; }); document.addEventListener('pointerleave', () => hot = 0);
  function place() {
    const box = (r, x = 10, y = 8) => [r.left - W / 2 - x, r.top - H / 2 - y, r.right - W / 2 + x, r.bottom - H / 2 + y];
    const calm = [...all('.side pre,.side nav,.mark'), go.firstElementChild].map(e => e.getBoundingClientRect()).filter(r => r.width).slice(0, 9).map(r => box(r));
    dust?.place({ W, H, quality, calm, title: [-620 * letters, -190 * letters, 620 * letters, 190 * letters], deck: box(deck.getBoundingClientRect(), 0, 0) });
  }
  let hold = true, held = 0, calmed = 0, dust = null, raf = 0, last = 0, slow = 0, count = 0;
  const wake = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
  function tick(now) {
    raf = 0; const gap = last ? now - last : 16, dt = Math.min(gap, 50) / 1000; last = now; count++;
    if (way) { t = clamp(t + dt * way * (way < 0 ? 1.35 : 1), 0, END); if (t === 0 || t === END) { const back = way < 0; way = 0; if (back) setTimeout(() => go.focus({ preventScroll: true, focusVisible: false })); } pose(); }
    slow = gap > 24 && count > 30 && !shown ? slow + 1 : Math.max(0, slow - .5); if (slow > 24) { slow = 0; if (!lensOff && root.classList.contains('lens') && t) { lensOff = true; root.classList.remove('lens'); } else if (quality > .8) { quality = Math.max(.75, quality * .8); place(); } }
    // The opening is short, so it waits on its first picture until the browser runs smoothly (a second at most).
    if (hold) { calmed = gap < 25 && count > 2 ? calmed + 1 : 0; if (calmed > 3 || now - (held ||= now) > 1000 || t) hold = false; }
    dust?.draw({ dt: still() || hold ? 0 : dt, t, way, still: still(), tx, ty, hot }); if (dust && !cue.done) { cue = dust.cue; pose(); }
    if (way || !still() && !(shown && now > quiet)) raf = requestAnimationFrame(tick);
  }
  let quiet = Infinity; new MutationObserver(() => quiet = shown ? performance.now() + 900 : Infinity).observe(root, { attributeFilter: ['class'] });
  addEventListener('resize', () => { measure(); place(); pose(); wake(); });

  // ---- Start ----
  (async () => {
    // Coming back from another page, or straight to a sheet, skips the title page.
    const back = performance.getEntriesByType('navigation')[0]?.type === 'back_forward', inside = document.referrer.startsWith(location.origin + '/') && performance.getEntriesByType('navigation')[0]?.type === 'navigate';
    if (still() || back || inside || names[location.hash.slice(1)]) t = END;
    await Promise.all([document.fonts.load('13px Mono'), document.fonts.load('600 16px Sans', '가'), name.decode().catch(() => {})]);
    measure(); const cloth = $('.dust'); cloth.addEventListener('webglcontextlost', () => { dust = null; cue = { name: 1, print: 1, done: true }; pose(); cloth.remove(); }); try { dust = galaxy(cloth); if (dust) { place(); if (t) dust.skip(); cue = dust.cue; } } catch (e) { console.warn(e); }
    pose(); root.classList.add('ready'); if (!t) go.focus({ preventScroll: true, focusVisible: false }); wake();
    // The artboard behind the cards loads once the opening is over.
    const later = () => t || !dust || cue.done ? (frame ? load(frame) : Promise.resolve()).then(() => setTimeout(() => load(pages), frame ? 1500 : 0)) : setTimeout(later, 200); if (location.protocol !== 'file:') later();
    if (names[location.hash.slice(1)]) route();
    window.__home = () => ({ t, way, shown: shown?.id || '', slow });
  })();
})();
