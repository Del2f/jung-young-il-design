// All controls operate on local portfolio excerpts, including the portable build.
(() => {
  for (const group of document.querySelectorAll('.cut-tabs, .still-select')) {
    const choices = [...group.querySelectorAll('button')];
    for (const btn of choices) btn.addEventListener('click', () => {
      for (const option of choices) {
        const panel = document.getElementById(option.getAttribute('aria-controls'));
        if (btn !== option) panel.querySelector('video')?.pause();
        panel.hidden = btn !== option;
        option.setAttribute('aria-pressed',String(option===btn));
      }
    });
  }
  for (const track of document.querySelectorAll('.cut-track')) {
    const player = track.closest('.cut-panel').querySelector('video');
    player.addEventListener('timeupdate', () => {
      const seconds = Number(track.dataset.from) + player.currentTime;
      track.querySelector('b').style.left = Math.min(100, seconds*3000/Number(track.dataset.frames))+'%';
    });
  }
  for (const range of document.querySelectorAll('.wipe input')) {
    range.addEventListener('input', () => range.parentElement.style.setProperty('--split', range.value+'%'));
  }
  const lab = document.querySelector('.caption-lab');
  if (lab) {
    const screen = lab.querySelector('.cap-lines');
    const copy = lab.querySelector('input[type=text]');
    const [size, y] = lab.querySelectorAll('input[type=range]');
    const buttons = [...lab.querySelectorAll('[data-cue]')];
    const edits = buttons.map(btn => ({text:btn.dataset.text, size:'60', y:'73.6'}));
    let current = 1;
    function paint() {
      edits[current] = {text:copy.value, size:size.value, y:y.value};
      screen.replaceChildren();
      for (const part of copy.value.split(/(\*[^*]+\*)/)) {
        const emphasis = part.startsWith('*') && part.endsWith('*') && part.length>2;
        const span = document.createElement(emphasis ? 'strong' : 'span');
        span.textContent = emphasis ? part.slice(1,-1) : part;
        screen.append(span);
      }
      screen.style.top = y.value+'%';
      screen.style.fontSize = (Number(size.value)/10.8)+'cqw';
      size.previousElementSibling.textContent = size.value+' px';
      y.previousElementSibling.textContent = y.value+'%';
    }
    function select(i) {
      current=i;
      for (const [n,btn] of buttons.entries()) {
        btn.setAttribute('aria-pressed',String(n===i));
        lab.querySelector('[data-still="'+n+'"]').hidden = n!==i;
      }
      copy.value=edits[i].text;
      size.value=edits[i].size;
      y.value=edits[i].y;
      paint();
    }
    lab.addEventListener('input',paint);
    buttons.forEach((btn,i)=>btn.addEventListener('click',()=>select(i)));
    lab.querySelector('.restore-cap').addEventListener('click',()=>{
      edits[current]={text:buttons[current].dataset.text, size:'60', y:'73.6'};
      select(current);
    });
    select(current);
  }
  const sync = document.querySelector('.sync');
  if (sync) {
    const clips = [...sync.parentElement.querySelectorAll('video')];
    sync.addEventListener('click', async () => {
      sync.disabled = true;
      try {
        await Promise.all(clips.map(clip => {
          clip.pause();
          clip.currentTime = 0;
          return clip.play();
        }));
        // Align only on start. Each player's native controls remain independent.
        clips.forEach(clip => clip.currentTime=0);
      } catch {
        clips.forEach(clip => clip.pause());
        sync.textContent='각 영상의 재생 버튼을 이용해 주세요';
      } finally {
        sync.disabled = false;
      }
    });
  }
})();
