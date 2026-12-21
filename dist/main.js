(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:700px)');
  const hero = $('.hero'), land = $('.land'), title = $('.title'), name = $('h1');
  const person = $('.person'), tools = $('.hero-tools'), sunset = $('.sunset');
  const studio=$('.studio'), photo=$('.photo'), contact=$('#contact');
  const clamp = (value,low=0,high=1) => Math.max(low,Math.min(high,value));
  const frame = (el,x,y,zoom=1) => { el.style.transform = 'translate3d('+x+'px,'+y+'px,0) scale('+zoom+')' };

  // Keep the typesetting inside the same optical margins as the navigation.
  function setTitle(){
    const pad = $('.header').getBoundingClientRect().left;
    name.style.setProperty('--fit', (hero.clientWidth - pad*1.88) / name.offsetWidth);
  }
  setTitle();
  document.fonts.ready.then(setTitle);
  new ResizeObserver(setTitle).observe(name);

  let x=0, y=0, tx=0, ty=0, raf=0, last=0;
  const request = () => { if(!raf) raf=requestAnimationFrame(paint) };
  function paint(time) {
    raf=0;
    const h=hero.offsetHeight, sc=clamp(window.scrollY,0,h);
    const p=sc/h, foot=contact.getBoundingClientRect(), art=photo.getBoundingClientRect();
    const k=1-Math.exp(-clamp(time-last,1,48)/145);
    last=time;
    x+=(tx-x)*k; y+=(ty-y)*k;
    if(reduced.matches){
      [land,title,person,sunset,studio].forEach(el=>el.style.transform='');
      tools.style.opacity=''; return;
    }
    if(window.scrollY<=h+100){
      frame(land,-x*11,sc*.44-y*7,1+p*.10);
      frame(title,x*7,sc*.17+y*4,1+p*.038);
      frame(person,x*24,-sc*.027+y*10,1+p*.185);
      tools.style.opacity=clamp(1-p*4.5);
    }
    if(art.top<innerHeight&&art.bottom>0){
      const view=clamp((innerHeight-art.top)/(innerHeight+art.height));
      frame(studio,0,(view-.5)*art.height*.15);
    }
    if(foot.top<innerHeight+100)frame(sunset,0,clamp((innerHeight-foot.bottom)*.21,-foot.height*.245,0));
    if(Math.abs(tx-x)+Math.abs(ty-y)>.001) request();
  }
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||reduced.matches)return;
    tx=2*e.clientX/hero.clientWidth-1;
    ty=2*e.clientY/hero.clientHeight-1;
    request();
  });
  function center(){tx=ty=0;request()}
  hero.addEventListener('pointerleave',center);
  addEventListener('scroll',request,{passive:true});
  addEventListener('resize',()=>{setTitle();center()});
  reduced.addEventListener('change',center);
  request();

  // Keep scene changes under the visitor's control. Cancel superseded transitions.
  const scenes=all('.scene'), labels=['여름 산','해 질 녘 바다','오로라가 비치는 밤'];
  let index=0, current=0, transition=0;
  function changeScene(direction){
    const token=++transition;
    index=(index+direction+scenes.length)%scenes.length;
    const next=scenes[index], image=next.querySelector('img');
    scenes.forEach(s=>{
      [s,s.querySelector('img')].forEach(el=>el.getAnimations().forEach(a=>a.cancel()));
      s.classList.remove('incoming');
    });
    $('.count b').textContent='0'+(index+1);
    $('#scene-name').textContent=(index+1)+' / 3, '+labels[index];
    hero.dataset.scene=index;
    adjustAudio(index);
    if(index===current)return;
    next.classList.add('incoming');
    const show=()=>{
      if(token!==transition)return;
      scenes[current].classList.remove('is-current');
      next.classList.replace('incoming','is-current');
      current=index;
    };
    if(reduced.matches){show();return}
    const ease='cubic-bezier(.65,0,.18,1)';
    image.animate([{transform:'scale(1.095)'},{transform:'scale(1)'}],{duration:1300,easing:'cubic-bezier(.18,.72,.18,1)'});
    const wipe=next.animate([{clipPath:direction>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:870,easing:ease});
    wipe.onfinish=show;
    $('.count b').animate([{opacity:0,transform:'translateY(45%)'},{opacity:1,transform:'none'}],{duration:440});
  }
  $('.prev').onclick=()=>changeScene(-1);
  $('.next').onclick=()=>changeScene(1);
  let start;
  hero.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null;
  },{passive:true});
  hero.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.7) changeScene(dx<0?1:-1);
    start=null;
  });
  const menu=$('.menu');
  function toggleMenu(open){
    document.body.classList.toggle('menu-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
    $('main').inert=$('footer').inert=open;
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
    if($('dialog').open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||scrollY>hero.offsetHeight/2)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')changeScene(e.key==='ArrowLeft'?-1:1);
  });

  // Ambient wind and slowly shifting harmonics, synthesized locally after a click.
  let ctx, master, filter, muteTimer, tones=[];
  const sound=$('.sound');
  function adjustAudio(i){
    if(!ctx)return;
    const roots=[146.83,130.81,110];
    const chord=[1,1.5,2,2.5,3.005,4.5];
    filter.frequency.setTargetAtTime([750,450,1250][i],ctx.currentTime,.8);
    tones.forEach((osc,n)=>osc.frequency.setTargetAtTime(roots[i]*chord[n],ctx.currentTime,.32));
  }
  function createAudio(){
    ctx=new AudioContext();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate), raw=noise.getChannelData(0);
    for(let j=0;j<raw.length;j++)raw[j]=Math.random()*2-1;
    const wind=ctx.createBufferSource();wind.buffer=noise;wind.loop=true;
    filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=-3;
    const windGain=ctx.createGain();windGain.gain.value=.16;
    wind.connect(filter).connect(windGain).connect(master);wind.start();
    const breathe=(param,depth,rate)=>{
      const wave=ctx.createOscillator(),amp=ctx.createGain();
      wave.frequency.value=rate;amp.gain.value=depth;
      wave.connect(amp).connect(param);wave.start();
    };
    breathe(windGain.gain,.07,.112);
    tones=[.05,.026,.023,.014,.012,.009].map((level,i)=>{
      const osc=ctx.createOscillator(), gain=ctx.createGain();
      gain.gain.value=level;osc.connect(gain).connect(master);
      breathe(gain.gain,level*.8,.04+i*.019);
      return osc;
    });
    adjustAudio(index);
    tones.forEach(osc=>osc.start());
  }
  let playing=false;
  sound.onclick=async()=>{
    try{
      if(!ctx)createAudio();
      clearTimeout(muteTimer);
      playing=!playing;
      if(playing)await ctx.resume();
      master.gain.setTargetAtTime(playing ? .87 : 0, ctx.currentTime, playing ? .5 : .08);
      if(!playing)muteTimer=setTimeout(()=>ctx.suspend(),600);
      sound.setAttribute('aria-pressed',String(playing));
      $('#sound-label').textContent=playing?'On':'Off';
    }catch{sound.style.display='none';playing=false}
  };
  document.addEventListener('visibilitychange',()=>{
    if(ctx&&playing) document.hidden?ctx.suspend():ctx.resume();
  });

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
