// The artboard and the profile also open inside the home screen. There they drop their own
// menu, gain a way back, and hand links to other pages to the whole window.
(() => {
  'use strict';
  const root = document.documentElement; if (!root.classList.contains('boxed')) return;
  const back = document.createElement('button'); back.type = 'button'; back.className = 'box-close'; back.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>카드로 돌아가기'; back.onclick = () => parent.closeSheet(); document.body.prepend(back);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog[open]')) parent.closeSheet(); });
  addEventListener('storage', e => { if (e.key === 'motion') { root.classList.toggle('motion-off', e.newValue === 'off'); dispatchEvent(new Event('motionchange')); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || a.hasAttribute('download') || a.getAttribute('href')[0] === '#' || /^(mailto|tel):/.test(a.href)) return;
    if (a.pathname === location.pathname && a.hash) return;
    e.preventDefault(); if (e.ctrlKey || e.metaKey || a.target === '_blank') open(a.href); else top.location.href = a.href;
  });
  window.sectionBox = id => { const el = id !== 'about' && (document.getElementById(id) || document.querySelector('.' + id)); el ? el.scrollIntoView({ block: 'center', behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }); };
})();
