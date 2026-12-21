(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:700px)');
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
    if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
      toggleMenu(false);
      menu.focus();
    }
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
      const story = $('main.story:not([hidden])');
      if (story) {
        const fraction = Math.max(0,Math.min(1,-story.getBoundingClientRect().top / Math.max(1,story.offsetHeight - innerHeight)));
        story.style.setProperty('--read',fraction);
      }
      if (visible === active) return;
      active = visible;
      links.forEach(link => {
        if (active && link.hash === '#'+active.id) {
          link.setAttribute('aria-current','location');
          const row = link.parentElement;
          if (row.scrollWidth > row.clientWidth) {
            row.scrollLeft += link.getBoundingClientRect().left - row.getBoundingClientRect().left - (row.clientWidth-link.offsetWidth)/2;
          }
        }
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
  all('.reveal,.chapter').forEach(el=>{
    if(!reduced.matches && el.matches('.reveal') && el.getBoundingClientRect().top>innerHeight*.97) el.classList.add('waiting');
    reveal.observe(el);
  });
})();
