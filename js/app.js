// مسیرها، جابه‌جایی بین صفحه‌ها و کلیک‌ها
const ROUTES = [
  [/^\/$/, 'home'], [/^\/prizes(?:\/(gem))?$/, 'prizes'], [/^\/raffle\/([\w-]+)$/, 'raffle'], [/^\/live\/([\w-]+)$/, 'live'], [/^\/ticket$/, 'ticket'], [/^\/game\/([\w-]+)$/, 'game'], [/^\/game\/([\w-]+)\/board$/, 'board'], [/^\/item\/([\w-]+)$/, 'item'], [/^\/history(?:\/(quests|prizes))?$/, 'history'], [/^\/won$/, 'won'],
  [/^\/q\/([\w-]+)$/, 'quest'], [/^\/q\/([\w-]+)\/(?:play)$/, 'play'], [/^\/q\/([\w-]+)\/(?:quiz)$/, 'quiz'], [/^\/q\/([\w-]+)\/(?:survey)$/, 'survey'], [/^\/done\/([\w-]+)$/, 'done'],
];
const TABS = [['home', '/', 'مأموریت‌ها', ''], ['prizes', '/prizes', 'جوایز', 'gift'], ['history', '/history', 'تاریخچه', 'history']];
const DEPTH = { home: 0, prizes: 0, history: 0, raffle: 1, item: 1, game: 1, live: 2, board: 2 };

// cur صفحه‌ی زیره و popup مأموریتی که روش باز شده
let idx = 0, stack = [], cur = null, shown = null, origin = null, popup = null, last = null, opener = null;
let base = null; // آیپد و دسکتاپ: صفحه‌ای که زیر پنجره‌ی پخش، سؤال‌ها، بازی یا جشن مونده (js/wide.js)
const scrolls = {};
const here = () => location.hash.slice(1) || '/';
const keep = () => { try { sessionStorage.setItem('fn-stack', JSON.stringify(stack)); } catch { /* مهم نیست */ } };

function go(path, { replace = false } = {}) {
  if (!replace) { idx++; stack.length = idx; }
  stack[idx] = path; keep();
  history[replace ? 'replaceState' : 'pushState']({ idx }, '', '#' + path);
  render();
}
function back(to = '/') {
  for (let i = idx - 1; i >= 0; i--) if (stack[i] === to) { history.go(i - idx); return; }
  go(to, { replace: true });
}
addEventListener('popstate', () => {
  if (history.state?.idx != null) idx = history.state.idx;
  else { idx++; stack.length = idx; history.replaceState({ idx }, '', '#' + here()); }
  stack[idx] = here(); keep(); render();
});

function match(path) {
  for (const [re, name] of ROUTES) { const m = re.exec(path); if (m) { const s = ((wide() && WIDE[name]) || Screens[name])(m[1]); return s && { ...s, name, path, raw: s }; } }
  return null;
}

// عوض کردن آدرس بدون ساختن دوباره‌ی صفحه
function setPath(path) { stack[idx] = path; keep(); history.replaceState({ idx }, '', '#' + path); cur.path = last = path; }
// رنگ برند؛ رنگ نوشته‌ی روش خودش حساب می‌شه که همیشه خونا بمونه
function paint({ main, deep, soft }) {
  const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
  const on = (h) => (lum(h) > 0.32 ? '#1B1114' : '#FFF7F0'), st = document.documentElement.style;
  for (const [k, v] of Object.entries({ main, deep, soft, 'on-main': on(main), 'on-deep': on(deep), 'on-soft': on(soft) })) st.setProperty('--' + k, v);
  // سایه‌رنگ دکمه و کارت فقط مال رنگ اصلی خود برنده؛ با رنگ آزمایشی، رنگ ساده می‌شینه
  for (const k of ['main-bg', 'btn']) { const v = main === DATA.theme.main && DATA.look?.[k]; if (v) st.setProperty('--' + k, v); else st.removeProperty('--' + k); }
}

