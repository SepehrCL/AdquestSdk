// تکه‌های مشترک صفحه‌ها
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const PATHS = {
  right: 'M9 5l7 7-7 7', left: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7.5V12l3 2',
  route: 'M6.5 20a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5M17.5 9a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5M9 17.5h6a3.25 3.25 0 0 0 0-6.5H9a2.25 2.25 0 0 1 0-4.5h6',
  clap: 'M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10l-.8-3.2L18.6 3l.9 3.2zM8 6l2.4 2.6M13 4.6l2.4 2.6',
  gift: 'M4 11h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1.5C6 7 9 7 12 7c3 0 6 0 6-1.5C18 3 14 3 12 7',
  wallet: 'M4 7a2 2 0 0 1 2-2h11v3M4 7v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2H5a1 1 0 0 1-1-1M16 13.5h.01',
  ticket: 'M4 6.5h16v3.6a2 2 0 0 0 0 3.8v3.6H4v-3.6a2 2 0 0 0 0-3.8zM14.5 7v2M14.5 11v2M14.5 15v2',
  ask: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5l-4 3.5V17H6a2 2 0 0 1-2-2zM10 8.7a2 2 0 1 1 3 1.7c-.7.4-1 .7-1 1.3M12 14.1h.01',
  copy: 'M9 9h10v11H9zM5 15V4h10', share: 'M12 15V4M8 7.5L12 3.5l4 4M5 13v6h14v-6',
  sound: 'M4 10v4h3l5 4V6l-5 4zM16 9.5a4 4 0 0 1 0 5M18.5 7a8 8 0 0 1 0 10', mute: 'M4 10v4h3l5 4V6l-5 4zM16.5 9.5l5 5M21.5 9.5l-5 5',
  minus: 'M6 12h12', plus: 'M6 12h12M12 6v12', play: 'M8 5l11 7-11 7z', pause: 'M8.5 5v14M15.5 5v14', again: 'M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5',
};
const icon = (n, s = 22, w = 2) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${PATHS[n]}"/></svg>`;
const tokenIcon = (s = 18) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#F5B02E"/><circle cx="12" cy="12" r="8.3" fill="#C67D12"/><path d="M12 5.6l1.9 4 4.4.5-3.3 3 .9 4.3L12 15.2l-3.9 2.2.9-4.3-3.3-3 4.4-.5z" fill="#FFF1DC"/></svg>`;
const gemIcon = (s = 18) => `<svg class="i" aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M6.5 3h11L23 9.5 12 22 1 9.5z" fill="#8B6CFF"/><path d="M6.5 3L1 9.5h22L17.5 3z" fill="#B7A2FF"/><path d="M12 3L7.5 9.5 12 22l4.5-12.5z" fill="#DDD2FF" opacity=".75"/></svg>`;
// مشخصات کوتاه با آیکون، مثل ساعت + «۲۸ ثانیه»
const tags = (xs, s = 16) => `<span class="tags">${xs.map(([i, t]) => `<span>${icon(i, s)}${t}</span>`).join('')}</span>`;
const plus = (n) => `<span dir="ltr">${n < 0 ? '−' : '+'}${fa(Math.abs(n))}</span>`;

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
const balance = () => `<button type="button" class="balance" data-act="go:/wallet" aria-label="کیف من: ${fa(Store.s.tokens)} توکن و ${fa(Store.s.gems)} جم"><span id="b-tok">${tokenIcon(20)}<b>${fa(Store.s.tokens)}</b></span><span id="b-gem">${gemIcon(20)}<b>${fa(Store.s.gems)}</b></span></button>`;
const menuAt = () => ((DATA.demo && Store.s.menu) || DATA.menu) === 'top' ? 'top' : 'bottom';
const menuIcon = (at) => `<svg class="i" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M9 ${at === 'top' ? 7 : 17}h6" stroke-width="3" stroke-linecap="round"/></svg>`;
// فقط برای نسخه‌ی نمایشی: عوض کردن برند، انتخاب جای منو، و برگردوندن توکن، جم، شانس‌ها و مأموریت‌ها به حالت شروع
const brandSeg = () => { const ids = Object.keys(BRANDS); return ids.length < 2 ? '' : `<div class="mseg mseg-b" role="group" aria-label="برند">${ids.map((k) => `<button type="button" data-act="brand:${k}" aria-pressed="${k === DATA.id}"><i style="background:${BRANDS[k].theme.main}"></i>${BRANDS[k].name}</button>`).join('')}</div>`; };
const demoBar = () => (DATA.demo ? `<div class="tools">${brandSeg()}<div class="mseg" role="group" aria-label="جای منو">${[['bottom', 'منو پایین'], ['top', 'منو بالا']].map(([k, t]) => `<button type="button" data-act="menu:${k}" aria-pressed="${menuAt() === k}">${menuIcon(k)}${t}</button>`).join('')}</div><button type="button" class="reset" data-act="reset">${icon('again', 18, 2.4)}ریست همه‌چیز</button></div>` : '');
// تایمر زنده‌ی قرعه‌کشی، همیشه سه تا عدد: تا روزی مونده روز و ساعت و دقیقه، روز آخر ساعت و دقیقه و ثانیه.
// big سه تا خونه‌ست، معمولی یه خط. هر ثانیه tick توی app.js عوضش می‌کنه
const two = (n) => faText(String(n).padStart(2, '0'));
const leftOf = (end) => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
const cells = ([d, h, m, s]) => (d ? [[fa(d), 'روز'], [two(h), 'ساعت'], [two(m), 'دقیقه']] : [[two(h), 'ساعت'], [two(m), 'دقیقه'], [two(s), 'ثانیه']]);
const clockText = (p) => [...(p[0] ? p.slice(1, 3) : p.slice(1)).map(two).join(':')].map((c) => (c === ':' ? c : `<i>${c}</i>`)).join('');
const timer = (r, big) => {
  const end = +new Date(r.drawAt), p = leftOf(end), soon = p[0] ? '' : ' soon';
  return big ? `<span class="tm-big${soon}" data-end="${end}"><span class="sr">${raffleLeft(r)}</span>${cells(p).map(([n, u]) => `<span class="tm-c" aria-hidden="true"><b>${n}</b><small>${u}</small></span>`).join('')}</span>`
    : `<span class="tm${soon}" data-end="${end}"><span class="sr">${raffleLeft(r)}</span>${icon('clock', 15)}<span class="tm-d" aria-hidden="true"><span>${fa(p[0])}</span> روز و</span><span class="tm-t" dir="ltr" aria-hidden="true">${clockText(p)}</span></span>`;
};
const minePill = () => { const n = Store.s.owned.length; return `<button type="button" class="minepill" data-act="go:/mine">${icon('gift', 20)}<b>جوایز من</b>${n ? `<span>${fa(n)}</span>` : ''}</button>`; };
const header = (side = balance()) => `<header class="head">${round('right', `برگشت به ${DATA.name}`, 'close')}<img class="logo" src="${asset(DATA.logo)}" alt="${DATA.name}"><i class="grow"></i>${side}</header>`;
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

// برگه‌ی پایین صفحه
let sheetOff = null;
function sheet(html, { onAct, label = '' } = {}) {
  closeSheet(true);
  const from = document.activeElement, w = document.createElement('div');
  w.className = 'sheet-wrap'; w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${label}"><i class="grab" aria-hidden="true"></i>${html}</div>`;
  $('#app').append(w); $$('.view, .nav').forEach((e) => { e.inert = true; });
  sheetOff = (now) => {
    sheetOff = null; $$('.view, .nav').forEach((e) => { e.inert = false; });
    if (now || calm.matches) w.remove(); else { w.classList.add('out'); setTimeout(() => w.remove(), 260); }
    if (from?.isConnected) from.focus({ preventScroll: true });
  };
  w.addEventListener('click', (e) => { if (e.target === w) closeSheet(); });
  if (onAct) w.addEventListener('click', (e) => { const b = e.target.closest('[data-sheet]'); if (b) onAct(b.dataset.sheet, w, b); });
  ($('input, select', w) || $('button', w))?.focus({ preventScroll: true });
  return w;
}
function closeSheet(now) { sheetOff?.(now); }
