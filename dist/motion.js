(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const moves = () => !reduced.matches && !root.classList.contains('motion-off');
  const clamp = (v,min=0,max=1) => Math.max(min, Math.min(max,v));
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const $ = s => hero.querySelector(s);
  const land = $('.land'), person = $('.person'), title = $('.title'), type = $('h1');
  const tools = $('.hero-tools'), toggle = $('.motion-toggle'), scenes = [...hero.querySelectorAll('.scene')];
  const stamp = document.querySelector('.poster');
  const ease = 'cubic-bezier(.21,.75,.13,1)';
  let index = 0, preview, wipe, drag;

  // Fit the original wordmark on a single line or on two lines in portrait.
  function fit() {
    if (!type.offsetWidth) return;
    type.style.setProperty('--fit', (hero.clientWidth - tools.offsetLeft*1.88) / type.offsetWidth);
  }
  fit();
  document.fonts.ready.then(fit);
  const observer = new ResizeObserver(fit);
  observer.observe(type);
  observer.observe(hero);

  function resetLayers() {
    if (wipe) {
      wipe.onfinish = null;
      wipe.cancel();
      wipe = null;
    }
    for (const [i,scene] of scenes.entries()) {
      scene.classList.toggle('is-current',i===index);
      scene.classList.remove('incoming');
      scene.style.clipPath='';
    }
    preview = null;
  }
  function select(direction) {
    const i = (index+direction+scenes.length)%scenes.length;
    if (preview === scenes[i]) return;
    resetLayers();
    preview = scenes[i];
    preview.classList.add('incoming');
  }
  function crop(direction, amount) {
    const inset = (1-clamp(amount))*100 + '%';
    return direction>0 ? 'inset(0 0 0 '+inset+')' : 'inset(0 '+inset+' 0 0)';
  }
  // Dragging exposes the adjacent scene, then settles on release. A rapid second
  // command starts from the already selected scene, never from a stale frame.
  function change(direction, amount=0, accept=true) {
    if (!preview && !accept) return;
    select(direction);
    if (accept) {
      index = scenes.indexOf(preview);
      hero.dataset.scene = index;
      $('.count b').textContent = String(index+1).padStart(2,'0');
      $('.count i').style.setProperty('--progress',(index+1)*100/scenes.length+'%');
      $('#scene-name').textContent = (index+1)+' / '+scenes.length+', '+preview.dataset.label;
    }
    if (!moves()) return resetLayers();
    const end = accept ? 1 : 0;
    wipe = preview.animate([{clipPath:crop(direction,amount)}, {clipPath:crop(direction,end)}],
      {duration:accept ? 370+400*(1-amount) : 260, easing:ease,fill:'forwards'});
    wipe.onfinish = resetLayers;
    if (accept) $('.count b').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:390});
  }
  $('.prev').onclick = () => change(-1);
  $('.next').onclick = () => change(1);
  document.addEventListener('keydown',event=>{
    if (hero.closest('main').hidden || document.querySelector('dialog[open],.menu-open') ||
        event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
        scrollY > hero.offsetHeight/2 || drag) return;
    if (event.key==='ArrowLeft'||event.key==='ArrowRight') {
      event.preventDefault();
      change(event.key==='ArrowLeft'?-1:1);
    }
  });

  // The backdrop, lettering and figure follow at different depths. Stop scheduling
  // frames once the pointer settles and stop all hero work off screen.
  let x=0, y=0, tx=0, ty=0, frame=0, last=0;
  function request() { if (!frame) frame=requestAnimationFrame(paint); }
  function position(node, dx, dy, scale=1) {
    node.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
  }
  function paint(now) {
    frame=0;
    if (!moves() || !hero.offsetHeight) return;
    const height=hero.offsetHeight, offset=clamp(scrollY,0,height);
    const area=stamp.getBoundingClientRect();
    if (area.top < innerHeight && area.bottom > 0) {
      const t = (innerHeight-area.top)/(innerHeight+area.height);
      stamp.style.setProperty('--stamp-turn', (t-.5)*94+'deg');
    }
    const outside = offset>=height;
    hero.classList.toggle('outside',outside);
    if (outside) return;
    const k=1-Math.exp(-clamp(now-last,1,55)/115);
    last=now;
    x+=(tx-x)*k;
    y+=(ty-y)*k;
    const t=offset/height, reach=Math.min(hero.clientWidth/1080,1);
    position(land,-x*12*reach,offset*.41-y*7,1+t*.1);
    position(title,x*7*reach,offset*.14+y*5,1+t*.035);
    position(person,x*26*reach,-offset*.035+y*11,1+t*.16);
    tools.style.opacity=clamp(1-t*4);
    if (Math.abs(tx-x)+Math.abs(ty-y)>.002) request();
  }
  function center() { tx=0;ty=0;request(); }
  hero.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button,a')) return;
    if (wipe) resetLayers();
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,w:hero.clientWidth,amount:0};
    hero.setPointerCapture(event.pointerId);
  });
  hero.addEventListener('pointermove',event=>{
    if (drag && event.pointerId===drag.id) {
      const dx=drag.x-event.clientX;
      if (!drag.direction && (Math.abs(dx)<8 || Math.abs(dx)<Math.abs(event.clientY-drag.y)*1.3)) return;
      drag.direction = dx>=0?1:-1;
      drag.amount = Math.abs(dx)/drag.w;
      hero.classList.add('dragging');
      if (moves()) {
        select(drag.direction);
        preview.style.clipPath = crop(drag.direction,drag.amount);
      }
      return;
    }
    if (!moves() || event.pointerType!=='mouse') return;
    tx=2*event.clientX/hero.clientWidth-1;
    ty=2*event.clientY/hero.clientHeight-1;
    request();
  });
  function release(event) {
    if (!drag || drag.id!==event.pointerId) return;
    const {amount,direction,w}=drag;
    drag=null;
    hero.classList.remove('dragging');
    if (direction) change(direction,amount,event.type==='pointerup' && amount*w>=clamp(w*.12,40,108));
    center();
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) hero.addEventListener(type,release);
  hero.addEventListener('pointerleave',center);
  addEventListener('scroll',request,{passive:true});
  addEventListener('resize',center);
  addEventListener('hashchange',request);

  for (const art of document.querySelectorAll('.poster,.story-art')) {
    art.addEventListener('pointermove',event=>{
      if (event.pointerType!=='mouse' || !moves()) return;
      const box=art.getBoundingClientRect();
      art.style.setProperty('--rx',(0.5-(event.clientY-box.top)/box.height)*6+'deg');
      art.style.setProperty('--ry',((event.clientX-box.left)/box.width-0.5)*8+'deg');
    });
    art.addEventListener('pointerleave',()=>{
      art.style.removeProperty('--rx');
      art.style.removeProperty('--ry');
    });
  }

  function syncMotion() {
    const label = moves() ? '모션 끄기' : '모션 켜기';
    toggle.setAttribute('aria-label',label);
    toggle.title=label;
    if (!moves()) {
      resetLayers();
      [land,title,person].forEach(layer=>layer.style.transform='');
      tools.style.opacity='';
      stamp.style.removeProperty('--stamp-turn');
      x=y=tx=ty=0;
    } else request();
  }
  toggle.onclick=()=>{
    root.classList.toggle('motion-off');
    syncMotion();
  };
  reduced.addEventListener('change',syncMotion);
  syncMotion();
})();
