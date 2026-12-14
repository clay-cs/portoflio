import { createScene } from './scene.js';

const $ = (s) => document.querySelector(s);
const LISTS = window.PROFILE || {};

// Experience / Education from data.js
for (const box of document.querySelectorAll('[data-list]')) {
  const items = LISTS[box.dataset.list] || [];
  if (!items.length) continue;
  box.replaceChildren(...items.map((it) => {
    const a = document.createElement('article');
    const add = (tag, text, cls) => {
      if (!text) return;
      const el = document.createElement(tag);
      el.textContent = text;
      if (cls) el.className = cls;
      a.append(el);
    };
    add('h3', it.title);
    add('p', [it.place, it.dates].filter(Boolean).join(', '), 'at');
    add('p', it.text);
    return a;
  }));
}

// Certificate viewer
const viewer = $('#viewer');
const cert = $('#open-cert');
cert.addEventListener('click', () => viewer.showModal());
const picks = [...document.querySelectorAll('[data-cert]')];
for (const b of picks) b.addEventListener('click', () => {
  for (const o of picks) o.setAttribute('aria-pressed', o === b);
  for (const img of document.querySelectorAll('.cert-img')) { img.src = `assets/${b.dataset.cert}.webp`; img.alt = `${b.querySelector('b').textContent} certificate awarded to Abdulloh Qurbonov`; }
  $('#cert-id').replaceChildren(...[['strong', b.querySelector('span').textContent], ['span', b.dataset.by], ['span', `ID ${b.dataset.id}`]].map(([t, text]) => Object.assign(document.createElement(t), { textContent: text })));
  $('#verify').hidden = !b.dataset.verify;
  if (b.dataset.verify) $('#verify').href = b.dataset.verify;
  if (location.protocol === 'file:') viewer.showModal(); // WebGL cannot read local images
  else scene?.showCert(b.dataset.cert);
});
viewer.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') viewer.close(); });

// Scroll position expressed as a fractional section index
const sections = [...document.querySelectorAll('main > section')];
const links = [...document.querySelectorAll('nav a')];
function beat() {
  const y = scrollY + innerHeight / 2;
  const mid = sections.map((s) => s.offsetTop + s.offsetHeight / 2);
  if (y <= mid[0]) return 0;
  for (let i = 1; i < mid.length; i++) if (y < mid[i]) return i - 1 + (y - mid[i - 1]) / (mid[i] - mid[i - 1]);
  return mid.length - 1;
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let scene = null;
try {
  scene = createScene($('#scene'), {
    reduced: reduced.matches,
    onOwned: (n, total) => { $('#owned').textContent = n < total ? `${n} of ${total} hosts owned. Click a red rack.` : `All ${total} hosts owned.`; }
  });
} catch (err) {
  console.warn('3D scene unavailable:', err);
  $('#stage').classList.add('still');
  document.body.classList.add('flat');
  $('.hud').hidden = true;
}

function onScroll() {
  const b = beat();
  scene?.setBeat(b);
  const id = sections[Math.round(b)].id;
  document.body.dataset.at = id;
  for (const l of links) {
    if (l.hash === '#' + id) {
      l.setAttribute('aria-current', 'location');
      const nav = l.parentElement; // on phones the menu scrolls sideways
      nav.scrollLeft = l.offsetLeft - nav.offsetLeft - (nav.clientWidth - l.offsetWidth) / 2;
    }
    else l.removeAttribute('aria-current');
  }
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
scene?.jump();

addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const x = (e.clientX / innerWidth) * 2 - 1;
  const y = (e.clientY / innerHeight) * 2 - 1;
  scene?.setPointer(x, y, true);
  document.body.classList.toggle('pointing', document.body.dataset.at === 'certificate' && !!scene?.overCert(x, -y));
}, { passive: true });
addEventListener('click', (e) => {
  if (!scene || viewer.open || e.target.closest('a,button,dialog,p,h1,h2,h3,li,dl')) return;
  if (scene.hit((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2) === 'cert') viewer.showModal();
});

const pause = $('#pause');
if (reduced.matches) pause.hidden = true;
pause.addEventListener('click', () => {
  const on = pause.getAttribute('aria-pressed') !== 'true';
  pause.setAttribute('aria-pressed', on);
  pause.textContent = on ? 'Play' : 'Pause';
  scene?.setPaused(on);
});
