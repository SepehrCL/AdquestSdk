// تکه‌های مشترک صفحه‌ها
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const PATHS = {
  lock: 'M7.500 11V8a4.500 4.500 0 0 1 9 0v3M7 11h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z',
  users: 'M9 11.500a3.700 3.700 0 1 0 0-7.400a3.700 3.700 0 0 0 0 7.400M2.500 20c0-3.300 2.900-5.500 6.500-5.500s6.500 2.200 6.500 5.500M16 4.500a3.600 3.600 0 0 1 0 6.700M18.300 15c2 .8 3.200 2.600 3.200 5',
  chat: 'M7.5 18.5L4 21.500V6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500V16a2.500 2.500 0 0 1-2.500 2.500z',
  right: 'M9 5l7 7-7 7', left: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5',
  info: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 11v5.500M12 7.500v.1',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7.5V12l3 2',
  route: 'M6.5 20a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5M17.5 9a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5M9 17.5h6a3.25 3.25 0 0 0 0-6.5H9a2.25 2.25 0 0 1 0-4.5h6',
  clap: 'M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10l-.8-3.2L18.6 3l.9 3.2zM8 6l2.4 2.6M13 4.6l2.4 2.6',
  chart: 'M4 19.500h16M6.500 15.500l4-4.500 3.200 3L19 7M14.800 7H19v4.200',
  plane: 'M10.500 3.900a1.500 1.500 0 0 1 3 0v5.300l7 4.300v2.200l-7-2v4l2.200 1.700V21L12 20l-3.700 1v-1.600l2.200-1.700v-4l-7 2v-2.200l7-4.300z',
  tune: 'M4 8h8.500M17.500 8H20M4 16h2.500M11.500 16H20M15 5.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5M9 13.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5',
  gift: 'M4 11h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1.5C6 7 9 7 12 7c3 0 6 0 6-1.5C18 3 14 3 12 7',
  history: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5M12 8v4.3l3 1.7',
  ticket: 'M4 6.5h16v3.6a2 2 0 0 0 0 3.8v3.6H4v-3.6a2 2 0 0 0 0-3.8zM14.5 7v2M14.5 11v2M14.5 15v2',
  cal: 'M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 10.5h16M8.5 3v4M15.5 3v4',
  ask: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5l-4 3.5V17H6a2 2 0 0 1-2-2zM10 8.7a2 2 0 1 1 3 1.7c-.7.4-1 .7-1 1.3M12 14.1h.01',
  copy: 'M9 9h10v11H9zM5 15V4h10', share: 'M12 15V4M8 7.5L12 3.5l4 4M5 13v6h14v-6',
  sound: 'M4 10v4h3l5 4V6l-5 4zM16 9.5a4 4 0 0 1 0 5M18.5 7a8 8 0 0 1 0 10', mute: 'M4 10v4h3l5 4V6l-5 4zM16.5 9.5l5 5M21.5 9.5l-5 5',
  send: 'M4 12L20 4.5l-3 7.5 3 7.5zM4 12h13', // رو به چپ، چون نوشته فارسیه
  open: 'M7.500 11V8a4.500 4.500 0 0 1 8.600-1.800M7 11h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z', full: 'M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3',
  minus: 'M6 12h12', plus: 'M6 12h12M12 6v12', play: 'M8 5l11 7-11 7z', pause: 'M8.5 5v14M15.5 5v14', again: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5',
};
const icon = (n, s = 22, w = 2) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${PATHS[n]}"/></svg>`;
const tokenIcon = (s = 18) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#F5B02E"/><circle cx="12" cy="12" r="8.3" fill="#C67D12"/><path d="M12 5.6l1.9 4 4.4.5-3.3 3 .9 4.3L12 15.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z" fill="#FFF1DC"/></svg>`;
// هدیه‌ی صاف و کوچیک، هم‌خانواده‌ی سکه و جم؛ روبانش رنگ برنده
const giftIcon = (s = 18) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 7C9.500 2.200 5.200 1.800 5.200 4.500 5.200 6.600 8.500 7 12 7c3.500 0 6.800-.4 6.800-2.500C18.800 1.800 14.500 2.200 12 7z" fill="none" stroke="var(--main)" stroke-width="2.200" stroke-linejoin="round"/><path d="M3 11h18v9.500a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#F5B02E"/><rect x="1.500" y="7" width="21" height="5.200" rx="1.600" fill="#FFC95C"/><path d="M10 7h4v15.500h-4z" fill="var(--main)"/></svg>`;
const gemIcon = (s = 18) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M6.5 3h11L23 9.5 12 22 1 9.5z" fill="#8B6CFF"/><path d="M6.5 3L1 9.5h22L17.5 3z" fill="#B7A2FF"/><path d="M12 3L7.5 9.5 12 22l4.5-12.5z" fill="#DDD2FF" opacity=".75"/></svg>`;
// مشخصات کوتاه با آیکون، مثل ساعت + «۲۸ ثانیه»
const tags = (xs, s = 16) => `<span class="tags">${xs.map(([i, t]) => `<span>${icon(i, s)}${t}</span>`).join('')}</span>`;
const plus = (n) => `<span dir="ltr">${n < 0 ? '<i class="mn"></i>' : '+'}${fa(Math.abs(n))}</span>`; // فونت برند منفی نداره، خطش رو css می‌کشه

