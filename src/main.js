/* ===================== SUPABASE ===================== */
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

/* ===================== CONFIG ===================== */
const WEAPONS = {
  swatter:   { emoji: '🏓', name: '파리채',     pts: 1, cooldown: 400,  chain: false, chainRange: 0,   slow: false, slowRange: 0,   slowDur: 0,    aoe: false, aoeRange: 0,   combo: true  },
  newspaper: { emoji: '🗞️', name: '신문지',     pts: 2, cooldown: 800,  chain: false, chainRange: 0,   slow: true,  slowRange: 100, slowDur: 2500, aoe: false, aoeRange: 0,   combo: false },
  electric:  { emoji: '⚡', name: '전기모기채', pts: 1, cooldown: 500,  chain: true,  chainRange: 130, slow: false, slowRange: 0,   slowDur: 0,    aoe: false, aoeRange: 0,   combo: false },
  slipper:   { emoji: '🥿', name: '슬리퍼',    pts: 1, cooldown: 1000, chain: false, chainRange: 0,   slow: false, slowRange: 0,   slowDur: 0,    aoe: true,  aoeRange: 165, combo: false },
};

const HIT_FX = {
  swatter:   '💥',
  newspaper: '🗞️',
  electric:  '⚡',
  slipper:   '👟',
};

/* ===================== SWATTER SVG ===================== */
/* cursor size: 44×105, viewBox 0 0 44 105 */
const SWATTER_SVG_CURSOR = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 105" width="44" height="105" style="display:block"><rect x="19" y="46" width="6" height="56" rx="3" fill="#2ecc71"/><line x1="21" y1="50" x2="21" y2="98" stroke="#4ee89a" stroke-width="1" opacity="0.6"/><circle cx="22" cy="62" r="1.3" fill="#1a9050"/><circle cx="22" cy="73" r="1.3" fill="#1a9050"/><circle cx="22" cy="84" r="1.3" fill="#1a9050"/><circle cx="22" cy="95" r="1.3" fill="#1a9050"/><ellipse cx="22" cy="101" rx="3" ry="2" fill="#1a9050"/><rect x="17" y="40" width="10" height="8" rx="3" fill="#27ae60"/><path d="M5 39L4 22Q6 12 10 17Q13 7 17 14Q20 4 22 10Q24 4 27 14Q31 7 34 17Q38 12 40 22L39 39Z" fill="#e74c3c"/><path d="M4 22Q6 12 10 17Q13 7 17 14Q20 4 22 10Q24 4 27 14Q31 7 34 17Q38 12 40 22" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-linecap="round"/><line x1="7" y1="27" x2="37" y2="27" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="6" y1="32" x2="38" y2="32" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="6" y1="37" x2="38" y2="37" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="22" y1="10" x2="22" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.4"/><line x1="17" y1="14" x2="18" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.35"/><line x1="27" y1="14" x2="26" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.35"/><line x1="10" y1="17" x2="12" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.28"/><line x1="34" y1="17" x2="32" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.28"/></svg>`;

/* small size: 30×43 for buttons and HUD */
const SWATTER_SVG_SMALL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 64" width="30" height="43" style="display:block;margin:auto"><rect x="19" y="46" width="6" height="16" rx="3" fill="#2ecc71"/><rect x="17" y="40" width="10" height="8" rx="3" fill="#27ae60"/><path d="M5 39L4 22Q6 12 10 17Q13 7 17 14Q20 4 22 10Q24 4 27 14Q31 7 34 17Q38 12 40 22L39 39Z" fill="#e74c3c"/><path d="M4 22Q6 12 10 17Q13 7 17 14Q20 4 22 10Q24 4 27 14Q31 7 34 17Q38 12 40 22" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-linecap="round"/><line x1="7" y1="27" x2="37" y2="27" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="6" y1="32" x2="38" y2="32" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="6" y1="37" x2="38" y2="37" stroke="#c0392b" stroke-width="0.8" opacity="0.45"/><line x1="22" y1="10" x2="22" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.4"/><line x1="17" y1="14" x2="18" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.35"/><line x1="27" y1="14" x2="26" y2="39" stroke="#c0392b" stroke-width="0.8" opacity="0.35"/></svg>`;

/* ===================== SLIPPER SVG ===================== */
/* Portrait (vertical): toe at top, heel at bottom. viewBox 0 0 46 110.
   Nested clipPaths: outer = sole outline, inner = strap rect (stripes stay inside strap). */
