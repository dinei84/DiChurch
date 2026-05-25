// =============================================================================
// DiChurch · Demo orchestrator
// Vanilla JS — no framework. Drives the iframe through a linear scene list.
// =============================================================================

const SCENES = [
  { id: 'splash',     label: 'Capa',          src: 'prototype/splash.html',                               chapter: 'Boas-vindas' },
  { id: 'login',      label: 'Acesso',        src: 'prototype/login.html',                                chapter: 'Boas-vindas' },
  { id: 'onboarding', label: 'Onboarding',    src: 'ui_kits/onboarding/index.html',                       chapter: 'Boas-vindas' },
  { id: 'dashboard',  label: 'Dashboard',     src: 'ui_kits/web_app/index.html?page=dashboard',           chapter: 'Painel do líder' },
  { id: 'members',    label: 'Membros',       src: 'ui_kits/web_app/index.html?page=members',             chapter: 'Painel do líder' },
  { id: 'schedules',  label: 'Escalas',       src: 'ui_kits/web_app/index.html?page=schedules',           chapter: 'Painel do líder' },
  { id: 'comms',      label: 'Comunicação',   src: 'ui_kits/web_app/index.html?page=communication',       chapter: 'Painel do líder' },
  { id: 'finance',    label: 'Financeiro',    src: 'ui_kits/web_app/index.html?page=finance',             chapter: 'Painel do líder' },
  { id: 'mobile',     label: 'App mobile',    src: 'prototype/mobile.html',                               chapter: 'Voluntário' },
];

const stage      = document.getElementById('stage');
const frame      = document.getElementById('scene-frame');
const loading    = document.getElementById('vp-loading');
const strip      = document.getElementById('scene-strip');
const btnPrev    = document.getElementById('btn-prev');
const btnNext    = document.getElementById('btn-next');
const btnFs      = document.getElementById('btn-fs');
const btnHelp    = document.getElementById('btn-help');
const helpOverlay = document.getElementById('help-overlay');
const badgeChap  = document.getElementById('badge-chapter');
const badgeScene = document.getElementById('badge-scene');

// State -----------------------------------------------------------------------
const STATE_KEY = 'dichurch:demo:state';
const savedState = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
const visited = new Set(savedState.visited || ['splash']);

let idx = 0;
// Read scene from URL hash, then localStorage, then 0
const urlIdx = (() => {
  const h = location.hash.slice(1);
  const i = SCENES.findIndex(s => s.id === h);
  return i >= 0 ? i : -1;
})();
if (urlIdx >= 0)         idx = urlIdx;
else if (savedState.idx != null) idx = savedState.idx;

// Build the scene strip ------------------------------------------------------
function buildStrip() {
  strip.innerHTML = '';
  let lastChapter = null;
  SCENES.forEach((scene, i) => {
    if (scene.chapter !== lastChapter) {
      if (lastChapter !== null) {
        const div = document.createElement('div');
        div.className = 'chapter-divider';
        strip.appendChild(div);
      }
      const lab = document.createElement('div');
      lab.className = 'chapter-label';
      lab.textContent = scene.chapter;
      strip.appendChild(lab);
      lastChapter = scene.chapter;
    }
    const btn = document.createElement('button');
    btn.className = 'scene-pill';
    btn.dataset.active = i === idx;
    btn.dataset.visited = visited.has(scene.id);
    btn.dataset.idx = i;
    btn.innerHTML = `<span class="num">${i + 1}</span><span>${scene.label}</span>`;
    btn.addEventListener('click', () => goTo(i));
    strip.appendChild(btn);
  });
}

function goTo(i, options = {}) {
  if (i < 0 || i >= SCENES.length) return;
  idx = i;
  const scene = SCENES[idx];
  visited.add(scene.id);

  // Show loading splash before iframe loads
  loading.dataset.hidden = 'false';
  frame.style.opacity = '0';
  frame.src = scene.src + (options.bust ? '#t=' + Date.now() : '');

  // Update chrome
  document.querySelectorAll('.scene-pill').forEach(p => {
    const pidx = +p.dataset.idx;
    p.dataset.active = pidx === idx;
    p.dataset.visited = visited.has(SCENES[pidx].id);
  });
  // Defer scroll so layout has settled
  requestAnimationFrame(() => {
    const active = document.querySelector(`.scene-pill[data-idx="${idx}"]`);
    if (active) active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });

  badgeChap.textContent = scene.chapter;
  badgeScene.textContent = scene.label;

  btnPrev.disabled = idx === 0;
  btnNext.disabled = idx === SCENES.length - 1;

  // Reflect in URL + localStorage
  history.replaceState(null, '', '#' + scene.id);
  localStorage.setItem(STATE_KEY, JSON.stringify({ idx, visited: [...visited] }));
}

frame.addEventListener('load', () => {
  loading.dataset.hidden = 'true';
  frame.style.opacity = '1';
});

// Navigation -----------------------------------------------------------------
btnPrev.addEventListener('click', () => goTo(idx - 1));
btnNext.addEventListener('click', () => goTo(idx + 1));

// Fullscreen toggle (just hides chrome, doesn't request browser fullscreen)
btnFs.addEventListener('click', toggleFs);
function toggleFs() {
  const next = stage.dataset.fs !== 'true';
  stage.dataset.fs = next;
}

// Help overlay
btnHelp.addEventListener('click', () => helpOverlay.dataset.open = 'true');
helpOverlay.addEventListener('click', () => helpOverlay.dataset.open = 'false');

// Keyboard shortcuts ---------------------------------------------------------
document.addEventListener('keydown', (e) => {
  // Don't capture while typing inside an iframe; iframes have their own focus.
  // Top-level focused inputs are rare here, but guard for safety.
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

  if (helpOverlay.dataset.open === 'true' && e.key !== '?') {
    helpOverlay.dataset.open = 'false';
    if (e.key === 'Escape') return;
  }

  switch (e.key) {
    case 'ArrowRight': case 'PageDown': case ' ':
      e.preventDefault(); goTo(idx + 1); break;
    case 'ArrowLeft': case 'PageUp':
      e.preventDefault(); goTo(idx - 1); break;
    case 'Home':
      e.preventDefault(); goTo(0); break;
    case 'End':
      e.preventDefault(); goTo(SCENES.length - 1); break;
    case 'f': case 'F':
      e.preventDefault(); toggleFs(); break;
    case 'Escape':
      if (stage.dataset.fs === 'true') { stage.dataset.fs = 'false'; }
      else { helpOverlay.dataset.open = 'false'; }
      break;
    case 'r': case 'R':
      e.preventDefault(); goTo(idx, { bust: true }); break;
    case '?':
      e.preventDefault();
      helpOverlay.dataset.open = helpOverlay.dataset.open === 'true' ? 'false' : 'true';
      break;
    default:
      // Number keys 1-9 jump directly to scene
      if (/^[1-9]$/.test(e.key)) {
        e.preventDefault();
        goTo(parseInt(e.key, 10) - 1);
      }
  }
});

// Listen for messages from scenes (e.g. login "Entrar" advances)
window.addEventListener('message', (e) => {
  if (!e.data || typeof e.data !== 'object') return;
  if (e.data.type === 'demo:next')     goTo(idx + 1);
  if (e.data.type === 'demo:prev')     goTo(idx - 1);
  if (e.data.type === 'demo:goto' && typeof e.data.scene === 'string') {
    const i = SCENES.findIndex(s => s.id === e.data.scene);
    if (i >= 0) goTo(i);
  }
});

// Boot -----------------------------------------------------------------------
buildStrip();
goTo(idx);