function render() {
  closeSheet(true);
  const path = here(), s = match(path);
  if (!s) {
    const q = /^\/(?:q|done)\/([\w-]+)\/?/.exec(path)?.[1], to = q && quest(q) && path !== `/q/${q}` ? `/q/${q}` : '/';
    if (idx && stack[idx - 1] === to) { if (!cur) view(match('/'), '/'); history.back(); } else go(to, { replace: true }); // همون صفحه دو بار پشت هم توی «برگشت» نمونه
    return;
  }
  const again = last === path; last = path;
  if (s.pop) {
    const on = under(s); if (again || cur?.path !== on) view(match(on), on);
    openPop(s); return;
  }
  if (popup && cur.path === path && !again) { closePop(); document.title = `${s.title} | ${DATA.club}`; return; } // صفحه‌ی زیرش همون‌جوری مونده
  if (popup) closePop(true);
  view(s, path);
}

// مأموریت روی همون بخشی باز می‌شه که ازش اومدی
const under = (s) => stack.slice(0, idx).reverse().find((p) => p === '/' || p === '/history/quests') || (Store.s.done[s.quest] ? '/history/quests' : '/');
function openPop(s) {
  origin = null; document.title = `${s.title} | ${DATA.club}`;
  if (popup?.quest === s.quest) { // یه قدمش تموم شده: فقط محتواش تازه می‌شه
    const box = $('.sheet', popup.el), y = $('.pop-in', box).scrollTop; popup.el.classList.add('kept'); popup.act = s.raw.act;
    box.innerHTML = SHUT + GRAB + s.html; $('.pop-in', box).scrollTop = y; layer(); box.focus({ preventScroll: true }); return;
  }
  if (popup) closePop(true);
  const from = opener || document.activeElement, w = document.createElement('div'); opener = null;
  w.className = 'sheet-wrap pop'; w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(s.title)}" tabindex="-1">${SHUT}${GRAB}${s.html}</div>`;
  $('#app').append(w); popup = { el: w, quest: s.quest, act: s.raw.act, from }; layer(); pull(w, () => ACTS.drop()); $('.sheet', w).focus({ preventScroll: true });
}
// وقتی از پاپ‌آپ می‌ری توی ویدیو یا نظرسنجی، تا نشستن صفحه‌ی تازه زیرش می‌مونه
function closePop(below) {
  const { el, from } = popup; popup = null;
  if (below) { el.classList.add('out', 'below'); layer(); if (calm.matches) el.remove(); else setTimeout(() => el.remove(), 380); return; }
  dropLayer(el); (from?.isConnected && from !== document.body ? from : cur.el).focus({ preventScroll: true });
}