function getSlipperSVG(w, h, id) {
  const extra = w <= 30 ? ';margin:auto' : '';
  /* sole: rounded toe (top) + curved sides + fully rounded heel (bottom) */
  const sole = 'M8 24 Q2 10 23 3 Q44 10 38 24 Q44 58 40 78 Q40 108 23 108 Q6 108 6 78 Q2 58 8 24Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 110" width="${w}" height="${h}" preserveAspectRatio="none" style="display:block${extra}"><defs><clipPath id="${id}"><path d="${sole}"/></clipPath><clipPath id="${id}t"><rect x="0" y="18" width="46" height="30"/></clipPath></defs><path d="${sole}" fill="#1c1c1c"/><g clip-path="url(#${id})"><rect x="0" y="18" width="46" height="30" fill="#111"/><g clip-path="url(#${id}t)"><path d="M0 21 L0 26 L46 22 L46 17Z" fill="white" opacity="0.9"/><path d="M0 30 L0 35 L46 31 L46 26Z" fill="white" opacity="0.9"/><path d="M0 39 L0 44 L46 40 L46 35Z" fill="white" opacity="0.9"/></g></g><path d="M11 25 Q23 18 35 25" stroke="#3a3a3a" stroke-width="1.5" fill="none" opacity="0.5"/></svg>`;
}
const SLIPPER_SVG_CURSOR = getSlipperSVG(36, 74, 'sc-c');
const SLIPPER_SVG_BTN    = getSlipperSVG(23, 47, 'sc-b');
const SLIPPER_SVG_HUD    = getSlipperSVG(23, 47, 'sc-h');

/* ===================== ELECTRIC SVG ===================== */
/* Orange oval racket head, white mesh + cross dividers + lightning bolt, dark handle */
function getElectricSVG(w, h, id) {
  const extra = w <= 32 ? ';margin:auto' : '';
  const full  = h > 60;
  const vbH   = full ? 105 : 64;
  const hH    = full ? 50 : 12;
  const grip  = full ? `<rect x="19.5" y="57" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="63" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="69" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="75" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="81" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="87" width="5" height="1.5" rx="0.5" fill="#444"/><rect x="19.5" y="93" width="5" height="1.5" rx="0.5" fill="#444"/><ellipse cx="22" cy="99" rx="4" ry="2.5" fill="#1a1a1a"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 ${vbH}" width="${w}" height="${h}" style="display:block${extra}"><defs><clipPath id="${id}"><ellipse cx="22" cy="24" rx="16" ry="17"/></clipPath></defs><rect x="18" y="50" width="8" height="${hH}" rx="4" fill="#2c2c2c"/>${grip}<rect x="19" y="44" width="6" height="8" rx="2" fill="#d55c10"/><ellipse cx="22" cy="24" rx="21" ry="22" fill="#f07020"/><ellipse cx="22" cy="24" rx="16" ry="17" fill="white"/><g clip-path="url(#${id})" stroke="#ccc" stroke-width="0.7"><line x1="6" y1="10" x2="38" y2="10"/><line x1="6" y1="14" x2="38" y2="14"/><line x1="6" y1="18" x2="38" y2="18"/><line x1="6" y1="22" x2="38" y2="22"/><line x1="6" y1="26" x2="38" y2="26"/><line x1="6" y1="30" x2="38" y2="30"/><line x1="6" y1="34" x2="38" y2="34"/><line x1="6" y1="38" x2="38" y2="38"/><line x1="10" y1="7" x2="10" y2="41"/><line x1="14" y1="7" x2="14" y2="41"/><line x1="18" y1="7" x2="18" y2="41"/><line x1="22" y1="7" x2="22" y2="41"/><line x1="26" y1="7" x2="26" y2="41"/><line x1="30" y1="7" x2="30" y2="41"/><line x1="34" y1="7" x2="34" y2="41"/></g><line x1="22" y1="2" x2="22" y2="46" stroke="#f07020" stroke-width="2.5"/><line x1="1" y1="24" x2="43" y2="24" stroke="#f07020" stroke-width="2.5"/><path d="M25 11 L14 26 L21 26 L16 37 L29 22 L22 22 Z" fill="#f07020"/></svg>`;
}
const ELECTRIC_SVG_CURSOR = getElectricSVG(44, 105, 'ec-c');
const ELECTRIC_SVG_BTN    = getElectricSVG(30, 44, 'ec-b');
const ELECTRIC_SVG_HUD    = getElectricSVG(30, 44, 'ec-h');

function setWeaponDisplay(weaponKey) {
  const w = WEAPONS[weaponKey];
  cursorEl.classList.remove('weapon-swatter', 'weapon-slipper', 'weapon-electric');
  if (weaponKey === 'swatter') {
    cursorEl.innerHTML    = SWATTER_SVG_CURSOR;
    weaponHudEl.innerHTML = SWATTER_SVG_SMALL;
    cursorEl.classList.add('weapon-swatter');
  } else if (weaponKey === 'slipper') {
    cursorEl.innerHTML    = SLIPPER_SVG_CURSOR;
    weaponHudEl.innerHTML = SLIPPER_SVG_HUD;
    cursorEl.classList.add('weapon-slipper');
  } else if (weaponKey === 'electric') {
    cursorEl.innerHTML    = ELECTRIC_SVG_CURSOR;
    weaponHudEl.innerHTML = ELECTRIC_SVG_HUD;
    cursorEl.classList.add('weapon-electric');
  } else {
    cursorEl.textContent    = w.emoji;
    weaponHudEl.textContent = w.emoji;
  }
}

const SCORE_COLORS = {
  swatter:   '#e74c3c',
  newspaper: '#e67e22',
  electric:  '#8e44ad',
  slipper:   '#c0392b',
};

