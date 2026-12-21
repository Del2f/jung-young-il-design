(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:700px)');
  const hero = $('.hero'), stage = $('.sculpture'), scenes = all('.scene');
  let index = 0;
  function changeScene(direction) {
    scenes[index].classList.remove('is-current');
    scenes[index].setAttribute('aria-hidden', 'true');
    index = (index + direction + scenes.length) % scenes.length;
    const next = scenes[index];
    next.classList.add('is-current');
    next.setAttribute('aria-hidden','false');
    $('.count b').textContent = '0' + (index+1);
    $('#scene-name').textContent = (index+1) + ' / ' + scenes.length + ', ' + next.querySelector('img').alt;
    if (!reduced.matches) next.animate([
      {opacity:0, transform:'translateX('+direction*25+'px)'},
      {opacity:1, transform:'none'}
    ], {duration:440, easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  if (hero) {
    $('.prev').onclick = () => changeScene(-1);
    $('.next').onclick = () => changeScene(1);
    let start;
    stage.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    stage.addEventListener('touchend', event => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX-start.clientX;
      const dy = event.changedTouches[0].clientY-start.clientY;
      if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.7) {
        event.preventDefault();
        changeScene(dx<0?1:-1);
      }
      start=null;
    }, {passive:false});
  }
  const menu=$('.menu');
  function toggleMenu(open){
    document.body.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
    all('main,footer').forEach(el=>el.inert=open);
    if(open) $('nav a').focus({preventScroll:true});
  }
  menu.onclick=()=>toggleMenu(!document.body.classList.contains('menu-open'));
  all('.header a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
  narrow.addEventListener('change',()=>toggleMenu(false));
  document.addEventListener('keydown',e=>{
    if(document.body.classList.contains('menu-open')){
      if(e.key==='Escape'){toggleMenu(false);menu.focus()}
      return;
    }
    if(!hero||hero.closest('main').hidden||$('dialog').open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||scrollY>hero.offsetHeight/2)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')changeScene(e.key==='ArrowLeft'?-1:1);
  });


  // Keep the current chapter visible in the local navigation while reading.
  const chapters = all('.chapter');
  if (chapters.length) {
    const links = all('.chapters a');
    let scheduled = false, active;
    function markChapter() {
      scheduled = false;
      const visible = chapters.find(el => el.clientHeight &&
        el.getBoundingClientRect().top <= innerHeight*.38 &&
        el.getBoundingClientRect().bottom > innerHeight*.38);
      if (visible === active) return;
      active = visible;
      links.forEach(link => {
        if (active && link.hash === '#'+active.id) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }
    function updateChapter() {
      if (!scheduled) requestAnimationFrame(markChapter);
      scheduled = true;
    }
    addEventListener('scroll',updateChapter,{passive:true});
    addEventListener('hashchange',updateChapter);
    addEventListener('resize',updateChapter);
    updateChapter();
  }

  let feedbackTimer;
  $('.copy').onclick=async()=>{
    const link=$('.address a');
    let success=false;
    try{await navigator.clipboard.writeText(link.textContent.trim());success=true}
    catch{
      const range=document.createRange(),sel=getSelection();
      range.selectNodeContents(link);sel.removeAllRanges();sel.addRange(range);
      try{success=document.execCommand('copy')}catch{}
      if(success)sel.removeAllRanges();
    }
    const feedback=$('.feedback');
    feedback.textContent=success?'이메일 주소를 복사했습니다.':'선택한 주소를 복사해 주세요.';
    clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>feedback.textContent='',3000);
  };

  const reveal=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      target.classList.add('visible');reveal.unobserve(target);
    });
  },{rootMargin:'0px 0px -4% 0px'});
  all('.reveal').forEach(el=>{
    if(!reduced.matches&&el.getBoundingClientRect().top>innerHeight*.97)el.classList.add('waiting');
    reveal.observe(el);
  });
})();
