(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const dialog = $('#project'), zoom = $('#zoom'), body = $('.case-body');
  const sizes = all('.sizes button');
  const motion = () => !document.documentElement.classList.contains('motion-off') && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  const plus = '<svg aria-hidden="true"><use href="#plus"/></svg>';
  const title = document.title;
  const allWork = [...projects, ...studies];
  const pad = n => String(n).padStart(2, '0');
  const hash = p => '#project/' + p.id;
  const fromHash = () => allWork.find(p => location.hash === hash(p));
  let selected, opener, next;

  function photo(key, alt = '', lazy = true) {
    const [width, height] = media[key];
    return `<img src="assets/work/${key}.webp" alt="${alt}" width="${width}" height="${height}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
  }

  function mock(p) {
    return `<span aria-hidden="true" class="mock ${p.id}">
      <img loading="lazy" alt="" width="1536" height="1024" src="assets/${p.id}.webp">
      <span class="mock-head"><strong>${p.brand}</strong><span>${p.menu}</span><i></i></span>
      <span class="mock-text">${p.headline}</span><span class="mock-caption">${p.caption}</span>
    </span>`;
  }

  function card(p) {
    const concept = studies.includes(p);
    const item = document.createElement('a');
    item.href = hash(p);
    item.className = 'project reveal entry-' + p.id;
    item.setAttribute('aria-label', [p.label || p.name, concept ? '콘셉트' : p.role, '상세 보기'].join(' · '));
    item.setAttribute('aria-haspopup', 'dialog');
    const art = concept ? mock(p) : `<span class="cover cover-${p.id}" aria-hidden="true">${p.cover.map(key => photo(key)).join('')}</span>`;
    item.innerHTML = `<span class="preview">${art}<span class="lens" aria-hidden="true">View ↗</span></span>
      <span class="project-meta"><span class="meta-title">${p.name}</span><span class="meta-sub">${p.category}</span>${plus}</span>
      ${concept ? '' : '<span class="project-label">' + p.label + '</span>'}`;
    const preview = item.querySelector('.preview');
    preview.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !motion()) return;
      const r = preview.getBoundingClientRect();
      preview.style.setProperty('--px', (event.clientX - r.left) + 'px');
      preview.style.setProperty('--py', (event.clientY - r.top) + 'px');
    });
    $(concept ? '.concept-work' : '.client-work').append(item);
  }
  function buildIndex() {
    const grid = $('.client-work');
    const controls = all('.archive-filters button');
    const more = $('.more-work');
    const categories = {shop:'commerce',beautyora:'commerce',charcoal:'commerce',photo:'commerce','fx-atelier':'ai'};
    const order = ['beautyora','body-wash','charcoal','hakata','beautyora-brand','photo','shop','my-labs','mabit','petite','editorial','vmd','recruitment','fx-atelier','frame-desk'];
    const tiles = order.map(key=>{
      const card = grid.querySelector('.archive-'+key) || grid.querySelector('.entry-'+key);
      card.dataset.area ||= categories[key] || 'brand';
      grid.append(card);
      return card;
    });
    let filter='all', expanded=false;
    function update() {
      const matches=tiles.filter(el=>filter==='all'||el.dataset.area===filter);
      if (filter==='commerce') {
        matches.sort((a,b)=>Number(b.matches('.entry-shop,.archive-my-labs'))-Number(a.matches('.entry-shop,.archive-my-labs')));
      }
      // The visual order and the tab order must agree after switching categories.
      grid.append(...matches);
      const limit=6;
      for (const el of tiles) {
        const n=matches.indexOf(el);
        el.hidden=n===-1 || (!expanded && n>=limit);
      }
      more.hidden=matches.length<=limit;
      more.setAttribute('aria-expanded',String(expanded));
      more.textContent=expanded?'접기 ↑':'나머지 '+(matches.length-limit)+'개 보기 ↓';
      $('.archive-count').textContent=matches.length+'개 작업';
      controls.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.group===filter)));
      return matches;
    }
    controls.forEach(btn=>btn.addEventListener('click',()=>{
      filter=btn.dataset.group;
      expanded=false;
      update();
    }));
    more.addEventListener('click',()=>{
      expanded=!expanded;
      const matches=update();
      if (expanded) matches[6].focus({preventScroll:true});
      else $('.archive-filters').scrollIntoView({block:'start'});
    });
    update();
  }
  if ($('.client-work')) {
    allWork.filter(p=>p.id!=='fx-atelier').forEach(card);
    buildIndex();
  }

  all('.views button').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.view === $('.client-work').dataset.layout) return;
    all('.projects').forEach(grid => grid.dataset.layout = button.dataset.view);
    all('.views button').forEach(el => el.setAttribute('aria-pressed', String(button === el)));
    all('.project').forEach((el, i) => {
      el.classList.add('visible');
      if (motion()) el.animate([{opacity:0, transform:'translateY(14px)'},{opacity:1, transform:'none'}],
        {duration:360, delay:i*30, fill:'backwards', easing:'ease-out'});
    });
  }));

  function changeDevice(size) {
    dialog.dataset.device = size;
    sizes.forEach(el => el.setAttribute('aria-pressed', String(el.dataset.size === size)));
    all('.screen').forEach(updateScreen);
  }
  sizes.forEach(el => el.addEventListener('click', () => {
    if (dialog.dataset.device === el.dataset.size) return;
    const previews = all('#project .display, #project .screen');
    const center = dialog.clientHeight / 2;
    const preview = previews.filter(node => node.getBoundingClientRect().top <= center).pop() || previews[0];
    const anchor = preview.closest('.examples') || preview;
    const oldTop = anchor.getBoundingClientRect().top;
    changeDevice(el.dataset.size);
    // 여러 섹션의 높이가 함께 바뀌어도 보고 있던 화면을 유지합니다.
    const top = anchor.getBoundingClientRect().top;
    dialog.scrollTop += top - Math.max(oldTop, $('.case-top').offsetHeight + 16);
    if (motion()) preview.animate([{opacity:.5},{opacity:1}], {duration:280});
  }));

  function visual([key, alt, caption]) {
    return `<figure><button class="enlarge" type="button" aria-label="${caption} 확대" aria-haspopup="dialog" data-image="${key}">
      ${photo(key,alt)}<span aria-hidden="true">${plus}</span></button><figcaption>${caption}</figcaption></figure>`;
  }
  function updateScreen(screen) {
    const isMobile = dialog.dataset.device === 'mobile';
    screen.querySelectorAll('figure').forEach((fig,i) => fig.hidden = i !== Number(isMobile));
  }
  function choiceImages(block, index) {
    const count = block.layout === 'screen' ? 2 : 1;
    return block.images.slice(index * count, (index + 1) * count).map(visual).join('');
  }
  function gallery(block, index) {
    if (!block.choices) return `<div class="plates ${block.layout}">${block.images.map(visual).join('')}</div>`;
    const options = block.choices.map((choice,i) =>
      `<button type="button" data-choice="${i}" aria-pressed="${i===0}">${choice}</button>`).join('');
    return `<div class="examples" data-block="${index}">
      <div class="example-bar"><strong>${block.choiceLabel || '실제 작업 화면'}</strong>
        <div class="example-choices" role="group" aria-label="${block.choiceLabel || '작업 화면'} 선택">${options}</div>
      </div>
      <div class="plates ${block.layout}" aria-live="polite" aria-atomic="true">${choiceImages(block,0)}</div>
    </div>`;
  }
  function lab(number) {
    return `<section class="block lab">
      <div class="block-text"><h3><span>${pad(number)}</span> 사진의 질감을 직접 바꿔 보세요</h3>
      <p>포트폴리오용으로 새로 만든 비교 예시입니다. 같은 사진에 명암과 입자 효과를 적용하고 경계선을 옮겨 원본과 비교할 수 있습니다.</p></div>
      <div class="lab-stage">
        <div class="lab-image">
          ${photo('fx-sample', '마이베스룸 칫솔과 치약을 함께 놓은 제품 사진')}
          <div class="effect" aria-hidden="true">${photo('fx-sample')}<canvas width="640" height="640"></canvas></div>
          <span aria-hidden="true">원본</span><span aria-hidden="true">효과</span>
          <i aria-hidden="true"></i>
          <input type="range" aria-label="원본과 효과 비교 위치" value="47" min="0" max="100" name="split">
        </div>
        <div class="lab-settings">
          <div class="lab-title"><strong>FX ATELIER</strong><span>포트폴리오 데모</span></div>
          <label>명암 대비 <output for="contrast"></output>
            <input type="range" id="contrast" min="65" max="170" value="132"></label>
          <label>필름 입자 <output for="grain"></output>
            <input type="range" id="grain" min="0" max="100" value="56"></label>
          <label>채도 <output for="saturation"></output>
            <input type="range" id="saturation" min="0" max="160" value="0"></label>
          <button type="button" class="reset-fx">초기 설정으로</button>
        </div>
      </div></section>`;
  }

  function setupLab() {
    const stage = $('.lab-stage');
    const ranges = all('.lab-stage input');
    const ctx = stage.querySelector('canvas').getContext('2d');
    if (ctx) {
      const noise = ctx.createImageData(640,640);
      for (let i=0; i<noise.data.length; i+=4) {
        const grey = Math.random()*255;
        noise.data[i] = noise.data[i+1] = noise.data[i+2] = grey;
        noise.data[i+3] = 255;
      }
      ctx.putImageData(noise,0,0);
    }
    function apply() {
      const [split, contrast, grain, saturation] = ranges.map(r=>r.valueAsNumber);
      stage.style.setProperty('--split', split+'%');
      stage.style.setProperty('--contrast', contrast+'%');
      stage.style.setProperty('--grain', grain/138);
      stage.style.setProperty('--saturation', saturation+'%');
      ranges[0].setAttribute('aria-valuetext','원본 '+split+'%, 효과 '+(100-split)+'%');
      ranges.slice(1).forEach(r=>r.previousElementSibling.value = r.value + '%');
    }
    stage.addEventListener('input',apply);
    $('.reset-fx').onclick = () => {
      ranges.forEach(r=>r.value = r.defaultValue);
      apply();
    };
    apply();
  }

  function article(p) {
    const links = (p.links || []).map(([name, url]) =>
      `<a class="case-link" target="_blank" rel="noopener noreferrer" href="${url}">${name} <span aria-hidden="true">↗</span><span class="sr">새 창</span></a>`).join('');
    return `<div class="case-intro">
      <div><p class="kicker">${p.category}　/　${p.year}</p><h2 id="case-name">${p.name}</h2>
      <p class="case-type">${p.label}</p></div>
      <div class="brief"><h3>${p.summary}</h3><p>${p.brief}</p><p class="role">담당　${p.role}</p>
      ${links ? '<div class="external">' + links + '</div>' : ''}</div></div>
      ${p.blocks.map((b,i) => `<section class="block ${i === 0 ? 'lead-block' : ''}">
        <div class="block-text"><h3><span>${pad(i+1)}</span> ${b.title}</h3><p>${b.copy}</p></div>
        ${gallery(b,i)}</section>`).join('')}
      ${p.id === 'fx-atelier' ? lab(p.blocks.length+1) : ''}`;
  }
  function study(p) {
    return `<div class="case-intro"><div><h2 id="case-name">${p.name}</h2>
      <p class="case-type">${p.industry}　 /　 ${p.category}</p></div>
      <div class="brief"><p>${p.brief}</p>
        <div class="swatches" aria-label="사용 색상">${p.palette.map(c=>'<span style="--swatch:'+c+'">'+c.toUpperCase()+'</span>').join('')}</div>
      </div></div>
      <div class="display" role="img" aria-label="${p.name} 콘셉트 홈페이지 시안">${mock(p)}</div>`;
  }

  function show(p) {
    const concept = studies.includes(p);
    const group = concept ? studies : projects;
    const i = group.indexOf(p);
    next = group[(i+1) % group.length];
    selected = p;
    document.title = (p.label || p.name) + ' — 정영일';
    $('.case-index').textContent = (concept ? 'Concept' : 'Work') + '　' + pad(i+1) + ' / ' + pad(group.length);
    $('.sizes').hidden = !(concept || p.device);
    body.innerHTML = concept ? study(p) : article(p);
    $('.next-project b').textContent = next.name;
    if (!dialog.open) {
      document.documentElement.classList.add('locked');
      dialog.showModal();
    }
    if (p.id === 'fx-atelier') setupLab();
    changeDevice(matchMedia('(max-width:650px)').matches ? 'mobile' : 'desktop');
    dialog.scrollTop = 0;
    $('.close').focus({preventScroll:true});
  }
  function syncProject() {
    if (zoom.open) zoom.close();
    const p = fromHash();
    if (p) {
      if (selected !== p) show(p);
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('locked');
      body.replaceChildren();
      document.title = title;
      selected = undefined;
      const origin = opener;
      opener = undefined;
      // 뒤로 가기에서 브라우저가 #work로 이동한 뒤에 원래 카드의 위치와 초점을 복원합니다.
      if (origin) requestAnimationFrame(() => {
        if (dialog.open || location.hash !== origin.fragment || !origin.link.isConnected) return;
        if (innerWidth === origin.width && Math.abs(scrollY - origin.scroll) > 1) {
          window.scrollTo({top:origin.scroll, behavior:'instant'});
        } else if (innerWidth !== origin.width) {
          origin.link.scrollIntoView({block:'center', behavior:'instant'});
        }
        origin.link.focus({preventScroll:true});
      });
    }
  }
  function visit(fragment, replace = false) {
    if (location.protocol === 'file:') {
      // 로컬 문서에서 History API를 제한하는 브라우저도 지원합니다.
      if (replace) location.replace(fragment);
      else location.hash = fragment;
    } else if (replace) {
      history.replaceState(history.state, '', fragment);
    } else {
      history.pushState({portfolio:true}, '', fragment);
    }
    syncProject();
  }
  // 상세를 한 번 열면 '다음 프로젝트'를 몇 번 눌러도 뒤로 가기 한 번에 목록으로 돌아갑니다.
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#project/"]');
    if (!a || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    opener = {link:a, fragment:location.hash, scroll:scrollY, width:innerWidth};
    visit(a.hash);
  });
  $('.next-project').addEventListener('click', () => {
    visit(hash(next), true);
  });
  function exit() {
    if (opener || history.state?.portfolio) history.back();
    else {
      const back = $('.client-work') ? '#work' : '#article';
      visit(back, true);
      $(back).scrollIntoView({behavior:'instant'});
    }
  }
  $('.close').addEventListener('click', exit);
  dialog.addEventListener('cancel', event => { event.preventDefault(); exit(); });
  window.addEventListener('popstate', syncProject);
  window.addEventListener('hashchange', syncProject);
  syncProject();

  document.addEventListener('click', event => {
    const choice = event.target.closest('[data-choice]');
    if (choice) {
      const examples = choice.closest('.examples');
      const block = selected.blocks[examples.dataset.block];
      if (choice.getAttribute('aria-pressed') === 'true') return;
      examples.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
      const plates = examples.querySelector('.plates');
      plates.innerHTML = choiceImages(block, Number(choice.dataset.choice));
      if (block.layout === 'screen') updateScreen(plates);
      return;
    }
    const button = event.target.closest('.enlarge');
    if (!button) return;
    $('.zoom-canvas').innerHTML = photo(button.dataset.image, button.querySelector('img').alt, false);
    zoom.showModal();
    zoom.scrollTop = 0;
    zoom.scrollLeft = (zoom.scrollWidth - zoom.clientWidth) / 2;
  });
  zoom.addEventListener('click', () => zoom.close());
  zoom.addEventListener('close', () => $('.zoom-canvas').replaceChildren());

  function example(id) {
    const sample = processExamples[id];
    all('.steps button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sample===id)));
    $('#sample').innerHTML = `<div class="sample-art ${id}">${sample.images.map(([key,alt])=>photo(key,alt)).join('')}</div>
      <figcaption><strong>${sample.title}</strong>${sample.text}</figcaption>`;
    if (motion()) $('.sample-art').animate([{opacity:.4},{opacity:1}],{duration:280});
  }
  all('.steps button').forEach(b=>b.addEventListener('click',()=>example(b.dataset.sample)));
  if ($('#sample')) example('plan');
})();
