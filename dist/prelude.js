// The opening of the home screen: star dust turns into every object on the page, in three seconds.
// The shapes are read from the page itself, so the dust always lands where the real thing appears.
(() => {
  'use strict';
  const root = document.documentElement;
  if (!root.classList.contains('prelude')) return;
  const LENGTH = 3;
  const W = innerWidth, H = innerHeight, night = root.dataset.theme === 'night';
  const tiles = [...document.querySelectorAll('.tile')];
  const clamp = x => Math.max(0, Math.min(1, x)), soft = x => x * x * (3 - 2 * x);
  const ramp = (t, a, b) => soft(clamp((t - a) / (b - a)));

  const stage = document.createElement('div');
  stage.id = 'prelude';
  stage.innerHTML = '<div class="dark-sky"></div><canvas aria-hidden="true"></canvas><button type="button">건너뛰기</button>';
  const canvas = stage.querySelector('canvas');
  document.body.append(stage);
  scrollTo(0, 0);

  let raf = 0, over = false, limit = 0;
  const leave = ['keydown', 'wheel', 'touchmove'], turned = () => { if (innerWidth !== W) finish(); };
  function finish() {
    if (over) return;
    over = true;
    clearTimeout(limit);
    cancelAnimationFrame(raf);
    root.classList.add('prelude-done');
    root.classList.remove('prelude');
    root.style.removeProperty('--ui');
    for (const el of tiles) el.style.removeProperty('--on');
    stage.remove();
    canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    for (const type of leave) removeEventListener(type, finish);
    removeEventListener('resize', turned);
  }

  let seed = 7;
  const random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // ---- Reading the page ----
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = color => { probe.canvas.width = probe.canvas.height = 1; probe.fillStyle = color; probe.fillRect(0, 0, 1, 1); return [...probe.getImageData(0, 0, 1, 1).data]; };
  // Dark ink cannot glow, so it becomes starlight. Colours keep their hue.
  const glow = ([r, g, b]) => { const c = [r / 255, g / 255, b / 255]; return Math.max(...c) < .5 ? [.8, .88, 1] : c.map(v => v * .86 + .14); };

  // Three kinds of target: outlines of boxes, light fills, and ink (letters and icons).
  function read() {
    const lines = [], fills = [], dots = [], fine = Math.min(2, Math.sqrt(8e6 / (W * H)));
    const page = document.createElement('canvas'); page.width = Math.round(W * fine); page.height = Math.round(H * fine);
    const c = page.getContext('2d', { willReadFrequently: true });
    const place = (...m) => { c.setTransform(fine, 0, 0, fine, 0, 0); if (m.length) c.transform(...m); };
    const cut = (r, by) => { const x = Math.max(r.left, by.left), y = Math.max(r.top, by.top); return { left: x, top: y, width: Math.min(r.right, by.right) - x, height: Math.min(r.bottom, by.bottom) - y }; };

    function letters(node, style) {
      const range = document.createRange();
      place(); c.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`; c.fillStyle = style.color; c.textBaseline = 'alphabetic';
      if ('letterSpacing' in c) c.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
      for (const word of node.data.matchAll(/[^\s\u00a0]+/g)) {
        range.setStart(node, word.index); range.setEnd(node, word.index + word[0].length);
        const r = range.getBoundingClientRect(), m = c.measureText(word[0]);
        if (!r.width || !m.width) continue;
        place(r.width / m.width, 0, 0, 1, r.left, r.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
        c.fillText(word[0], 0, 0);
      }
    }
    function icon(svg, style) {
      const link = svg.querySelector('use')?.getAttribute('href'), from = link ? document.querySelector(link) : svg, view = from.viewBox.baseVal;
      const r = svg.getBoundingClientRect(), w = parseFloat(style.width), h = parseFloat(style.height);
      const box = view && view.width ? view : { x: 0, y: 0, width: w, height: h }, k = Math.min(w / box.width, h / box.height), a = (parseFloat(style.rotate) || 0) * Math.PI / 180;
      for (const shape of from.querySelectorAll('path,circle')) {
        const own = getComputedStyle(shape);
        if (!link && (own.opacity === '0' || own.display === 'none' || own.visibility === 'hidden')) continue;
        place(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), r.left + r.width / 2, r.top + r.height / 2);
        c.transform(k, 0, 0, k, -k * (box.x + box.width / 2), -k * (box.y + box.height / 2));
        const chain = []; for (let e = shape; e !== from; e = e.parentNode) chain.unshift(e);
        for (const e of chain) { const m = e.transform.baseVal.consolidate()?.matrix; if (m) c.transform(m.a, m.b, m.c, m.d, m.e, m.f); }
        const path = shape.tagName === 'path' ? new Path2D(shape.getAttribute('d')) : new Path2D();
        if (shape.tagName === 'circle') path.arc(shape.cx.baseVal.value, shape.cy.baseVal.value, shape.r.baseVal.value, 0, 7);
        const attr = name => shape.getAttribute(name) ?? shape.parentNode.getAttribute?.(name), stroke = attr('stroke') || (style.stroke !== 'none' && style.stroke);
        if (stroke) { c.strokeStyle = style.color; c.lineWidth = parseFloat(attr('stroke-width') || style.strokeWidth) || 1.6; c.lineCap = c.lineJoin = 'round'; c.stroke(path); }
        else { c.fillStyle = style.color; c.fill(path); }
      }
    }
    function visit(el, style, clip) {
      if (el.tagName === 'svg') return icon(el, style);
      let r = el.getBoundingClientRect();
      if (r.width < 1.2 || r.height < 1.2 || r.top > H) return;
      const tile = el.classList.contains('tile'), picture = el.tagName === 'IMG', app = picture && el.closest('.apps'), color = rgb(style.backgroundColor);
      const shown = clip ? cut(r, clip) : r, radius = Math.min(style.borderTopLeftRadius.includes('%') ? parseFloat(style.borderTopLeftRadius) / 100 * r.width : parseFloat(style.borderTopLeftRadius) || 0, shown.width / 2, shown.height / 2);
      const box = { x: shown.left, y: shown.top, w: shown.width, h: shown.height, r: radius };
      if (box.w < 1 || box.h < 1) return;
      if (tile) { lines.push({ ...box, color: [.86, .92, 1], much: 1.9, late: 0 }); fills.push({ ...box, color: [.5, .66, 1], much: .014, late: .1 }); }
      else if (app) {
        // Program icons are the only images drawn as they are. Photographs of work stay empty frames.
        try {
          probe.canvas.width = probe.canvas.height = 48; probe.drawImage(el, 0, 0, 48, 48);
          const d = probe.getImageData(0, 0, 48, 48).data, k = box.w / 48;
          for (let i = 0; i < 2304; i++) { const q = [d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255]; const x = box.x + (i % 48 + .5) * k, y = box.y + (Math.floor(i / 48) + .5) * k; if (d[i * 4 + 3] > 200 && Math.max(...q) > .42 && inside(box, x, y)) dots.push([x, y, .8, q.map(v => v * v * .72)]); }
        } catch { /* a file opened from disk: the frame alone is drawn */ }
        lines.push({ ...box, color: [.86, .92, 1], much: .9, late: .7 });
      } else if (picture) { lines.push({ ...box, color: [.9, .94, 1], much: 1, late: .45 }); fills.push({ ...box, color: [.6, .74, 1], much: box.w > 60 ? .13 : .4, late: .55 }); }
      else if (color[3] > 20) box.w < 9 ? fills.push({ ...box, color: [.7, .82, 1], much: .55, late: .6 }) : lines.push({ ...box, color: glow(color), much: 1, late: .4 });
      for (const node of el.childNodes) {
        if (node.nodeType === 3) { if (node.data.trim()) letters(node, style); }
        else if (node.nodeType === 1) {
          const inner = getComputedStyle(node);
          if (inner.display === 'none' || inner.visibility === 'hidden' || inner.opacity === '0' || node.matches('.sr,.toast,video')) continue;
          visit(node, inner, tile ? r : clip);
        }
      }
    }
    for (const el of document.querySelectorAll('.bar,.tile,.base,.credit')) { const style = getComputedStyle(el); if (style.display !== 'none') visit(el, style, null); }
    return { lines, fills, dots, ink: c.getImageData(0, 0, page.width, page.height), fine };
  }

  // A point at distance s along a rounded box.
  function edge(b, s) {
    const w = b.w - 2 * b.r, h = b.h - 2 * b.r, q = Math.PI * b.r / 2;
    const sides = [[w, v => [b.r + v, 0]], [q, v => [b.r + w + Math.sin(v / b.r) * b.r, b.r - Math.cos(v / b.r) * b.r]], [h, v => [b.w, b.r + v]], [q, v => [b.r + w + Math.cos(v / b.r) * b.r, b.r + h + Math.sin(v / b.r) * b.r]],
      [w, v => [b.r + w - v, b.h]], [q, v => [b.r - Math.sin(v / b.r) * b.r, b.r + h + Math.cos(v / b.r) * b.r]], [h, v => [0, b.r + h - v]], [q, v => [b.r - Math.cos(v / b.r) * b.r, b.r - Math.sin(v / b.r) * b.r]]];
    for (const [len, at] of sides) { if (s <= len && len) { const p = at(s); return [b.x + p[0], b.y + p[1]]; } s -= len; }
    return [b.x + b.r, b.y];
  }

  // Is a point inside the box, corners included?
  const inside = (b, x, y) => { const dx = Math.max(b.x + b.r - x, x - b.x - b.w + b.r, 0), dy = Math.max(b.y + b.r - y, y - b.y - b.h + b.r, 0); return dx * dx + dy * dy <= b.r * b.r + .01; };

  function targets() {
    const { lines, fills, dots, ink, fine } = read(), found = dots, pixels = [], data = ink.data;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 110) pixels.push(i - 3);
    const around = b => 2 * (b.w + b.h - 4 * b.r) + 2 * Math.PI * b.r;
    const wanted = lines.reduce((n, b) => n + around(b) * b.much, 0) + fills.reduce((n, b) => n + b.w * b.h * b.much, 0) + pixels.length / fine ** 2 * 2.1;
    const share = Math.min(1, 84000 / wanted);
    for (const b of lines) { const len = around(b), n = Math.round(len * b.much * share); for (let i = 0; i < n; i++) { const [x, y] = edge(b, (i + random()) / n * len), loose = b.late ? .5 : 1.3; found.push([x + (random() + random() - 1) * loose, y + (random() + random() - 1) * loose, b.late, b.color]); } }
    for (const b of fills) { const n = Math.round(b.w * b.h * b.much * share); for (let i = 0; i < n; i++) { const x = b.x + random() * b.w, y = b.y + random() * b.h; if (inside(b, x, y)) found.push([x, y, b.late, b.color]); } }
    const n = Math.round(pixels.length / fine ** 2 * 2.1 * share), wide = ink.width;
    for (let i = 0; i < n; i++) { const p = pixels[Math.floor((i + random()) / n * pixels.length)], at = p / 4; found.push([(at % wide + random()) / fine, (Math.floor(at / wide) + random()) / fine, 1, glow([data[p], data[p + 1], data[p + 2]])]); }
    for (let i = 0, m = Math.round(found.length * .07); i < m; i++) found.push([random() * W, random() ** 1.5 * H * .56, -1, random() > .9 ? [1, .85, .68] : [.82, .9, 1]]);
    return found;
  }

  // ---- Drawing ----
  function dust() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const found = targets(), reach = Math.hypot(W, H) / 2, data = new Float32Array(found.length * 12);
    found.forEach(([x, y, late, color], i) => data.set([random(), random(), random(), random(), x, y, late, Math.hypot(x - W / 2, y - H / 2) / reach, ...color, 0], i * 12));
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, `
      layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 c;
      uniform vec2 size; uniform float t, ratio, unit; out vec4 tone;
      float ease(float x){x=clamp(x,0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
      mat2 rot(float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c);}
      void main(){
        bool star=b.z<0.;
        float near=pow(a.z,6.), late=star?.3:b.z;
        // A slow galaxy with two arms, seen at a slant.
        vec2 mid=size*.5, loose=(a.xy-.5)*size*(1.15+.5*a.z);
        if(a.w<.78){float far=pow(a.x,.72), turn=floor(a.y*2.)*3.14159+far*4.4+(fract(a.y*2.)-.5)*(.5+1.5*fract(a.y*37.))*1.5;
          loose=rot(-.32)*(vec2(cos(turn),sin(turn)*.52)*far*length(size)*.48+(vec2(fract(a.y*91.),fract(a.x*77.))-.5)*unit*70.);}
        loose+=vec2(sin(t*.9+a.w*40.),cos(t*.8+a.x*50.))*unit*(6.+22.*near);
        // Cards first, then their buttons and frames, then the letters. The middle of the page leads.
        float from=.34+late*.5+b.w*.2+fract(a.w*13.)*.16, g=ease((t-from)/.8), back=1.-g, fly=smoothstep(0.,.35,back);
        vec2 q=rot(-1.5*back*back-(1.-t)*.35*back)*mix(loose,b.xy-mid,g);
        q+=normalize(loose+.01)*sin(3.1416*g)*unit*40.*(a.y-.5);
        gl_PointSize=min(max(unit*(1.02+a.x*.5*fly+fly*near*15.),1.02)*2.3*ratio,90.);
        float light=smoothstep(-.12,.22,t-a.w*.12)*mix(.74,late>.9?.8:.62,g)/(1.+near*fly*22.);
        light*=1.+1.3*smoothstep(.97,1.,g)*(1.-smoothstep(from+.72,from+1.05,t));
        light*=star?(1.-smoothstep(2.45,2.95,t))*(.6+.4*sin(t*7.+a.x*60.)):1.-smoothstep(2.18,2.62,t+a.w*.08);
        tone=vec4(mix(mix(vec3(.62,.76,1.),vec3(1.),a.y),c.rgb,g)*light,near*fly);
        q=(q+mid)/size*2.-1.; gl_Position=vec4(q.x,-q.y,0,1);
      }`], [gl.FRAGMENT_SHADER, `
      in vec4 tone; out vec4 o;
      void main(){float r=length(gl_PointCoord-.5)*2.;float spot=exp(-r*r*4.5)-.011, disc=smoothstep(1.,.82,r)*.62;o=vec4(tone.rgb*max(0.,mix(spot,disc,tone.a)),0.);}`]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\nprecision highp float;' + code); gl.compileShader(s); gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    for (const i of [0, 1, 2]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16); }
    const u = name => gl.getUniformLocation(program, name), now = u('t');
    gl.uniform2f(u('size'), W, H); gl.uniform1f(u('ratio'), ratio); gl.uniform1f(u('unit'), Math.max(.72, Math.min(W / 1440, H / 900) || 1));
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    return t => {
      gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(now, t); gl.drawArrays(gl.POINTS, 0, found.length);
      // By day the sky stays dark until the dust has landed; white dust would vanish on blue.
      stage.style.setProperty('--veil-on', 1 - (night ? ramp(t, .95, 2.1) : ramp(t, 1.7, 2.55)));
      tiles.forEach((el, i) => el.style.setProperty('--on', ramp(t, 2.02 + i * .02, 2.48 + i * .02)));
      root.style.setProperty('--ui', ramp(t, 2.1, 2.6)); stage.style.setProperty('--skip', 1 - ramp(t, 1.35, 1.6));
    };
  }

  async function begin() {
    stage.addEventListener('click', finish);
    canvas.addEventListener('webglcontextlost', finish);
    for (const type of leave) addEventListener(type, finish, { passive: true });
    addEventListener('resize', turned);
    // Letters can only be traced once their font and icons are here.
    const ready = [document.fonts.ready, ...[...document.querySelectorAll('.apps img')].map(i => i.decode().catch(() => {}))];
    await Promise.race([Promise.all(ready), new Promise(r => setTimeout(r, 1500))]);
    if (over) return;
    let draw;
    try { draw = dust(); } catch (e) { console.warn(e); }
    if (!draw) return finish();
    limit = setTimeout(finish, 7000);
    let t = 0, last = 0, slow = 0;
    raf = requestAnimationFrame(function step(now) {
      if (over) return;
      const gap = last ? now - last : 0; last = now;
      t += Math.min(gap, 50) / 1000;
      // A device that cannot keep up goes straight to the page.
      slow = gap > 70 ? slow + 1 : Math.max(0, slow - .25);
      if (t >= LENGTH || slow > 10) return finish();
      draw(t);
      raf = requestAnimationFrame(step);
    });
  }
  begin();
})();
// #intro replays the opening.
addEventListener('hashchange', () => { if (location.hash === '#intro') location.reload(); });