/* SVG lovebug pair – viewBox 0 0 100 36, aspect ratio ≈ 2.78 */
const LOVEBUG_ASPECT = 100 / 36;
function getBugSVG(h) {
  const w = Math.round(h * LOVEBUG_ASPECT);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 36" width="${w}" height="${h}" style="display:block;overflow:visible">
    <!-- LEFT BUG (head faces left) -->
    <line x1="8" y1="13" x2="3" y2="7" stroke="#222" stroke-width="1.2" stroke-linecap="round"/>
    <line x1="10" y1="12" x2="6" y2="5" stroke="#222" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="3" cy="7" r="1.3" fill="#222"/>
    <circle cx="6" cy="5" r="1.3" fill="#222"/>
    <ellipse cx="10" cy="18" rx="5.5" ry="5.5" fill="#120800"/>
    <ellipse cx="21" cy="18" rx="8.5" ry="7.5" fill="#bf2800"/>
    <ellipse cx="20" cy="17" rx="7" ry="6" fill="#e03808"/>
    <ellipse cx="19" cy="15" rx="3.5" ry="2.5" fill="#f05030" opacity="0.7"/>
    <ellipse cx="37" cy="18" rx="13.5" ry="7" fill="#0c0c14"/>
    <ellipse cx="36" cy="12" rx="14" ry="5" fill="#16162a" opacity="0.93"/>
    <ellipse cx="36" cy="24" rx="13" ry="4.5" fill="#16162a" opacity="0.75"/>
    <path d="M24 11 Q37 9 49 12" stroke="#28283a" stroke-width="0.8" fill="none" opacity="0.7"/>
    <line x1="17" y1="24" x2="11" y2="32" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="22" y1="25" x2="18" y2="33" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="27" y1="25" x2="25" y2="33" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="17" y1="12" x2="11" y2="4" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="22" y1="11" x2="18" y2="3" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="27" y1="11" x2="25" y2="3" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <!-- RIGHT BUG (head faces right) -->
    <line x1="92" y1="13" x2="97" y2="7" stroke="#222" stroke-width="1.2" stroke-linecap="round"/>
    <line x1="90" y1="12" x2="94" y2="5" stroke="#222" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="97" cy="7" r="1.3" fill="#222"/>
    <circle cx="94" cy="5" r="1.3" fill="#222"/>
    <ellipse cx="90" cy="18" rx="5.5" ry="5.5" fill="#120800"/>
    <ellipse cx="79" cy="18" rx="8.5" ry="7.5" fill="#bf2800"/>
    <ellipse cx="80" cy="17" rx="7" ry="6" fill="#e03808"/>
    <ellipse cx="81" cy="15" rx="3.5" ry="2.5" fill="#f05030" opacity="0.7"/>
    <ellipse cx="63" cy="18" rx="13.5" ry="7" fill="#0c0c14"/>
    <ellipse cx="64" cy="12" rx="14" ry="5" fill="#16162a" opacity="0.93"/>
    <ellipse cx="64" cy="24" rx="13" ry="4.5" fill="#16162a" opacity="0.75"/>
    <path d="M51 11 Q63 9 76 12" stroke="#28283a" stroke-width="0.8" fill="none" opacity="0.7"/>
    <line x1="83" y1="24" x2="89" y2="32" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="78" y1="25" x2="82" y2="33" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="73" y1="25" x2="75" y2="33" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="83" y1="12" x2="89" y2="4" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="78" y1="11" x2="82" y2="3" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="73" y1="11" x2="75" y2="3" stroke="#111" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`;
}
const GAME_DURATION = 30;
const BUG_SPAWN_MS  = 450;
const BUG_LIFETIME  = 4800;
const BUG_SPEED_MIN = 0.9;
const BUG_SPEED_MAX = 2.4;
const BUG_SIZE_MIN  = 28;
const BUG_SIZE_MAX  = 44;
const MAX_BUGS      = 30;

/* ===================== STATE ===================== */
let selectedWeapon      = 'swatter';
let score               = 0;
let timeLeft            = GAME_DURATION;
let gameRunning         = false;
let bugs                = [];
let bugIdCounter        = 0;
let spawnTimer          = null;
let gameTimer           = null;
let moveTimer           = null;
let weaponCooldownUntil = 0;
let comboCount          = 0;
let comboResetTimer     = null;
let finalScore          = 0;
let playerName          = '';

/* ===================== ELEMENTS ===================== */
const cursorEl    = document.getElementById('cursor');
const gameArea    = document.getElementById('game-area');
const scoreEl     = document.getElementById('score-val');
const timerEl     = document.getElementById('timer-val');
const weaponHudEl = document.getElementById('weapon-val');
const cdOverlay   = document.getElementById('countdown-overlay');
const cdNumEl     = document.getElementById('cd-num');
const toastEl     = document.getElementById('toast');

/* ===================== CURSOR ===================== */
document.addEventListener('mousemove', e => {
  cursorEl.style.left = e.clientX + 'px';
  cursorEl.style.top  = e.clientY + 'px';
});
document.addEventListener('mouseleave', () => { cursorEl.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursorEl.style.opacity = '1'; });

const WEAPON_DESC = {
  swatter:   '빠른 연타로 벌레를 잡아라! <b>5마리 연속</b> 처치마다 보너스 <b>+1pt</b> 🎯',
  newspaper: '타격 시 <b>2점</b>! 주변 벌레를 <b>0.8초 감속</b>시켜 연속 타격이 쉬워져요 📰',
  electric:  '클릭한 벌레 주변 <b>130px</b> 내 벌레도 <b>연쇄 감전</b>! 각 +1pt ⚡',
  slipper:   '화면 <b>어디든</b> 클릭! 반경 <b>165px</b> 내 모든 벌레를 한 번에 처치 👟',
};

function updateWeaponDesc(weaponKey) {
  document.getElementById('weapon-desc').innerHTML = WEAPON_DESC[weaponKey] ?? '';
}

/* ===================== WEAPON SELECTION (start screen) ===================== */
document.getElementById('weapon-select-grid').addEventListener('click', e => {
  const btn = e.target.closest('.weapon-btn');
  if (!btn) return;
  document.querySelectorAll('#weapon-select-grid .weapon-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedWeapon = btn.dataset.weapon;
  setWeaponDisplay(selectedWeapon);
  updateWeaponDesc(selectedWeapon);
});

/* ===================== START BUTTON ===================== */
document.getElementById('start-btn').addEventListener('click', startCountdown);

/* ===================== COUNTDOWN ===================== */
function startCountdown() {
  showScreen('game-screen');
  setWeaponDisplay(selectedWeapon);

  let count = 3;
  cdOverlay.classList.remove('hidden');

  function tick() {
    cdNumEl.textContent = count === 0 ? 'GO!' : count;
    cdNumEl.classList.remove('cd-num');
    void cdNumEl.offsetWidth;
    cdNumEl.classList.add('cd-num');

    if (count < 0) {
      cdOverlay.classList.add('hidden');
      startGame();
      return;
    }
    count--;
    setTimeout(tick, 900);
  }
  tick();
}

/* ===================== GAME START ===================== */
function startGame() {
  score               = 0;
  timeLeft            = GAME_DURATION;
  bugs                = [];
  gameRunning         = true;
  weaponCooldownUntil = 0;
  comboCount          = 0;
  clearTimeout(comboResetTimer);
  scoreEl.textContent = '0';
  timerEl.textContent = GAME_DURATION;
  timerEl.classList.remove('urgent');
  resetCdBar();
  gameArea.innerHTML  = '';

  spawnTimer = setInterval(spawnBug, BUG_SPAWN_MS);
  moveTimer  = setInterval(moveBugs, 40);
  gameTimer  = setInterval(tickTimer, 1000);
  spawnBug();
}

/* ===================== TIMER ===================== */
function tickTimer() {
  timeLeft--;
  timerEl.textContent = timeLeft;
  if (timeLeft <= 10) timerEl.classList.add('urgent');
  if (timeLeft <= 0)  endGame();
}

/* ===================== BUG SPAWNING ===================== */
function spawnBug() {
  if (!gameRunning || bugs.length >= MAX_BUGS) return;

  const aW   = gameArea.clientWidth;
  const aH   = gameArea.clientHeight;
  const size = rand(BUG_SIZE_MIN, BUG_SIZE_MAX);
  const bw   = Math.round(size * LOVEBUG_ASPECT);
  const id   = ++bugIdCounter;

  const bug = {
    id,
    x:         rand(0, Math.max(0, aW - bw)),
    y:         rand(0, Math.max(0, aH - size)),
    vx:        sign() * rand(BUG_SPEED_MIN, BUG_SPEED_MAX),
    vy:        sign() * rand(BUG_SPEED_MIN, BUG_SPEED_MAX),
    size,
    bw,
    el:        null,
    alive:     true,
    slowUntil: 0,
  };

  const el = document.createElement('div');
  el.className = 'bug';
  el.id = 'bug-' + id;
  el.style.width  = bw + 'px';
  el.style.height = size + 'px';
  el.style.left = bug.x + 'px';
  el.style.top  = bug.y + 'px';
  el.style.setProperty('--fdur', (1.2 + Math.random() * 0.8) + 's');
  el.innerHTML = `<span class="bug-inner" style="cursor:none;display:block;line-height:0">${getBugSVG(size)}</span>`;

  el.addEventListener('click',      e => { e.stopPropagation(); hitBug(bug); });
  el.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); hitBug(bug); }, { passive: false });

  gameArea.appendChild(el);
  bug.el = el;
  bugs.push(bug);

  setTimeout(() => removeBug(bug), BUG_LIFETIME);
}

/* ===================== BUG MOVEMENT ===================== */
function moveBugs() {
  if (!gameRunning) return;
  const aW  = gameArea.clientWidth;
  const aH  = gameArea.clientHeight;
  const now = Date.now();

  for (const bug of bugs) {
    if (!bug.el || !bug.alive) continue;

    let speedMult = 1;
    if (bug.slowUntil > 0) {
      if (now < bug.slowUntil) {
        speedMult = 0.35;
      } else {
        bug.slowUntil = 0;
        bug.el.classList.remove('slowed');
      }
    }

    bug.x += bug.vx * speedMult;
    bug.y += bug.vy * speedMult;

    if (bug.x < 0)            { bug.x = 0;            bug.vx =  Math.abs(bug.vx); }
    if (bug.x > aW - bug.bw) { bug.x = aW - bug.bw; bug.vx = -Math.abs(bug.vx); }
    if (bug.y < 0)            { bug.y = 0;            bug.vy =  Math.abs(bug.vy); }
    if (bug.y > aH - bug.size){ bug.y = aH - bug.size;bug.vy = -Math.abs(bug.vy); }

    if (Math.random() < 0.012) bug.vx += (Math.random() - 0.5) * 0.6;
    if (Math.random() < 0.012) bug.vy += (Math.random() - 0.5) * 0.6;

    const spd = Math.hypot(bug.vx, bug.vy);
    if (spd > BUG_SPEED_MAX) { bug.vx = bug.vx / spd * BUG_SPEED_MAX; bug.vy = bug.vy / spd * BUG_SPEED_MAX; }
    if (spd < BUG_SPEED_MIN) { bug.vx = bug.vx / spd * BUG_SPEED_MIN; bug.vy = bug.vy / spd * BUG_SPEED_MIN; }

    bug.el.style.left = bug.x + 'px';
    bug.el.style.top  = bug.y + 'px';
  }
}

function removeBug(bug) {
  if (!bug.alive) return;
  bug.alive = false;
  const idx = bugs.indexOf(bug);
  if (idx !== -1) bugs.splice(idx, 1);
  if (bug.el) { bug.el.remove(); bug.el = null; }
}

/* ===================== AUDIO ===================== */
let audioCtx = null;
let _masterGain = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    _masterGain = audioCtx.createGain();

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS) {
      // Route through <audio> element so iOS treats it as media playback,
      // which bypasses the silent/ringer switch.
      try {
        const streamDest = audioCtx.createMediaStreamDestination();
        _masterGain.connect(streamDest);
        const el = document.createElement('audio');
        el.srcObject = streamDest.stream;
        el.volume = 1;
        document.body.appendChild(el);
        el.play().catch(() => {});
      } catch (_) {
        _masterGain.connect(audioCtx.destination);
      }
    } else {
      _masterGain.connect(audioCtx.destination);
    }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playHitSound(weaponKey) {
  try {
    const ctx = getAudioCtx();
    const t   = ctx.currentTime;

    if (weaponKey === 'swatter') {
      const buf  = ctx.createBuffer(1, ctx.sampleRate * 0.07, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const filt = ctx.createBiquadFilter(); filt.type = 'highpass'; filt.frequency.value = 1800;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.6, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      src.connect(filt); filt.connect(gain); gain.connect(_masterGain); src.start();

    } else if (weaponKey === 'newspaper') {
      const buf  = ctx.createBuffer(1, ctx.sampleRate * 0.13, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 1.5;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.frequency.value = 650; filt.Q.value = 1.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.75, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      src.connect(filt); filt.connect(gain); gain.connect(_masterGain); src.start();

    } else if (weaponKey === 'electric') {
      const osc = ctx.createOscillator(); osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.18);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.22, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain); gain.connect(_masterGain); osc.start(t); osc.stop(t + 0.18);

    } else if (weaponKey === 'slipper') {
      const buf  = ctx.createBuffer(1, ctx.sampleRate * 0.16, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 1.2;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 380;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.8, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      src.connect(filt); filt.connect(gain); gain.connect(_masterGain); src.start();
    }
  } catch {}
}

/* ===================== HIT LOGIC ===================== */
function hitBug(bug) {
  if (!gameRunning || !bug.alive) return;
  const w   = WEAPONS[selectedWeapon];
  const now = Date.now();

  if (now < weaponCooldownUntil) return;
  playHitSound(selectedWeapon);
  if (w.cooldown > 0) {
    weaponCooldownUntil = now + w.cooldown;
    showCooldownRing();
    triggerCdBar(w.cooldown);
  }

  const cx = bug.x + bug.bw / 2;
  const cy = bug.y + bug.size / 2;
  showHitFx(cx, cy, false);

  /* ---- SLIPPER: AOE from clicked bug position ---- */
  if (w.aoe) {
    const inRange = bugs
      .filter(b => b.alive && distanceSq(b, cx, cy) < w.aoeRange ** 2)
      .sort((a, b_) => a === bug ? -1 : b_ === bug ? 1 : 0);
    inRange.forEach((b, i) => {
      setTimeout(() => {
        if (!b.alive) return;
        showHitFx(b.x + b.size / 2, b.y + b.size / 2, false);
        showScorePop(b.x + b.size / 2, b.y + b.size / 2, '+1', SCORE_COLORS.slipper);
        addScore(1);
        removeBug(b);
      }, i * 70);
    });
    return;
  }

  /* ---- SWATTER: combo bonus ---- */
  let bonus = 0;
  if (w.combo) {
    clearTimeout(comboResetTimer);
    comboCount++;
    comboResetTimer = setTimeout(() => { comboCount = 0; }, 2000);
    if (comboCount >= 5) {
      bonus = 1;
      const cnt = comboCount;
      comboCount = 0;
      showComboFx(cx, cy, cnt);
    } else {
      showComboPending(cx, cy, comboCount);
    }
  }

  const pts = w.pts + bonus;
  showScorePop(cx, cy, '+' + pts, SCORE_COLORS[selectedWeapon]);
  addScore(pts);
  removeBug(bug);

  /* ---- ELECTRIC: chain kill ---- */
  if (w.chain) {
    const nearby = bugs.filter(b => b.alive && distanceSq(b, cx, cy) < w.chainRange ** 2);
    nearby.forEach((b, i) => {
      setTimeout(() => {
        if (!b.alive) return;
        const bx = b.x + b.size / 2;
        const by = b.y + b.size / 2;
        showHitFx(bx, by, true);
        showScorePop(bx, by, '+1', SCORE_COLORS.electric);
        addScore(1);
        removeBug(b);
      }, (i + 1) * 130);
    });
  }

  /* ---- NEWSPAPER: slow nearby bugs ---- */
  if (w.slow) {
    const slowUntil = now + w.slowDur;
    const ring = document.createElement('div');
    ring.className = 'slow-ring';
    ring.style.left = cx + 'px';
    ring.style.top  = cy + 'px';
    gameArea.appendChild(ring);
    setTimeout(() => ring.remove(), 500);

    bugs.filter(b => b.alive && distanceSq(b, cx, cy) < w.slowRange ** 2)
      .forEach(b => {
        b.slowUntil = slowUntil;
        b.el && b.el.classList.add('slowed');
      });
  }
}

/* gameArea click: slipper AOE on empty space */
gameArea.addEventListener('click', e => {
  if (!gameRunning || e.target !== gameArea) return;
  if (selectedWeapon !== 'slipper') return;
  const now = Date.now();
  if (now < weaponCooldownUntil) return;
  playHitSound('slipper');
  weaponCooldownUntil = now + WEAPONS.slipper.cooldown;

  const rect = gameArea.getBoundingClientRect();
  const cx   = e.clientX - rect.left;
  const cy   = e.clientY - rect.top;
  showHitFx(cx, cy, false);
  showCooldownRing();
  triggerCdBar(WEAPONS.slipper.cooldown);

  bugs.filter(b => b.alive && distanceSq(b, cx, cy) < WEAPONS.slipper.aoeRange ** 2)
    .forEach((b, i) => {
      setTimeout(() => {
        if (!b.alive) return;
        showHitFx(b.x + b.size / 2, b.y + b.size / 2, false);
        showScorePop(b.x + b.size / 2, b.y + b.size / 2, '+1', SCORE_COLORS.slipper);
        addScore(1);
        removeBug(b);
      }, i * 70);
    });
});

gameArea.addEventListener('touchstart', e => {
  if (!gameRunning) return;
  if (selectedWeapon !== 'slipper') return;
  const now = Date.now();
  if (now < weaponCooldownUntil) return;
  playHitSound('slipper');
  weaponCooldownUntil = now + WEAPONS.slipper.cooldown;

  const touch = e.touches[0];
  const rect  = gameArea.getBoundingClientRect();
  const cx    = touch.clientX - rect.left;
  const cy    = touch.clientY - rect.top;
  showHitFx(cx, cy, false);

  bugs.filter(b => b.alive && distanceSq(b, cx, cy) < WEAPONS.slipper.aoeRange ** 2)
    .forEach((b, i) => {
      setTimeout(() => {
        if (!b.alive) return;
        showHitFx(b.x + b.size / 2, b.y + b.size / 2, false);
        showScorePop(b.x + b.size / 2, b.y + b.size / 2, '+1', SCORE_COLORS.slipper);
        addScore(1);
        removeBug(b);
      }, i * 70);
    });
}, { passive: true });

function addScore(pts) {
  score += pts;
  scoreEl.textContent = score;
}

function distanceSq(bug, cx, cy) {
  const dx = (bug.x + bug.bw / 2) - cx;
  const dy = (bug.y + bug.size / 2) - cy;
  return dx * dx + dy * dy;
}

/* ===================== EFFECTS ===================== */
function showHitFx(x, y, isChain) {
  const splat = document.createElement('div');
  splat.className = 'splat-effect';
  splat.style.left = x + 'px';
  splat.style.top  = y + 'px';
  splat.textContent = isChain ? '✨' : HIT_FX[selectedWeapon];
  gameArea.appendChild(splat);
  setTimeout(() => splat.remove(), 550);

  if (selectedWeapon === 'electric') {
    const ring = document.createElement('div');
    ring.className = 'zap-ring';
    ring.style.left   = x + 'px';
    ring.style.top    = y + 'px';
    ring.style.width  = (isChain ? 60 : 140) + 'px';
    ring.style.height = (isChain ? 60 : 140) + 'px';
    gameArea.appendChild(ring);
    setTimeout(() => ring.remove(), 450);
  }
}

function showScorePop(x, y, text, color) {
  const el = document.createElement('div');
  el.className = 'score-pop';
  el.style.left  = x + 'px';
  el.style.top   = y + 'px';
  el.style.color = color;
  el.textContent = text;
  gameArea.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function showComboFx(x, y, count) {
  const el = document.createElement('div');
  el.className = 'combo-fx';
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  el.textContent = count + ' 콤보! 🔥';
  gameArea.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function showComboPending(x, y, count) {
  const el = document.createElement('div');
  el.className = 'combo-pending';
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  el.textContent = count + ' combo';
  gameArea.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function showCooldownRing() {
  const ring = document.createElement('div');
  ring.className = 'cooldown-ring';
  ring.style.left = cursorEl.style.left || '50%';
  ring.style.top  = cursorEl.style.top  || '50%';
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 600);
}

function triggerCdBar(duration) {
  const fill = document.getElementById('cd-bar-fill');
  fill.style.transition = 'none';
  fill.style.width = '100%';
  void fill.offsetWidth;
  fill.style.transition = `width ${duration}ms linear`;
  fill.style.width = '0%';
}

function resetCdBar() {
  const fill = document.getElementById('cd-bar-fill');
  fill.style.transition = 'none';
  fill.style.width = '0%';
}

/* ===================== END GAME ===================== */
function endGame() {
  gameRunning = false;
  clearInterval(spawnTimer);
  clearInterval(moveTimer);
  clearInterval(gameTimer);
  clearTimeout(comboResetTimer);
  finalScore = score;

  bugs.forEach(b => removeBug(b));

  showScreen('name-screen');
  document.getElementById('ns-score-val').textContent = finalScore;
  setTimeout(() => document.getElementById('ns-name-input').focus(), 200);
}

/* ===================== NAME ENTRY ===================== */
document.getElementById('ns-name-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') submitScore();
});
document.getElementById('confirm-btn').addEventListener('click', submitScore);
document.getElementById('skip-btn').addEventListener('click', () => {
  playerName = '익명의 버그헌터';
  showResultScreen(); // no score saved
});

async function submitScore() {
  const raw = document.getElementById('ns-name-input').value.trim();
  playerName = raw || '익명의 버그헌터';
  await saveScore(playerName, finalScore);
  showResultScreen();
}

/* ===================== LEADERBOARD / STORAGE ===================== */
let _cachedAllArr   = [];
let _cachedTodayArr = [];

async function saveScore(name, sc) {
  try {
    await supabase.from('scores').insert({ name, score: sc, weapon: selectedWeapon });
  } catch {}
}

async function loadAlltimeScores() {
  try {
    const { data } = await supabase
      .from('scores')
      .select('name, score')
      .order('score', { ascending: false })
      .limit(100);
    return data || [];
  } catch { return []; }
}

async function loadTodayScores() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  try {
    const { data } = await supabase
      .from('scores')
      .select('name, score')
      .gte('created_at', start.toISOString())
      .order('score', { ascending: false })
      .limit(20);
    return data || [];
  } catch { return []; }
}

async function showResultScreen() {
  showScreen('result-screen');
  document.getElementById('rs-score-val').textContent = finalScore;

  const loading = '<div style="text-align:center;color:#ccc;font-size:0.78rem;padding:0.5rem">로딩 중...</div>';
  document.getElementById('lb-today').innerHTML   = loading;
  document.getElementById('lb-alltime').innerHTML = loading;
  document.getElementById('rs-rank-badge').textContent = '';

  const [allArr, todayArr] = await Promise.all([loadAlltimeScores(), loadTodayScores()]);
  _cachedAllArr   = allArr;
  _cachedTodayArr = todayArr;

  const myRank = allArr.findIndex(s => s.name === playerName && s.score === finalScore) + 1;
  const badge  = document.getElementById('rs-rank-badge');
  if      (myRank === 1) badge.textContent = '🥇 역대 1위!';
  else if (myRank === 2) badge.textContent = '🥈 역대 2위!';
  else if (myRank === 3) badge.textContent = '🥉 역대 3위!';
  else if (myRank <= 10) badge.textContent = `🏆 역대 ${myRank}위!`;
  else                   badge.textContent = `전체 ${myRank}위`;

  renderLb('lb-today',   todayArr.slice(0, 5));
  renderLb('lb-alltime', allArr.slice(0, 5));
}

const RANK_EMOJI = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
const RANK_CLASS = ['r1', 'r2', 'r3', '', ''];

function renderLb(id, scores) {
  const cont = document.getElementById(id);
  if (!scores.length) {
    cont.innerHTML = '<div style="text-align:center;color:#ccc;font-size:0.78rem;padding:0.5rem">아직 기록이 없어요</div>';
    return;
  }
  cont.innerHTML = scores.map((s, i) => {
    const isMe = s.name === playerName && s.score === finalScore;
    return `<div class="lb-row${isMe ? ' me' : ''}">
      <span class="lb-rank ${RANK_CLASS[i]}">${RANK_EMOJI[i] || (i + 1) + '.'}  </span>
      <span class="lb-name" title="${esc(s.name)}">${esc(s.name)}${isMe ? ' 👈' : ''}</span>
      <span class="lb-sc">${s.score}</span>
    </div>`;
  }).join('');
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ===================== SHARE ===================== */
document.getElementById('share-btn').addEventListener('click', shareResult);

async function shareResult() {
  const w    = WEAPONS[selectedWeapon];
  const text =
    `🪰 러브버그 박멸 대작전!\n` +
    `나는 30초 동안 ${w.emoji} ${w.name}(으)로\n` +
    `러브버그 ${finalScore}마리를 해치웠어요! 🏆\n` +
    `#러브버그박멸 #러브버그대작전`;

  // Copy text immediately (user-gesture context, before any await)
  _silentCopy(text);

  let blob = null;
  try { blob = await generateResultImage(); } catch {}

  if (blob) {
    const file = new File([blob], '러브버그결과.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: '러브버그 박멸 대작전!', text });
        showToast('📤 공유 완료! 텍스트도 복사됐어요!');
        return;
      } catch {}
    }
    /* fallback: download PNG */
    const url = URL.createObjectURL(blob);
    const a   = document.createElement('a');
    a.href = url; a.download = '러브버그결과.png'; a.click();
    URL.revokeObjectURL(url);
    showToast('📥 이미지 저장 + 텍스트 복사됐어요!');
    return;
  }

  showToast('📋 클립보드에 복사되었어요!');
}

