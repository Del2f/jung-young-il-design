// Galaxy: a river of stars on a black page. Tens of thousands of grains follow one tilted arc,
// near and wide on the left, far and narrow on the right, over a faint haze with dark dust lanes.
// It opens with a leap at the speed of light that brakes in front of the river.
window.galaxy = canvas => {
  'use strict';
  const COMMON = `
uniform vec2 size, mid; uniform float angle, span, bend, girth, flow, open, age, seen; uniform vec4 leap; uniform vec4 deck, title;
float wide(float x){ return span*girth*mix(1.5,.5,clamp(x+.5,0.,1.)); }
float rise(float x){ return bend*span*x*x; }
float core(float x){ float d=(x-mix(.1,.2,open))/.17; return exp(-d*d); }
float ends(float x){ return smoothstep(-.5,-.4,x)*(1.-smoothstep(.36,.5,x)); }
float quiet(vec2 h){
  vec2 m=max(deck.xy-h,h-deck.zw), n=max(title.xy-h,h-title.zw);
  return mix(mix(mix(1.,.34,seen),1.,smoothstep(-70.,60.,length(max(n,0.))+min(max(n.x,n.y),0.))),mix(.62,1.,smoothstep(-30.,34.,max(m.x,m.y))),open);
}`;
  const STAR = `#version 300 es
precision highp float;
layout(location=0) in vec2 q; layout(location=1) in vec4 a; layout(location=2) in vec4 b;
uniform vec2 look; uniform vec3 hand; uniform float unit, time; uniform vec4 calm[9];
out vec2 p; flat out vec3 tint; flat out float r, kind; flat out vec2 tail;
${COMMON}
void main(){
  // a: place along, place across, kind (0 grain, 1 far star, 2 bright star, 3 flare, 4 a star flown past), size. b: three chances and a hue.
  kind=a.z; float near=1., x, al=1.; vec2 h; tail=vec2(0.);
  if(kind==4.){
    // The stars flown past on the way here. leap: road covered now and a moment ago, then the river's distance now and a moment ago.
    if(age>3.6){ gl_Position=vec4(9.); return; }
    float z=fract(b.z-leap.x), z0=min(z+leap.x-leap.y,1.), run=smoothstep(.0,.06,leap.x-leap.y); vec2 way=vec2(cos(a.x*6.2832),sin(a.x*6.2832))*mix(.018,.75,pow(a.y,.75))*length(size)*.5;
    h=way/max(z,.03); tail=way/z0-h; float l=length(tail); tail*=min(1.,length(size)*.6/max(l,1.));
    al=smoothstep(1.,.72,z)*smoothstep(0.,.5,age+b.x*.3)*(1.-smoothstep(2.25,3.3,age+b.y*.5))*(.22+.78*b.y*b.y)*mix(.75,1.15,run);
    tint=mix(vec3(.80,.90,1.),b.w<.7?vec3(.42,.68,1.):vec3(1.,.80,.62),.35+.4*run)*al;
    r=a.w*unit*mix(1.,.55+.5/max(z,.22),.8);
    float w=r+1.5, len=length(tail); vec2 u=len>.5?tail/len:vec2(1.,0.); p=u*mix(-w,len+w,q.x)+vec2(-u.y,u.x)*(q.y*2.-1.)*w; vec2 at=h+p;
    gl_Position=al<.006?vec4(9.):vec4(at.x/size.x*2.,-at.y/size.y*2.,0.,1.); return;
  }
  if(kind==1.){ x=0.; h=(vec2(a.x,a.y)-.5)*size*1.06; h+=look*(8.+b.x*14.)*unit; al=.2+.7*b.y*b.y; }
  else {
    float pace=kind==0.?1.:1.+b.x*.5; x=kind==3.?a.x-.5+.02*sin(time*.05):fract(a.x+flow*pace)-.5; near=mix(1.22,.66,x+.5);
    vec2 d=vec2(cos(angle),sin(angle)), n=vec2(-d.y,d.x);
    float v=a.y+.035*sin(time*.22+b.x*40.)*b.y;
    h=mid+d*x*span+n*(rise(x)+v*wide(x));
    h+=look*(16.+40.*b.z)*near*unit;
    al*=ends(x)*(kind==0.?mix(.34,1.,b.y)*(.8+.9*core(x)):1.);
  }
  al*=.74+.26*sin(time*(.5+2.2*b.x)+b.y*60.);
  vec2 e=h-hand.xy; float l=length(e); h+=e/max(l,1.)*hand.z*30.*unit*near*exp(-l*l/16000.);
  if(age<6.){
    // Coming out of the leap, the river rushes up from the vanishing point and brakes hard into place.
    float deep=kind==1.?.12+.3*b.z:.25+2.1*b.z*b.z; vec2 end=h; h=end/(1.+leap.z*deep); if(kind<2.) tail=(end/(1.+leap.w*deep)-h)*1.15;
    al*=kind==3.?smoothstep(2.7,3.5,age):smoothstep(2.12,2.5,age+b.x*.12)*(1.+1.1*exp(-pow((age-2.65)/.4,2.)));
    al/=1.+length(tail)/(38.*unit); al*=pow(1./(1.+leap.z*.8),kind==1.?.2:1.35); near*=mix(1.,.6,clamp(leap.z*.3,0.,1.));
  }
  al*=kind==3.?1.:quiet(h);
  for(int i=0;i<9;i++){ vec4 k=calm[i]; vec2 n=max(k.xy-h,h-k.zw); al*=mix(.12,1.,smoothstep(-6.,60.,length(max(n,0.))+min(max(n.x,n.y),0.))); }
  vec3 blue=vec3(.30,.60,1.), pale=vec3(.80,.90,1.), warm=vec3(1.,.70,.44);
  tint=b.w<.56?mix(blue,pale,b.w/.56*.75):b.w<.86?pale:warm;
  if(kind==0.) tint=mix(tint,vec3(1.,.88,.74),core(x)*.42);
  if(kind==2.) tint=b.w<.68?vec3(1.,.66,.40):vec3(.46,.72,1.);
  float grain=a.w*near*unit; r=max(grain,.62); if(kind<2.) al*=min(1.,grain*grain/.38);
  float reach=kind<2.?r+1.4:kind==2.?r*11.:a.w*unit;
  float len=length(tail); vec2 u=len>.5?tail/len:vec2(1.,0.); p=u*mix(-reach,len+reach,q.x)+vec2(-u.y,u.x)*(q.y*2.-1.)*reach; if(kind==3.) r=reach; tint*=al; vec2 at=h+p;
  gl_Position=al<.006?vec4(9.):vec4(at.x/size.x*2.,-at.y/size.y*2.,0.,1.);
}`;
  const LIGHT = `#version 300 es
precision highp float; in vec2 p; flat in vec3 tint; flat in float r, kind; flat in vec2 tail; out vec4 c;
void main(){
  float d=length(p), g=1.; vec3 o, hue=tint;
  if(dot(tail,tail)>.25){ float k=clamp(dot(p,tail)/dot(tail,tail),0.,1.); d=length(p-tail*k); g=pow(1.-k,1.3); hue=mix(tint,tint*vec3(.35,.62,1.25),k); }
  if(kind<2.||kind==4.) o=hue*g*(1.-smoothstep(r-.7,r+.9,d));
  else if(kind==2.){ float k=d/r, fade=max(0.,1.-k/11.); o=mix(tint,vec3(1.)*max(tint.r,tint.b),.75)*(1.-smoothstep(.3,.95,k))+tint*fade*fade*(1.05/(1.+k*k*.42)); }
  else { vec2 n=p/r; float k=length(n), fade=pow(max(0.,1.-k),2.), s=exp(-n.y*n.y*30000.)*pow(max(0.,1.-abs(n.x)),4.)+exp(-n.x*n.x*30000.)*pow(max(0.,1.-abs(n.y)),3.);
    float level=max(tint.r,tint.b); o=level*(vec3(1.)*exp(-k*k*2600.)+vec3(.32,.56,1.)*fade*.2/(1.+k*k*60.)+vec3(.62,.80,1.)*s*.75+vec3(1.,.82,.62)*exp(-k*k*420.)*.5); }
  c=vec4(o,1.);
}`;
  const PANE = `#version 300 es
layout(location=0) in vec2 q; void main(){ gl_Position=vec4(q*2.-1.,0.,1.); }`;
  const HAZE = `#version 300 es
precision highp float; uniform sampler2D cloud; uniform float dots, veil, rush, burst; uniform vec2 look2; out vec4 c;
${COMMON}
float hash(vec2 v){ return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 h=vec2(gl_FragCoord.x/dots-size.x*.5,size.y*.5-gl_FragCoord.y/dots)-look2, raw=h, d=vec2(cos(angle),sin(angle)), n=vec2(-d.y,d.x), e=h*(1.+leap.z)-mid;
  float x=dot(e,d)/span, y=dot(e,n)-rise(x), v=y/wide(x), g=core(x);
  float k=texture(cloud,vec2(x+.5-flow,v*.5+.5)).r*step(abs(v),1.)*step(abs(x),.5), lit=ends(x)*veil;
  vec3 o=(mix(vec3(.05,.15,.36),vec3(.52,.44,.44),g*.85)*k*(.42+.72*g)+vec3(.008,.026,.062)*exp(-v*v*.55)*(.6+g))*lit*quiet(h);
  if(age<6.){
    float l=length(raw)/length(size), a=atan(raw.y,raw.x), ray=.5+.5*sin(a*23.+sin(a*7.)*3.)*sin(a*41.+1.7);
    o+=rush*(vec3(.72,.84,1.)*exp(-l*l*5200.)*.8+vec3(.20,.36,.80)*exp(-l*16.)*.34*(.45+.9*ray)+vec3(.05,.11,.28)*exp(-l*4.5)*.5);
    o+=burst*(vec3(.85,.93,1.)*exp(-l*l*420.)+vec3(.16,.30,.66)*exp(-l*5.5)*.42+vec3(.45,.66,1.)*exp(-abs(raw.y)/(size.y*.006))*exp(-abs(raw.x)/(size.x*.26))*.8);
  }
  c=vec4(max(o+(hash(gl_FragCoord.xy)-.5)/200.,0.),1.);
}`;
  const clamp = x => Math.max(0, Math.min(1, x)), mix = (a, b, k) => a + (b - a) * k, ease = x => x * x * (3 - 2 * x);
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false }); if (!gl) return null;
  const build = (...parts) => { const o = gl.createProgram(); parts.forEach((s, i) => { const x = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(o, x); }); gl.linkProgram(o); const seen = {}; return { o, u: n => seen[n] ??= gl.getUniformLocation(o, n) }; };
  const stars = build(STAR, LIGHT), haze = build(PANE, HAZE), both = f => [haze, stars].forEach(s => { gl.useProgram(s.o); f(s.u); });
  let seed = 29; const R = () => { seed = seed + 0x6D2B79F5 | 0; let v = Math.imul(seed ^ seed >>> 15, 1 | seed); v = v + Math.imul(v ^ v >>> 7, 61 | v) ^ v; return ((v ^ v >>> 14) >>> 0) / 4294967296; };

  // ---- The cloud: noise that repeats along the river, thinned by dark lanes. Grains gather where it is thick. ----
  const cw = 768, ch = 160, grid = Float32Array.from({ length: 65536 }, R), cloud = new Uint8Array(cw * ch);
  const noise = (x, y, p, s) => { const i = Math.floor(x), j = Math.floor(y), fx = ease(x - i), fy = ease(y - j), g = (a, b) => grid[(((a % p) + p) % p + (b & 63) * 256 + s * 7919) & 65535]; return mix(mix(g(i, j), g(i + 1, j), fx), mix(g(i, j + 1), g(i + 1, j + 1), fx), fy); };
  const fbm = (x, y, p, s) => { let v = 0, a = .5; for (let o = 0; o < 5; o++) { v += a * noise(x, y, p, s + o); x *= 2; y *= 2; p *= 2; a *= .5; } return v; };
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) {
    const x = i / cw, v = j / (ch - 1) * 2 - 1, w = fbm(x * 8, v * 1.6 + 9, 8, 3) - .5, n = fbm(x * 12, v * 2.4 + w * 2.2 + 20, 12, 1), l = v - .08 - (fbm(x * 6, 3, 6, 7) - .5) * .9 - w * .35;
    const lane = Math.exp(-l * l * 46) * clamp(fbm(x * 9, v * 3 + 40, 9, 11) * 3.4 - .95), side = Math.exp(-(v * v) * 4.2) * (1 - v * v);
    cloud[j * cw + i] = 255 * clamp(side * (.12 + 1.75 * clamp(n * 1.7 - .42)) * (1 - .86 * lane));
  }
  const thick = (x, v) => cloud[Math.min(ch - 1, (v * .5 + .5) * ch | 0) * cw + Math.min(cw - 1, x * cw | 0)] / 255;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, cw, ch, 0, gl.RED, gl.UNSIGNED_BYTE, cloud);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);

  const small = innerWidth < 800, grains = small ? 30000 : 84000, far = small ? 420 : 1100, bright = small ? 60 : 130, rushers = small ? 1300 : 3600, N = grains + far + bright + 1 + rushers, data = new Float32Array(N * 8);
  for (let i = 0; i < N; i++) {
    const kind = i < grains ? 0 : i < grains + far ? 1 : i < grains + far + bright ? 2 : i === grains + far + bright ? 3 : 4; let x = R(), v = R(), s = .42 + R() ** 7 * 1.35;
    if (!kind) { do { x = R(); v = R() * 2 - 1; } while (R() > thick(x, v) * 1.1 + .035 * (1 - v * v)); if (R() < .012) s = 1.6 + R() * .9; }
    if (kind === 1) s = .45 + R() ** 6 * 1.2;
    if (kind === 2) { v = (R() + R() + R() - 1.5) * 1.25; s = 1.2 + R() ** 2.4 * 3.4; }
    if (kind === 3) { x = .715; v = -.7; s = 360; }
    if (kind === 4) s = .55 + R() ** 4 * 1.1;
    data.set([x, v, kind, s, R(), R(), R(), kind === 2 ? .3 + R() * .7 : R()], i * 8);
  }
  gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const n of [1, 2]) { gl.enableVertexAttribArray(n); gl.vertexAttribPointer(n, 4, gl.FLOAT, false, 32, (n - 1) * 16); gl.vertexAttribDivisor(n, 1); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 1);

  let W = 1, H = 1, unit = 1, flow = 0, time = 0, age = 0, clock = 0, px = 0, py = 0, hx = 0, hy = 0, hz = 0;
  // The leap: a breath of stillness, a hard pull, full speed, then the brakes at 2.3 s.
  const speed = a => .012 + 1.55 * ease(clamp((a - .45) / 1.15)) ** 2.4 * (a < 2.2 ? 1 : Math.exp(-(a - 2.2) * 7)), road = [0]; for (let i = 1; i <= 1600; i++) road[i] = road[i - 1] + speed(i / 240) / 240;
  const covered = a => { const i = clamp(a / 6.6) * 1580, j = i | 0; return mix(road[j], road[j + 1], i - j); }, away = a => 11 * Math.exp(-Math.max(a - 2.1, 0) * 2.9) * (1 - ease(clamp((a - 4) / 1.7)));
  const step = (a, b, x) => ease(clamp((x - a) / (b - a)));
  const LAST = 6.2;
  // The leap plays fast: [seconds on the clock, moment of the leap]. Full speed at once, braking at 0.45 s, all still by 1.6 s.
  const PACE = [[0, .8], [.45, 2.2], [.85, 3.3], [1.25, 4.6], [1.6, LAST]];
  const moment = c => { const i = PACE.findIndex(p => c < p[0]); if (i < 0) return LAST; const [a, x] = PACE[i - 1], [b, y] = PACE[i]; return mix(x, y, (c - a) / (b - a)); };
  age = moment(0);
  return {
    skip() { clock = age = LAST; },
    // How far the name and the small print have come in, for the page to follow.
    get cue() { return { name: step(2.4, 2.95, age), scale: 1 / (1 + 1.5 * Math.exp(-Math.max(age - 2.3, 0) * 4.2) * (1 - step(3.6, 5, age))), print: step(3.6, 4.6, age), done: age >= LAST }; },
    place(s) {
      W = s.W; H = s.H; canvas.width = W * s.quality; canvas.height = H * s.quality; gl.viewport(0, 0, canvas.width, canvas.height); unit = Math.max(Math.min(W / 1920, H / 1080), H / 1080 * .62);
      const calm = new Float32Array(36).fill(-9e4); s.calm.forEach((r, i) => calm.set(r, i * 4));
      both(u => { gl.uniform2f(u('size'), W, H); gl.uniform4fv(u('deck'), s.deck); gl.uniform4fv(u('title'), s.title); });
      gl.uniform4fv(stars.u('calm'), calm); gl.uniform1f(stars.u('unit'), unit); gl.useProgram(haze.o); gl.uniform1f(haze.u('dots'), canvas.width / W);
    },
    draw({ dt, t, way, still, tx, ty, hot }) {
      const open = ease(clamp(t / 1.9)), burst = way ? Math.sin(Math.PI * clamp(t / 1.9)) : 0, f = 1 - Math.exp(-dt * 3), q = 1 - Math.exp(-dt * 9), tall = W < H ? 1 : 0;
      time += dt; clock = still || t >= 2 ? LAST : Math.min(LAST, clock + dt * (t ? 4 : 1)); age = moment(clock); flow += dt * (.0042 + .034 * burst); px += ((still ? 0 : tx / W) - px) * f; py += ((still ? 0 : ty / H) - py) * f;
      if (hz < .02) { hx = tx; hy = ty; } hx += (tx - hx) * q; hy += (ty - hy) * q; hz += ((still ? 0 : hot) - hz) * f;
      const span = Math.hypot(W, H) * mix(1.22, 1.3, open);
      const seen = step(2.4, 2.95, age), veil = step(2.15, 3.3, age);
      const pull = Math.min(1, speed(age) / 1.5), flash = age < 2.05 ? 0 : step(2.05, 2.32, age) * Math.exp(-Math.max(age - 2.32, 0) * 3.6), shut = .03 + .1 * pull;
      both(u => {
        gl.uniform4f(u('leap'), covered(age), covered(Math.max(0, age - shut)), away(age), away(Math.max(2.1, age - .05))); gl.uniform1f(u('age'), age); gl.uniform1f(u('seen'), seen);
        gl.uniform2f(u('mid'), W * mix(.02, 0, open), H * mix(-.17, -.03, open) * (1 - tall * .6)); gl.uniform1f(u('angle'), mix(-.24, -.5, open) - tall * .55 + .012 * Math.sin(time * .1));
        gl.uniform1f(u('span'), span); gl.uniform1f(u('bend'), mix(.62, .3, open) * (1 - tall * .5)); gl.uniform1f(u('girth'), mix(.105, .135, open) * (1 + .2 * burst)); gl.uniform1f(u('flow'), flow % 1000); gl.uniform1f(u('open'), open);
      });
      gl.uniform2f(stars.u('look'), -px, -py); gl.uniform3f(stars.u('hand'), hx, hy, hz); gl.uniform1f(stars.u('time'), time);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(haze.o); gl.uniform1f(haze.u('veil'), veil); gl.uniform1f(haze.u('rush'), pull); gl.uniform1f(haze.u('burst'), flash); gl.uniform2f(haze.u('look2'), -px * 30 * unit, -py * 30 * unit); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.useProgram(stars.o); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N);
    },
  };
};
