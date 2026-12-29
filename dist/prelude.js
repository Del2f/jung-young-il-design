// The opening of the home screen: one day in three seconds. The sun rises behind the hill, its light
// brings out the cards, and it lands in the day and night switch. At night the switch then flips.
// The sky, the sun and its light are drawn in code over the page's own background.
(() => {
  'use strict';
  const root = document.documentElement;
  if (!root.classList.contains('prelude')) return;
  const LENGTH = 3, LAND = 1.98;
  const W = innerWidth, H = innerHeight, night = root.dataset.theme === 'night';
  const unit = Math.max(.62, Math.min(1.6, Math.min(W / 1440, H / 900) * (W < 800 ? 2 : 1)));
  const tiles = [...document.querySelectorAll('.tile')], toggle = document.querySelector('.theme'), knob = toggle.querySelector('i');
  const sky = document.querySelector('.sky'), hill = sky.querySelector('.day img');
  const clamp = x => Math.max(0, Math.min(1, x)), mix = (a, b, k) => a + (b - a) * k;
  const ramp = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const settle = (t, a, b) => 1 - (1 - clamp((t - a) / (b - a))) ** 4;

  const stage = document.createElement('div');
  stage.id = 'prelude';
  stage.innerHTML = '<i></i><button type="button">건너뛰기</button>';
  const sun = stage.querySelector('i'), canvas = document.createElement('canvas');
  canvas.className = 'dawn';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(stage);
  sky.append(canvas);
  scrollTo(0, 0);
  const show = to => { root.dataset.theme = to; toggle.setAttribute('aria-checked', String(to === 'night')); };

  let raf = 0, over = false, limit = 0;
  const leave = ['keydown', 'wheel', 'touchmove'], turned = () => { if (innerWidth !== W) finish(); };
  function finish() {
    if (over) return;
    over = true;
    clearTimeout(limit);
    cancelAnimationFrame(raf);
    show(night ? 'night' : 'day');
    root.classList.add('prelude-done');
    root.classList.remove('prelude');
    for (const name of ['--ui', '--sky', '--pic', '--knob']) root.style.removeProperty(name);
    for (const el of tiles) for (const name of ['--on', '--ink', 'transform', 'box-shadow']) el.style.removeProperty(name);
    toggle.style.removeProperty('scale');
    stage.remove(); canvas.remove();
    canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    for (const type of leave) removeEventListener(type, finish);
    removeEventListener('resize', turned);
  }

  // ---- The hill ----
  // Where the sky ends, column by column, as a share of the picture's height.
  const COLUMNS = 640;
  function skyline() {
    const c = document.createElement('canvas'), rows = 720;
    c.width = COLUMNS; c.height = rows;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(hill, 0, 0, COLUMNS, rows);
    const d = x.getImageData(0, 0, COLUMNS, rows).data, line = new Float32Array(COLUMNS);
    for (let i = 0; i < COLUMNS; i++) {
      let y = Math.round(rows * .2);
      for (; y < rows - 1; y++) { const p = (y * COLUMNS + i) * 4; if (d[p + 2] < d[p + 1] * 1.01 || d[p + 2] < 150) break; }
      line[i] = y / rows;
    }
    // One odd column must not leave a notch.
    const calm = line.map((_, i) => { const near = [...line.slice(Math.max(0, i - 2), i + 3)].sort((a, b) => a - b); return near[near.length >> 1]; });
    // Rows are whole numbers, so the steps between them are averaged into a slope.
    return calm.map((_, i) => { const near = calm.slice(Math.max(0, i - 5), i + 6); return near.reduce((a, b) => a + b) / near.length; });
  }

  const frag = `#version 300 es
    precision highp float;
    uniform sampler2D photo, ridge; uniform vec2 size, from, span, sun; uniform float t, unit, ratio, day, glow, radius;
    out vec4 o;
    float edge(float x){float i=clamp((x-from.x)/span.x,0.,.9999)*${COLUMNS}.-.5;float a=floor(i);
      return from.y+span.y*mix(texelFetch(ridge,ivec2(max(a,0.),0),0).r,texelFetch(ridge,ivec2(min(a+1.,${COLUMNS - 1}.),0),0).r,i-a);}
    float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float noise(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(hash(vec2(i,3.)),hash(vec2(i+1.,3.)),f);}
    void main(){
      vec2 p=vec2(gl_FragCoord.x,size.y*ratio-gl_FragCoord.y)/ratio;
      vec3 photo_=texture(photo,(p-from)/span).rgb;
      float line=edge(p.x), land=smoothstep(-1.,1.2,p.y-line);
      // Slivers of bright sky just under the measured line still belong to the sky.
      land*=1.-smoothstep(.38,.5,photo_.b)*smoothstep(.02,.08,photo_.b-photo_.r)*smoothstep(12.,6.,p.y-line);
      vec2 d=p-sun; float far=length(d), wide=size.y, angle=atan(d.y,d.x);
      // Dawn: warm at the horizon near the sun, violet above it, deep blue at the top.
      float up=clamp((line-p.y)/wide,0.,1.), side=exp(-pow(d.x/(size.x*.5+wide*.12),2.));
      vec3 dawn=mix(vec3(1.,.47,.17),vec3(.93,.38,.36),smoothstep(0.,.13,up));
      dawn=mix(dawn,vec3(.38,.27,.55),smoothstep(.06,.3,up)); dawn=mix(dawn,vec3(.07,.11,.28),smoothstep(.2,.62,up));
      dawn*=mix(.22,1.,side)*mix(1.,.72,smoothstep(0.,.5,up));
      float wake=smoothstep(-.12,.85,t);
      vec3 above=mix(dawn*wake*wake,photo_,day);
      // The hill starts as a silhouette; low light picks out its folds before the whole slope is lit.
      float lum=dot(photo_,vec3(.3,.59,.11)), depth=max(p.y-line,0.);
      vec3 low=photo_*vec3(1.5,.9,.52)*pow(lum*1.5,1.3)*exp(-far/(wide*.62))*2.3*glow+photo_*vec3(.10,.12,.22)*wake;
      vec3 below=mix(low,photo_,smoothstep(.1,1.,day));
      vec3 c=mix(above,below,land);
      // Light spilling over the ridge: how much open sky lies between this point and the sun.
      float open=0., shake=hash(gl_FragCoord.xy);
      for(int i=0;i<22;i++){vec2 q=mix(p,sun,(float(i)+shake)/22.);open+=smoothstep(4.,-4.,q.y-edge(q.x));}
      open/=22.;
      float rays=.62+.38*noise(angle*13.+t*.5)*noise(angle*29.-t*.7)*2.;
      float seen=smoothstep(radius*.9,-radius*.9,sun.y-edge(sun.x));
      vec3 warm=mix(vec3(1.,.5,.2),vec3(1.,.93,.82),smoothstep(.15,.9,day));
      float halo=exp(-far/(wide*.055))*.95+exp(-far/(wide*.17))*.5+exp(-far/(wide*.42))*.24;
      vec3 light=warm*halo*glow*mix(1.,open*mix(rays,.8,land*smoothstep(radius*3.,radius*1.2,far))*1.25,mix(.35,1.,land))*mix(.45,1.,seen);
      // The rim of the hill catches the sun first.
      light+=vec3(1.,.62,.3)*exp(-depth/(unit*5.))*land*(.25+lum*1.6)*exp(-abs(d.x)/(size.x*.15))*glow*.85*(1.-day);
      // A short sparkle while the sun clears the edge.
      float peek=seen*(1.-smoothstep(.55,1.,seen)*.72)*(1.-smoothstep(.0,.55,day));
      float star=pow(abs(cos(angle*3.+.5)),90.)*exp(-far/(wide*.13))+pow(abs(cos(angle*3.+1.55)),160.)*exp(-far/(wide*.08))*.6;
      light+=vec3(1.,.82,.6)*star*peek*glow*(1.-land);
      light+=vec3(5.,4.6,4.)*(smoothstep(radius*1.1,radius*.9,far)+.16*exp(-max(far-radius,0.)/(radius*.32)))*(1.-land);
      c=1.-(1.-clamp(c,0.,1.))*exp(-light*1.35);
      c*=smoothstep(0.,.3,t);
      o=vec4(c+(shake-.5)/255.,1.);
    }`;

  function dawn() {
    const box = sky.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(3.2e6 / (box.width * box.height)));
    canvas.width = Math.round(box.width * ratio); canvas.height = Math.round(box.height * ratio);
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const k = Math.max(box.width / hill.naturalWidth, box.height / hill.naturalHeight), span = [hill.naturalWidth * k, hill.naturalHeight * k], from = [box.width - span[0], box.height - span[1]];
    const line = skyline(), ridge = x => from[1] + span[1] * line[Math.max(0, Math.min(COLUMNS - 1, Math.round((x - from[0]) / span[0] * COLUMNS)))];
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0,1);}'], [gl.FRAGMENT_SHADER, frag]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const u = name => gl.getUniformLocation(program, name), at = Object.fromEntries(['t', 'sun', 'day', 'glow', 'radius'].map(n => [n, u(n)]));
    const texture = (slot, filter, put) => { gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); put(); for (const [name, v] of [['MIN_FILTER', filter], ['MAG_FILTER', filter], ['WRAP_S', gl.CLAMP_TO_EDGE], ['WRAP_T', gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + name], v); };
    texture(0, gl.LINEAR, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, hill));
    texture(1, gl.NEAREST, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, COLUMNS, 1, 0, gl.RED, gl.FLOAT, line));
    gl.uniform1i(u('photo'), 0); gl.uniform1i(u('ridge'), 1);
    gl.uniform2f(u('size'), box.width, box.height); gl.uniform2f(u('from'), ...from); gl.uniform2f(u('span'), ...span);
    gl.uniform1f(u('unit'), unit); gl.uniform1f(u('ratio'), ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);

    // The sun climbs from behind the ridge, bends over the page and comes down on the switch.
    const nest = knob.getBoundingClientRect(), small = nest.width / 2, big = unit * 54;
    const rise = W * .6, foot = ridge(rise - box.left) + box.top + big * 1.15;
    const path = [[rise, foot], [rise + W * .02, mix(foot, 0, .72)], [W * .43, -H * .012], [nest.left + small, nest.top + small]];
    const along = v => [0, 1].map(i => (1 - v) ** 3 * path[0][i] + 3 * (1 - v) ** 2 * v * path[1][i] + 3 * (1 - v) * v * v * path[2][i] + v ** 3 * path[3][i]);
    const pace = t => { const x = clamp((t - .12) / (LAND - .12)); return .24 * x + .76 * x ** 3 * (x * (x * 6 - 15) + 10); };
    const spots = tiles.map(el => { const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return { x, y, from: 1.16 + Math.hypot(x - rise, (y - H * .5) * 1.1) / Math.hypot(W, H) * .62 }; });
    let flipped = false, frame = 0;
    gl.uniform1f(at.t, 0); gl.uniform2f(at.sun, rise, foot); gl.uniform1f(at.radius, big); gl.drawArrays(gl.TRIANGLES, 0, 3);

    return t => {
      const [x, y] = along(pace(t)), size = mix(big, small, ramp(t, 1, LAND - .06)), day = ramp(t, .72, 1.72);
      gl.uniform1f(at.t, t); gl.uniform2f(at.sun, x - box.left, y - box.top); gl.uniform1f(at.day, day);
      gl.uniform1f(at.glow, ramp(t, .08, .7) * mix(1, .42, ramp(t, 1.05, 1.7)) * (1 - ramp(t, 1.72, 2.06)));
      gl.uniform1f(at.radius, size);
      if (t < 2.12) gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = 1 - ramp(t, 2, 2.1);
      root.style.setProperty('--sky', 1);
      // Once clear of the hill the sun passes in front of the page.
      const landed = t >= LAND;
      sun.style.cssText = `width:${size * 2}px;height:${size * 2}px;transform:translate(${x - size}px,${y - size}px);opacity:${landed ? 0 : ramp(t, .98, 1.12)};box-shadow:0 0 ${size * 1.1}px ${size * .3}px rgba(255,238,208,${.6 * (1 - ramp(t, 1.7, LAND))})`;
      root.style.setProperty('--knob', landed ? 1 : 0);
      toggle.style.scale = 1 + .07 * Math.sin(Math.PI * clamp((t - LAND) / .3));
      if (night && !flipped && t >= LAND + .14) { flipped = true; show('night'); }
      frame++;
      tiles.forEach((el, i) => {
        const s = spots[i], g = settle(t, s.from, s.from + .8), away = Math.hypot(x - s.x, y - s.y) || 1, dx = (x - s.x) / away, dy = (y - s.y) / away;
        const lit = ramp(t, s.from, s.from + .25) * (1 - ramp(t, 1.85, 2.5));
        el.style.setProperty('--on', ramp(t, s.from, s.from + .3)); el.style.setProperty('--ink', ramp(t, s.from + .2, s.from + .55));
        el.style.transform = g < 1 ? `translateY(${(1 - g) * unit * 46}px) scale(${mix(.955, 1, g)})` : 'none';
        // Shadows are the costly part, so each card's is redrawn every third frame.
        if (lit && (frame + i) % 3) return;
        el.style.boxShadow = lit ? `inset ${-dx * 2}px ${-dy * 2}px ${unit * 1.5}px rgba(255,244,226,${.95 * lit}),inset ${-dx * 16 * unit}px ${-dy * 16 * unit}px ${unit * 34}px rgba(255,226,180,${.34 * lit}),${-dx * 26 * unit}px ${-dy * 30 * unit}px ${unit * 54}px rgba(10,18,30,${.36 * lit})` : 'none';
      });
      root.style.setProperty('--ui', ramp(t, 1.5, 1.92)); root.style.setProperty('--pic', ramp(t, 2.1, 2.55));
      stage.style.setProperty('--skip', 1 - ramp(t, 1.2, 1.45));
    };
  }

  async function begin() {
    stage.addEventListener('click', finish);
    canvas.addEventListener('webglcontextlost', finish);
    for (const type of leave) addEventListener(type, finish, { passive: true });
    addEventListener('resize', turned);
    show('day');
    await Promise.race([Promise.all([document.fonts.ready, hill.decode()]).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    if (over) return;
    let draw;
    try { if (hill.complete && hill.naturalWidth) draw = dawn(); } catch (e) { console.warn(e); }
    if (!draw) return finish();
    limit = setTimeout(finish, 7000);
    // While the screen is still black, everything is painted once, almost invisibly, so nothing stutters later.
    for (const name of ['--ui', '--pic']) root.style.setProperty(name, .004);
    for (const el of tiles) for (const name of ['--on', '--ink']) el.style.setProperty(name, .004);
    let t = 0, last = 0, slow = 0, warm = 6;
    raf = requestAnimationFrame(function step(now) {
      if (over) return;
      const gap = last ? now - last : 0; last = now;
      if (warm) { warm--; raf = requestAnimationFrame(step); return; }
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