function view(s, path) {
  const bare = inWindow(s), on = bare && baseOf(path);
  if (bare && base?.path !== on && (!cur || cur.bare || cur.path !== on)) view(match(on), on); // اول صفحه‌ی زیرش، بعد خود پنجره
  const app = $('#app'), old = cur, oldEl = old?.el, stay = bare && old && !old.bare;
  if (oldEl) { scrolls[old.path] = oldEl.scrollTop; $$('[data-keep]', oldEl).forEach((r) => { scrolls['row-' + r.dataset.keep] = r.scrollLeft; }); }
  old?.off?.();
  const el = document.createElement('div');
  el.className = `view v-${s.name}${s.tab ? ' has-nav' : ''}${bare ? ' bare' : ''}`; el.tabIndex = -1; el.setAttribute('aria-label', s.title); el.innerHTML = s.html;
  const same = old?.path === path;
  if (!same) $$('.fx, .flyer').forEach((e) => { e.hidden = true; }); // افکت صفحه‌ی قبل توی این یکی نمونه
  cur = { ...s, el, bare }; document.title = `${s.title} | ${DATA.club}`;
  app.insertBefore(el, $('.nav')); if (same || (DEPTH[s.name] ?? 2) < (DEPTH[old?.name] ?? -1)) { el.scrollTop = scrolls[path] || 0; $$('[data-keep]', el).forEach((r) => { r.scrollLeft = scrolls['row-' + r.dataset.keep] || 0; }); }
  el.classList.toggle('still-view', same || !!(old && (DEPTH[s.name] ?? 2) < (DEPTH[old.name] ?? 2)) || (!!old?.bare && !bare));
  if (wide() && (!bare || s.name === 'board')) backArrow(el);
  if (stay) base = { el: oldEl, path: old.path, tab: old.tab, name: old.name };
  nav(s.tab);
  if (stay) { oldEl.inert = true; oldEl.classList.add('dk-under'); move(el, [{ transform: 'scale(.94)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280 }); }
  else if (oldEl) { if (same || calm.matches) oldEl.remove(); else if (old.bare) leaveWindow(oldEl, el, bare); else leave(oldEl, el, old, s); }
  if (!bare && base) { base.el.remove(); base = null; }
  morph(el, s);
  balances(el);
  cur.off = s.mount?.call(s.raw, el); if (typeof cur.off !== 'function') cur.off = null; if (wide()) { rowArrows(el); ticketArrows(el); }
  if (s.raw.act) cur.act = s.raw.act;
  if (old && !same && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
}

function leave(a, b, from, to) {
  const d = Math.sign((DEPTH[to.name] ?? 2) - (DEPTH[from.name] ?? 2)); let x = 0, y = 0;
  const big = d && !wide() && $(`.td[data-act="go:${d > 0 ? to.path : from.path}"]`, d > 0 ? a : b), br = big && big.getBoundingClientRect(); // کارت بزرگ قرعه‌کشی
  if (br && br.bottom > 0 && br.top < innerHeight && (d < 0 || origin)) {
    a.inert = true; a.classList.add('leaving'); a.style.zIndex = d < 0 ? 3 : 0; origin = null;
    const z = grow(d > 0 ? b : a, br, d < 0); if (z) z.finished.catch(() => {}).then(() => { a.remove(); b.style.transformOrigin = ''; }); setTimeout(() => a.remove(), 900); return;
  }
  if (d === 0 && to.tab && from.tab) x = Math.sign(TABS.findIndex((t) => t[0] === from.tab) - TABS.findIndex((t) => t[0] === to.tab)) * -28 || 0; else y = d * 36;
  a.inert = true; a.classList.add('leaving'); a.style.zIndex = d < 0 ? 3 : 0;
  const o = d < 0 ? move(a, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(48px)', opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }) : move(a, [{ opacity: 1 }, { opacity: d ? 1 : 0 }], { duration: d ? 300 : 160, fill: 'forwards' });
  if (o) o.finished.catch(() => {}).then(() => a.remove()); else a.remove();
  setTimeout(() => a.remove(), 700);
  if (d >= 0) move(b, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380 });
}

// استیکر از کارت بلند می‌شه و می‌شینه وسط صفحه‌ی خودش
function morph(el, s) {
  const o = origin; origin = null; const t = $('.stage-art, .pz-pic', el); if (!o || !t || calm.matches) return;
  const k = $('.stk, .pic', t) || t, r = k.getBoundingClientRect(); if (!r.width) return;
  const z = o.width / r.width;
  t.classList.add('morph');
  t.animate([{ transform: `translate(${(o.left + o.width / 2 - r.left - r.width / 2) / appK}px,${(o.top + o.height / 2 - r.top - r.height / 2) / appK - 36}px) scale(${z})` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.3,1.35,.5,1)' });
}

function balances(el) {
  const s = Store.s, was = shown, box = $('.balance', el); if (!box) return; shown = { t: s.tokens, g: s.gems }; if (!was) return;
  for (const [id, a, b] of [['#b-tok', was.t, s.tokens], ['#b-gem', was.g, s.gems]]) if (a !== b && $(id, box)) { const e = $(id, box); $('b', e).textContent = fa(a); setTimeout(() => { countUp($('b', e), a, b, 800); pop(e); }, calm.matches ? 0 : 350); }
}

function nav(tab) {
  side();
  $('.adm-b')?.classList.toggle('off', !tab); const n = $('.nav'); n.classList.toggle('off', !tab); n.inert = !tab; if (!tab) return;
  const i = TABS.findIndex((t) => t[0] === tab); n.style.setProperty('--at', i);
  $$('button', n).forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  newDot();
}
// نقطه‌ی کنار «تاریخچه»: جایزه‌ای داری که هنوز ازش استفاده نکردی
function newDot() {
  const b = $('.nav button:last-of-type'), on = unusedPrize(); b.classList.toggle('has-new', on); if (on) b.setAttribute('aria-label', 'تاریخچه، یه جایزه‌ی استفاده‌نشده داری'); else b.removeAttribute('aria-label');
  $(':is(.seg, .dk-tabs) .dot', cur?.el)?.classList.toggle('off', !on); side();
}

// هر ثانیه، تایمر قرعه‌کشی‌های صفحه‌ی فعلی
function tick() {
  let over = false;
  $$('[data-end]', cur.el).forEach((e) => {
    if (+e.dataset.end <= Date.now()) { over = true; e.removeAttribute('data-end'); return; }
    if (!e.matches('.tm-big')) return;
    const p = leftOf(+e.dataset.end); e.classList.toggle('soon', !p[0]);
    cells(p).forEach(([t, u], i) => { const c = $$('.tm-c', e)[i], b = $('b', c); $('small', c).textContent = u; if (b.textContent !== t) { b.textContent = t; move(b, [{ transform: 'translateY(-45%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); } });
  });
  if (!over) return;
  render(); if (cur.name === 'raffle') toast('زمان این قرعه‌کشی تموم شد');
}
const beat = () => { tick(); setTimeout(beat, 1000 - (Date.now() % 1000) + 10); };

const ACTS = {
  go: (p, b) => { const k = b?.classList.contains('td') ? b : $('.stk, .pic', b); origin = k && !k.closest('.strip') ? k.getBoundingClientRect() : null; opener = b; if (p !== here()) go(p); opener = null; },
  // بستن یه صفحه، برمی‌گرده به همون بخشی که ازش باز شده
  back: (p, b) => { if (cur.bare && base && cur.name !== 'board' && (!b || b.closest('.top'))) { back(base.path); return; } const from = stack[idx - 1]; back(['raffle', 'item', 'ticket'].includes(cur.name) && /^\/(?:$|prizes|history)/.test(from || '') ? from : p); }, next: (p) => go(p, { replace: true }), home: () => back('/'), drop: () => { if (popup) back(cur.path); },
  tab: (p) => { if (p === '/prizes/gem' && cur.tab === 'prizes' && onePage()) { toShop(cur.el, calm.matches ? 'auto' : 'smooth'); return; } if (p === here()) { cur.el.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); return; } if (p === '/') back('/'); else go(p, { replace: idx > 0 && stack[idx - 1] === '/' && !!cur.tab }); },
  size: (k) => setSize(k), slide: (d, b) => slide(d, b), shift: (d, b) => shift(+d, b), tix: (d, b) => moveTix(+d, b), dim: () => { if (cur.name !== 'quiz') $('.top :is([data-act^="back"], [data-leave])', cur.el)?.click(); }, // بیرون پنجره؛ وسط سؤال‌ها کاری نمی‌کنه که جواب‌ها نپرن
  menu: (at) => {
    if (at === menuAt()) return; Store.s.menu = at; Store.save(); $('#app').dataset.menu = at; buzz(10);
    $$('[data-act^="menu:"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.act === 'menu:' + at));
    move($('.nav'), [{ transform: `translateY(${at === 'top' ? -40 : 40}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380 });
  },
  purse: () => purse(),
  raffle: (id, b) => raffleSheet(id, b?.closest('.dk-side') ? 'buy' : 'more'), more: (id) => { closeSheet(); go('/raffle/' + id); }, // بلیت‌های من، و از اون‌جا صفحه‌ی خود قرعه‌کشی
  buy: (id) => { closeSheet(); if (here() !== '/prizes') ACTS.tab('/prizes'); go('/raffle/' + id); }, // همون از منوی کناری: صفحه‌ی جوایز باز می‌شه و خرید روی همونه
  hint: (id) => ticketInfo(id), shut: () => closeSheet(),
  brand: (id) => { closeSheet(); swapBrand(id); },
  admin: () => adminPanel(), demo: (a, b) => demoAct(a, b),
  reset: () => { closeSheet(true); Store.reset(); Object.keys(chats).forEach((k) => delete chats[k]); shown = null; paint(DATA.theme); buzz(15); if (here() === '/') { render(); cur.el.scrollTop = 0; } else back('/'); toast('همه‌چیز از اول شروع شد'); },
  close: () => { emit('close'); if (window.parent === window) toast(`این دکمه برمی‌گرده به خود ${DATA.name}`); },
  copy: async (code, b) => { const ok = await copyText(code), t = $('span', b); if (!ok) { toast('کپی نشد، کد رو نگه دار و خودت کپی کن'); return; } if (!t) return; b.dataset.t ||= t.textContent; b.classList.add('ok'); t.textContent = 'کپی شد'; buzz(10); setTimeout(() => { if (t.isConnected) { b.classList.remove('ok'); t.textContent = b.dataset.t; } }, 1800); },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const [, name, arg] = /^([^:]+):?(.*)$/.exec(b.dataset.act); (popup?.act?.[name] || cur?.act?.[name] || ACTS[name])?.(arg, b);
});
document.addEventListener('keydown', (e) => {
  const xs = layers(), w = xs[xs.length - 1];
  if (e.key === 'Escape') { if (w) { if (w === popup?.el) ACTS.drop(); else closeSheet(); } else $('.top [data-act^="back"], .bar [data-act^="back"], .bar [data-leave], .top [data-leave]', cur.el)?.click(); }
  if (e.key === 'Tab' && w) { const f = $$('button:not(:disabled), input, select', w), a = document.activeElement; if (e.shiftKey ? a === f[0] : a === f[f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
});

// لباس برند: رنگ‌ها، منو، اسم و آیکون صفحه، و عکس جایزه‌ها که از همون اول بیان
let warm = [], worn = [];
function wear() {
  const st = document.documentElement.style, app = $('#app');
  worn.forEach((k) => st.removeProperty('--' + k)); worn = Object.keys(DATA.look || {}); worn.forEach((k) => st.setProperty('--' + k, DATA.look[k]));
  size = sizeNow(); fit(); sideHtml = '';
  paint(Store.s.theme || DATA.theme); app.dataset.menu = wide() ? 'bottom' : menuAt(); app.dataset.art = DATA.artStyle || 'sticker'; app.dataset.tone = DATA.tone || 'dark';
  $('.adm-b')?.remove(); $('.dk-side')?.remove(); $('.dk-dim')?.remove(); $('.nav').insertAdjacentHTML('afterend', wide() ? '<aside class="dk-side" aria-label="منوی کناری"></aside><i class="dk-dim" data-act="dim" aria-hidden="true"></i>' : adminButton()); app.classList.toggle('is-demo', !!DATA.demo);
  $('link[rel=icon]').href = asset(DATA.favicon); $('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--night').trim();
  $('.nav').innerHTML = `<i class="pill" aria-hidden="true"></i>${TABS.map(([, p, l, i]) => `<button type="button" data-act="tab:${p}"><span>${icon(i || questIcon())}</span>${l}</button>`).join('')}`;
  warm = [...DATA.raffles, ...DATA.shop].flatMap((x) => [x.banner, x.wide, x.image]).filter((f) => f && !/\.(mp4|webm)$/i.test(f)).map((f) => Object.assign(new Image(), { src: asset(f) }));
}
// عوض کردن برند: یه پرده با رنگ و لوگوی برند تازه رد می‌شه و پشتش همه‌چیز عوض می‌شه
let swapping = false;
async function swapBrand(id) {
  if (swapping || !BRANDS[id] || id === DATA.id) return;
  swapping = true; const B = BRANDS[id], w = document.createElement('div'), change = () => {
    const { menu, size: sz } = Store.s; useBrand(id); Store.load(); Object.assign(Store.s, { menu, size: sz }); Store.save(); shown = null; wear();
    history.replaceState({ idx }, '', '#' + here()); render(); cur.el.classList.add('still-view');
  };
  w.className = 'swap'; w.style.background = B.look?.['main-bg'] || B.theme.main; w.innerHTML = `<img src="${asset(B.logoOnMain || B.logo, id)}" alt="">`;
  buzz(15);
  if (calm.matches) change();
  else {
    $('#app').append(w); const hidden = 'inset(0 0 100% 0)', full = 'inset(0 0 0 0)';
    await w.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: full }], { duration: 420, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished;
    change(); cur.el.scrollTop = 0; await wait(520);
    await w.animate([{ clipPath: full }, { clipPath: hidden }], { duration: 420, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished; w.remove();
  }
  cur.el.scrollTop = 0; swapping = false; toast(`الان نسخه‌ی ${DATA.name} رو می‌بینی`);
}

// شروع
$('#app').innerHTML = '<nav class="nav" aria-label="بخش‌ها"></nav>';
Store.load(); wear();
try { stack = JSON.parse(sessionStorage.getItem('fn-stack')) || []; } catch { stack = []; }
if (history.state?.idx != null && stack.length > history.state.idx) idx = history.state.idx;
else { stack = [here()]; idx = 0; history.replaceState({ idx: 0 }, '', '#' + here()); }
stack[idx] = here(); keep(); render(); beat(); emit('ready');
