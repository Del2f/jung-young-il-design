// Day and night, motion, and the small hover responses shared by every page.
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const keep = (name, value) => { try { localStorage.setItem(name, value); } catch {} };
  window.moves = () => !reduced.matches && !root.classList.contains('motion-off');

  const theme = document.querySelector('.theme');
  const tint = document.querySelector('meta[name=theme-color]');
  function showTheme() {
    const night = root.dataset.theme === 'night';
    theme.setAttribute('aria-checked', String(night));
    tint.content = root.dataset.page === 'home' ? (night ? '#071225' : '#8fbbe6') : (night ? '#101113' : '#f4f4f1');
  }
  if (theme) {
    theme.onclick = () => {
      root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
      keep('theme', root.dataset.theme);
      showTheme();
    };
    showTheme();
  }

  const motion = document.querySelector('.motion-toggle');
  function showMotion() {
    const off = root.classList.contains('motion-off');
    motion.textContent = off ? '모션 켜기' : '모션 끄기';
    motion.setAttribute('aria-pressed', String(off));
    dispatchEvent(new Event('motionchange'));
  }
  if (motion) {
    motion.hidden = reduced.matches;
    motion.onclick = () => {
      keep('motion', root.classList.toggle('motion-off') ? 'off' : 'on');
      showMotion();
    };
    reduced.addEventListener('change', () => { motion.hidden = reduced.matches; showMotion(); });
    showMotion();
  }

  for (const art of document.querySelectorAll('.story-art')) {
    art.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !moves()) return;
      const box = art.getBoundingClientRect();
      art.style.setProperty('--rx', (0.5 - (event.clientY - box.top) / box.height) * 6 + 'deg');
      art.style.setProperty('--ry', ((event.clientX - box.left) / box.width - 0.5) * 8 + 'deg');
    });
    art.addEventListener('pointerleave', () => { art.style.removeProperty('--rx'); art.style.removeProperty('--ry'); });
  }
})();