// استیکرها. دستکش و پاپ‌کورن چندلایه‌ان تا جدا حرکت کنن.
const img = (n, c = '') => `<img src="${asset(`art/${n}.${DATA.artType || 'png'}`)}" alt="" draggable="false" class="${c}">`;
function sticker(art) {
  if (art === 'gloves') return `<span class="stk stk-gloves">${img('gloves-burst', 'g-burst')}${img('gloves-red', 'g-red')}${img('gloves-amber', 'g-amber')}</span>`;
  if (art === 'popcorn') return `<span class="stk stk-popcorn">${img('kernel', 'k k1')}${img('kernel', 'k k2')}${img('kernel', 'k k3')}${img('popcorn', 'base')}</span>`;
  return `<span class="stk stk-${art}">${img(art, 'base')}</span>`;
}
const beam = (cls = '') => `<i class="beam ${cls}" aria-hidden="true"></i>`;

const round = (name, label, act, cls = '') => `<button type="button" class="round ${cls}" data-act="${act}" aria-label="${label}">${icon(name)}</button>`;
const btn = (label, act, cls = 'primary', attrs = '') => `<button type="button" class="btn ${cls}" data-act="${act}" ${attrs}>${label}</button>`;
const balance = () => `<button type="button" class="balance" data-act="purse" aria-label="${fa(Store.s.tokens)} توکن${shopOn() ? ` و ${fa(Store.s.gems)} جم` : ''} داری"><span id="b-tok">${tokenIcon(20)}<b>${fa(Store.s.tokens)}</b></span>${shopOn() ? `<span id="b-gem">${gemIcon(20)}<b>${fa(Store.s.gems)}</b></span>` : ''}</button>`;
const menuAt = () => ((DATA.demo && Store.s.menu) || DATA.menu) === 'top' ? 'top' : 'bottom';
const menuIcon = (at) => `<svg class="i" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M9 ${at === 'top' ? 7 : 17}h6" stroke-width="3" stroke-linecap="round"/></svg>`;
// فقط برای نسخه‌ی نمایشی: عوض کردن برند، انتخاب جای منو، و برگردوندن توکن، جم، بلیت‌ها و مأموریت‌ها به حالت شروع
const brandSeg = () => { const ids = Object.keys(BRANDS); return ids.length < 2 ? '' : `<div class="mseg mseg-b" role="group" aria-label="برند">${ids.map((k) => `<button type="button" data-act="brand:${k}" aria-pressed="${k === DATA.id}"><i style="background:${BRANDS[k].theme.main}"></i>${BRANDS[k].name}</button>`).join('')}</div>`; };
// تایمر زنده‌ی قرعه‌کشی، همیشه سه تا عدد: تا روزی مونده روز و ساعت و دقیقه، روز آخر ساعت و دقیقه و ثانیه.
// فقط روی بنر و توی صفحه‌ی خود قرعه‌کشیه و هر ثانیه tick توی app.js عوضش می‌کنه
const two = (n) => faText(String(n).padStart(2, '0'));
const leftOf = (end) => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
const cells = ([d, h, m, s]) => (d ? [[fa(d), 'روز'], [two(h), 'ساعت'], [two(m), 'دقیقه']] : [[two(h), 'ساعت'], [two(m), 'دقیقه'], [two(s), 'ثانیه']]);
const timer = (r) => {
  const end = +new Date(r.drawAt), p = leftOf(end);
  return `<span class="tm-big${p[0] ? '' : ' soon'}" data-end="${end}"><span class="sr">${raffleLeft(r)}</span>${cells(p).map(([n, u]) => `<span class="tm-c" aria-hidden="true"><b>${n}</b><small>${u}</small></span>`).join('')}</span>`;
};
// توی لیست‌ها شمارش نداریم، فقط تاریخش: «۱۸ دی». زمانش که برسه، tick صفحه رو تازه می‌کنه
const dateTag = (r) => `<span class="tm" data-end="${+new Date(r.drawAt)}">${icon('cal', 16)}${drawDay(r)}</span>`;
const header = () => `<header class="head">${round('right', `برگشت به ${DATA.name}`, 'close')}<img class="logo" src="${asset(DATA.logo)}" alt="${DATA.name}"><i class="grow"></i>${balance()}</header>`;
const codeBox = (label, code) => `<div class="code"><span><small>${label}</small><b dir="ltr">${esc(code)}</b></span><button type="button" class="copy" data-act="copy:${esc(code)}">${icon('copy', 18)}<span>کپی</span></button></div>`;
// قاب جایزه: عکس، گیف یا ویدیو؛ اگه نبود متن کوتاه؛ اگه اونم نبود آیکون هدیه
function pic(x) {
  const inner = !x.image ? (x.label ? `<b>${x.label}</b>` : icon('gift', 40, 1.7)) : /\.(mp4|webm)$/i.test(x.image) ? `<video src="${asset(x.image)}" autoplay muted loop playsinline></video>` : `<img src="${asset(x.image)}" alt="" draggable="false">`;
  return `<span class="pic t-${x.tone || 'main'}">${inner}</span>`;
}
document.addEventListener('error', (e) => { const p = e.target.closest?.('.pic'); if (p) p.innerHTML = icon('gift', 40, 1.7); }, true); // عکس خراب

