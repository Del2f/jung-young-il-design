(() => {
  'use strict';
  // 콘셉트 프로젝트. 실제 작업으로 교체할 때 이 목록과 assets 폴더를 함께 수정하세요.
  const projects = [
    {
      id:'stride', name:'STRIDE', category:'Digital Campaign', industry:'러닝 웨어',
      brief:'달리는 사람의 시선이 향하는 쪽으로 사진을 넓게 쓰고, 뒤로 길게 뻗은 붉은 잔상 위에 기울어진 글자를 얹었습니다. 모바일에서는 카피를 아래로 내려 러너의 얼굴이 가려지지 않게 했습니다.',
      headline:'Built for<br>motion.', brand:'STRIDE', menu:'Collections　  Stories　  Store',
      caption:'SS 26　 /　 PERFORMANCE RUNNING', palette:['#d12214','#1a1918','#f7f5f2']
    },
    {
      id:'moru', name:'Moru Architects', category:'Portfolio Website', industry:'건축 설계',
      brief:'건물의 긴 처마와 수평을 이루도록 메뉴와 작품명을 배치했습니다. 설계 사무소의 이름은 가볍게 두고, 작품의 위치와 용도는 사진 아래쪽에 모아 공간을 먼저 감상할 수 있게 했습니다.',
      headline:'House of<br>Stillness', brand:'MORU',menu:'Projects　  Studio　  Contact',
      caption:'JEJU, KOREA　 /　 RESIDENTIAL', palette:['#24291f','#ba9f7e','#f1eee6']
    },
    {
      id:'sono', name:'Sono', category:'Product Website', industry:'오디오',
      brief:'헤드폰의 알루미늄 표면과 메시의 결을 가까이서 보여 주는 제품 소개 화면입니다. 차가운 푸른색 배경 위에 검은 글자를 두고 제품명과 특징을 한눈에 읽을 수 있게 정리했습니다.',
      headline:'Pure<br>sound.', brand:'sono', menu:'Overview　  Specs　  Shop',
      caption:'SONO ONE　 /　 WIRELESS HEADPHONES', palette:['#b3c8f4','#181920','#ececef']
    },
    {
      id:'yeon', name:'YEON', category:'Brand Website', industry:'향수',
      brief:'수면에 번지는 빛으로 향이 서서히 퍼지는 순간을 표현했습니다. 섬세한 세리프 글자와 넓은 여백으로 유리병의 윤곽을 살리고, 컬렉션 이름은 물결이 잔잔한 곳에 두었습니다.',
      headline:'Amber<br><em>Veil</em>', brand:'YEON', menu:'Fragrances　  Maison　  Journal',
      caption:'EAU DE PARFUM　 /　 THE COLLECTION',palette:['#743302','#d28631','#ffeed0']
    }
  ];
  const $ = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const grid=$('.projects'), dialog=$('#project'), body=$('.case-body');
  const motion=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches;
  const plus='<svg aria-hidden="true"><use href="#plus"/></svg>';
  function mock(p){
    return `<span aria-hidden="true" class="mock ${p.id}">
      <img loading="lazy" alt="" width="1536" height="1024" src="assets/${p.id}.webp">
      <span class="mock-head"><strong>${p.brand}</strong><span>${p.menu}</span><i></i></span>
      <span class="mock-text">${p.headline}</span><span class="mock-caption">${p.caption}</span>
    </span>`;
  }
  projects.forEach((p,i)=>{
    const item=document.createElement('button');
    item.className='project reveal';
    item.setAttribute('aria-label',p.name+' '+p.industry+' 웹디자인 상세 보기');
    item.setAttribute('aria-haspopup','dialog');
    item.innerHTML=`<span class="preview">${mock(p)}<span class="lens">View</span></span>
      <span class="project-meta"><span class="meta-title">${p.name}</span><span class="meta-sub">${p.category}</span>${plus}</span>`;
    item.addEventListener('click',()=>open(i));
    const preview=item.querySelector('.preview');
    preview.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||!motion())return;
      const rect=preview.getBoundingClientRect();
      preview.style.setProperty('--px',(e.clientX-rect.left)+'px');
      preview.style.setProperty('--py',(e.clientY-rect.top)+'px');
    });
    grid.appendChild(item);
  });
  all('.views button').forEach(btn=>btn.onclick=()=>{
    if(btn.dataset.view===grid.dataset.layout)return;
    document.querySelectorAll('.project').forEach(el=>el.classList.add('visible'));
    grid.dataset.layout=btn.dataset.view;
    all('.views button').forEach(el=>el.setAttribute('aria-pressed',String(btn===el)));
    if(motion())all('.project').forEach((el,i)=>el.animate([
      {opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}
    ],{duration:510,delay:i*60,fill:'backwards',easing:'cubic-bezier(.16,.7,.23,1)'}));
  });
  let selected=0, lastFocused;
  const sizes=all('.sizes button');
  function resize(size){
    dialog.dataset.device=size;
    sizes.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.size===size)));
    if(motion())$('.display').animate([{opacity:.4,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:390,easing:'ease-out'});
  }
  sizes.forEach(el=>el.onclick=()=>resize(el.dataset.size));
  function open(i){
    selected=i;
    const p=projects[i],next=projects[(i+1)%projects.length];
    body.innerHTML=`<div class="case-intro"><div><h2 id="case-name">${p.name}</h2>
      <p class="case-type">${p.industry}　 /　 ${p.category}</p></div>
      <div class="brief"><p>${p.brief}</p>
        <div class="swatches" aria-label="사용 색상">${p.palette.map(c=>'<span style="--swatch:'+c+'">'+c.toUpperCase()+'</span>').join('')}</div>
      </div></div>
      <div class="display" role="img" aria-label="${p.name} 콘셉트 홈페이지 시안">${mock(p)}</div>`;
    $('.next-project b').textContent=next.name;
    if(!dialog.open){
      lastFocused=grid.children[i];
      document.documentElement.classList.add('locked');
      dialog.showModal();
      resize(matchMedia('(max-width:650px)').matches?'mobile':'desktop');
    }else{
      $('.close').focus({preventScroll:true});
      if(motion())body.animate([{opacity:.1},{opacity:1}],{duration:480});
    }
    dialog.scrollTop=0;
  }
  $('.next-project').onclick=()=>open((selected+1)%projects.length);
  $('.close').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{
    document.documentElement.classList.remove('locked');
    body.replaceChildren();
    lastFocused?.focus({preventScroll:true});
  });
})();