function _silentCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {}
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
}

function generateResultImage() {
  const W = 400, H = 580;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  const allArr   = _cachedAllArr;
  const todayArr = _cachedTodayArr;
  const myRank   = allArr.findIndex(s => s.name === playerName && s.score === finalScore) + 1;
  const w        = WEAPONS[selectedWeapon];

  /* background */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1a0a2e');
  bg.addColorStop(1, '#0d1b2a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  /* border */
  ctx.strokeStyle = 'rgba(255,100,100,0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  /* corner bugs */
  ctx.font = '22px serif';
  ['20,38','360,38','20,570','360,570'].forEach(p => {
    const [x, y] = p.split(',').map(Number);
    ctx.fillText('🐞', x, y);
  });

  ctx.textAlign = 'center';

  /* title */
  ctx.font = 'bold 19px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('🪰 러브버그 박멸 대작전!', W / 2, 72);

  /* score */
  ctx.font = 'bold 88px sans-serif';
  ctx.fillStyle = '#ff6b6b';
  ctx.fillText(String(finalScore), W / 2, 178);

  ctx.font = '20px sans-serif';
  ctx.fillStyle = '#ddaaaa';
  ctx.fillText('마리 잡음!', W / 2, 210);

  /* rank badge */
  let rankText = '';
  if      (myRank === 1) rankText = '🥇 역대 1위!';
  else if (myRank === 2) rankText = '🥈 역대 2위!';
  else if (myRank === 3) rankText = '🥉 역대 3위!';
  else if (myRank <= 10) rankText = `🏆 역대 ${myRank}위!`;
  else if (myRank > 0)   rankText = `📊 전체 ${myRank}위`;

  if (rankText) {
    ctx.font = 'bold 26px sans-serif';
    ctx.fillStyle = '#ffd700';
    ctx.fillText(rankText, W / 2, 258);
  }

  /* weapon */
  ctx.font = '17px sans-serif';
  ctx.fillStyle = '#aaaacc';
  ctx.fillText(`${w.emoji} ${w.name} 사용`, W / 2, 296);

  /* divider */
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(50, 318); ctx.lineTo(W - 50, 318);
  ctx.stroke();

  /* today leaderboard */
  ctx.font = 'bold 14px sans-serif';
  ctx.fillStyle = '#999999';
  ctx.fillText('📅 오늘의 순위', W / 2, 346);

  const top3 = todayArr.slice(0, 3);
  if (top3.length) {
    top3.forEach((s, i) => {
      const isMe = s.name === playerName && s.score === finalScore;
      const name = s.name.length > 9 ? s.name.slice(0, 9) + '…' : s.name;
      ctx.font = isMe ? 'bold 16px sans-serif' : '15px sans-serif';
      ctx.fillStyle = isMe ? '#ff9999' : '#cccccc';
      ctx.fillText(`${RANK_EMOJI[i]} ${name}  ${s.score}pt`, W / 2, 378 + i * 30);
    });
  } else {
    ctx.font = '13px sans-serif';
    ctx.fillStyle = '#555';
    ctx.fillText('아직 기록이 없어요', W / 2, 378);
  }

  /* hashtags */
  ctx.font = '12px sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillText('#러브버그박멸 #러브버그대작전', W / 2, H - 18);

  return new Promise((resolve, reject) =>
    canvas.toBlob(b => b ? resolve(b) : reject(), 'image/png')
  );
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast('📋 클립보드에 복사되었어요!'))
      .catch(() => execCopy(text));
  } else {
    execCopy(text);
  }
}

function execCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  try {
    document.execCommand('copy');
    showToast('📋 클립보드에 복사되었어요!');
  } catch {
    showToast('❌ 복사에 실패했어요.');
  }
  document.body.removeChild(ta);
}

/* ===================== RESET ===================== */
document.getElementById('again-btn').addEventListener('click', resetGame);

function resetGame() {
  document.getElementById('ns-name-input').value = '';
  setWeaponDisplay(selectedWeapon);
  showScreen('start-screen');
}

/* ===================== UTILS ===================== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function rand(min, max) { return min + Math.random() * (max - min); }
function sign()          { return Math.random() < 0.5 ? 1 : -1; }

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ===================== INIT ===================== */
setWeaponDisplay(selectedWeapon);
updateWeaponDesc(selectedWeapon);
document.getElementById('swatter-btn-icon').innerHTML  = SWATTER_SVG_SMALL;
document.getElementById('slipper-btn-icon').innerHTML = SLIPPER_SVG_BTN;
document.getElementById('electric-btn-icon').innerHTML = ELECTRIC_SVG_BTN;
document.getElementById('title-emoji').innerHTML      = getBugSVG(40);