function toast(text) {
  $('.toast')?.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text; $('#app').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2200);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); } catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { /* اجازه نداد */ } a.remove(); if (!ok) return false;
  }
  return true;
}

// برگه‌ی پایین صفحه. فقط بالاترین لایه کار می‌کنه و بقیه تا بسته شدنش خاموشن
const layers = () => $$('.sheet-wrap:not(.out)');
function layer() {
  const xs = layers(), top = xs[xs.length - 1], n = $('.nav');
  $$('.view:not(.leaving)').forEach((e) => { e.inert = !!top || e.classList.contains('dk-under'); }); n.inert = !!top || n.classList.contains('off'); const adm = $('.adm-b'); if (adm) adm.inert = !!top; const sd = $('.dk-side'); if (sd) sd.inert = !!top || sd.classList.contains('off'); xs.forEach((x) => { x.inert = x !== top; });
}
const GRAB = '<i class="grab" aria-hidden="true"></i>', SHUT = `<button type="button" class="shut" aria-label="بستن">${icon('x', 20, 2)}</button>`;
function dropLayer(w, now) { w.classList.add('out'); $('.sheet', w).style.transform = ''; layer(); if (now || calm.matches) w.remove(); else setTimeout(() => w.remove(), 260); }
// بستن برگه: ضربدر، زدن بیرونش، یا کشیدنش به پایین
function pull(w, close) {
  const s = $('.sheet', w); let y = null, d = 0, t = 0, moved = false;
  const start = (v) => { y = v; d = 0; t = Date.now(); moved = false; };
  const drag = (v) => { d = Math.max(0, v - y); if (d > 6) moved = true; s.style.transition = 'none'; s.style.transform = moved ? `translateY(${d}px)` : ''; return moved; };
  const end = () => { if (y == null) return; y = null; s.style.transition = ''; if (moved && (d > s.offsetHeight * 0.3 || (d > 40 && d / (Date.now() - t) > 0.5))) close(); else s.style.transform = ''; };
  w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('.shut') || (e.target.closest('.grab') && !moved)) close(); });
  s.addEventListener('touchstart', (e) => { const box = $('.pop-in', s) || s; y = null; moved = false; if (e.touches.length === 1 && (box.scrollTop <= 0 || e.target.closest('.grab')) && !e.target.closest('input, select')) start(e.touches[0].clientY); }, { passive: true });
  s.addEventListener('touchmove', (e) => { if (y == null) return; const v = e.touches[0].clientY; if (!moved && v < y) { y = null; return; } if (drag(v) && e.cancelable) e.preventDefault(); }, { passive: false });
  s.addEventListener('touchend', end); s.addEventListener('touchcancel', end);
  s.addEventListener('pointerdown', (e) => { moved = false; if (e.pointerType === 'mouse' && e.target.closest('.grab')) start(e.clientY); });
  w.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && y != null) drag(e.clientY); });
  w.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') end(); }); w.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') end(); });
}
let sheetOff = null;
// x: false برای سؤال‌هایی که خودشون دکمه‌ی انصراف دارن. over: روی برگه‌ی باز میاد و با بستنش، همون برگه می‌مونه
function sheet(html, { onAct, label = '', x = true, cls = '', over = false } = {}) {
  const below = over ? sheetOff : null; if (!over) closeSheet(true);
  const from = document.activeElement, w = document.createElement('div');
  w.className = `sheet-wrap ${cls}`; w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${label}">${x ? SHUT : ''}${GRAB}${html}</div>`;
  $('#app').append(w); layer(); pull(w, () => closeSheet()); if (wide()) ticketArrows(w);
  sheetOff = (now) => {
    sheetOff = below; dropLayer(w, now); if (now) below?.(true);
    if (from?.isConnected) from.focus({ preventScroll: true });
  };
  if (onAct) w.addEventListener('click', (e) => { const b = e.target.closest('[data-sheet]'); if (b) onAct(b.dataset.sheet, w, b); });
  ($('input, select', w) || $('button:not(.shut, .tix-a *)', w))?.focus({ preventScroll: true });
  return w;
}
function closeSheet(now) { sheetOff?.(now); }
