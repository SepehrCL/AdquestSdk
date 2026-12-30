// جوایز: قرعه‌کشی با توکن و فروشگاه جم
const drawDay = (r) => faDate(r.drawAt), drawWeek = (r) => faDate(r.drawAt, { weekday: 'long' });
const drawTime = (r) => new Date(r.drawAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Tehran' });
const facts = (xs) => `<dl class="facts">${xs.map(([k, v, c]) => `<div${c ? ` class="${c}"` : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const codeUntil = (o) => faDate(o.at + DATA.codeDays * DAY);
const meter = (p) => `<span class="gm" aria-hidden="true"><i style="--p:${Math.min(1, p)}"></i></span>`;

// هر جایزه بعد از گرفتن چی نشون بده
const DELIVERY = {
  code: { label: 'کد فعال‌سازی', note: (o) => `تا ${codeUntil(o)} فعالش کن`, action: 'همین الان فعالش کن' },
  show: { label: 'کد استفاده', note: (o) => `تا ${codeUntil(o)} موقع خرید نشونش بده` },
  promo: { label: 'کد تخفیف', note: (o) => `تا ${codeUntil(o)} موقع سفارش واردش کن` },
  contact: { label: 'کد پیگیری', note: () => 'برای تحویل، باهات تماس می‌گیریم' },
  auto: { auto: true, note: () => 'به حسابت اضافه شد' }, // بدون کد: جایزه‌ی قطعی مأموریت‌ها، همون لحظه روی حساب کاربر می‌شینه
};
const deliveryOf = (o) => DELIVERY[prizeOf(o.id).delivery] || DELIVERY.code;
const codeOf = (o) => (deliveryOf(o).auto ? '' : codeBox(deliveryOf(o).label, o.code));

const segText = (t) => `<p class="seg-d">${t}</p>`;
const KINDS = {
  token: { path: '/prizes', label: 'قرعه‌کشی', icon: tokenIcon, body: () => segText('با توکن بلیت بگیر و توی قرعه‌کشی شرکت کن.') + prizeList('token') },
  gem: { path: '/prizes/gem', label: 'فروشگاه جم', icon: gemIcon, body: () => segText('با جم جایزه بخر. هر جایزه رو فقط یه بار می‌تونی بخری.') + prizeList('gem') },
};

// چند نفر شرکت کردن؛ توی نمونه، خود کاربر هم وقتی بلیت بگیره اضافه می‌شه
const peopleOf = (r) => (r.people ? r.people + (DATA.demo && !isPast(r) && !isLive(r) && Store.chancesOf(r).length ? 1 : 0) : 0);
const peopleTag = (r) => (peopleOf(r) ? `<small class="ppl">${icon('users', 16)}${fa(peopleOf(r))} نفر<span class="sr"> شرکت کردن</span></small>` : '');
// تعداد بلیت‌های کاربر روی عکس کارت و بنر: آیکون بلیت و عدد کنارش
const haveTag = (r) => { const n = Store.chancesOf(r).length; return n ? `<span class="have">${icon('ticket', 18)}${fa(n)}<span class="sr"> بلیت ${isPast(r) ? 'داشتی' : 'داری'}</span></span>` : ''; };
// عکس banner کل بنر رو پر می‌کنه (آیتم بالا سمت چپ) و زیر نوشته‌ها نرم توی shade می‌ره: یه رنگ تیره از خود عکس، که نوشته‌ی سفید همیشه خونا بمونه. بدون banner، مثل بنر قرعه‌کشی توی رنگ برند محو می‌شه
const banFull = (x) => (x.banner && !isLive(x) ? 'full' : ''), banShade = (x) => (banFull(x) ? `;--shade:${x.shade || 'var(--wine)'}` : '');
// قرعه‌کشی اصلی: هم‌شکل بنر بالای مأموریت‌ها. عکس جایزه بالا توی رنگ برند محو می‌شه و جای دکمه، تایمر نشسته
const raffleBanner = (r, i, tone = 'c-main') => { return `<button type="button" class="hero ${tone} hero-rf ${banFull(r)}" data-act="go:/raffle/${r.id}" style="--i:${i}${banShade(r)}"><span class="hero-pic">${pic({ ...r, image: (isLive(r) ? r.liveImage : r.banner) || r.image })}</span><span class="chips">${haveTag(r)}${peopleOf(r) ? `<span class="chip ppl">${icon('users', 16)}${fa(peopleOf(r))} نفر<span class="sr"> شرکت کردن</span></span>` : ''}</span>
  <span class="hero-b"><span class="h1">${r.title}</span>${isLive(r) ? `<span class="hero-r">${liveTag}<span class="hero-go">تماشا کن</span></span>` : `<span class="hero-r"><span><span class="hero-m">هر بلیت قرعه‌کشی</span><span class="hero-p"><span>${tokenIcon()}${fa(r.price)} توکن</span></span></span>${timer(r)}</span>`}</span></button>`; };
// بنرها ورق می‌خورن: قرعه‌کشی اصلی، بعد در حال برگزاری، بعد بقیه‌ی قرعه‌کشی‌هایی که featured دارن
const BAN_TONES = ['c-main', 'c-wine', 'c-blue'];
function slider(xs, card) {
  if (xs.length < 2) return xs.map((x) => card(x, 1)).join('');
  return `<div class="ban-w"><div class="bans" role="group" aria-label="بنرها">${xs.map((x, i) => card(x, 1, BAN_TONES[i % BAN_TONES.length])).join('')}</div><div class="ban-d" aria-hidden="true">${xs.map((x, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
}
function banners() {
  const main = mainRaffle(), all = rafflesNow(), xs = [main, ...all.filter(isLive), ...all.filter((r) => r.featured && r !== main && !isPast(r) && !isLive(r))].filter(Boolean);
  return wide() ? dkSlides(xs) : slider(xs, raffleBanner);
}
document.addEventListener('scroll', (e) => {
  const b = e.target; if (!b.classList?.contains('bans')) return;
  const mid = b.getBoundingClientRect(), at = [...b.children].map((c) => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid.left - mid.width / 2); }), k = at.indexOf(Math.min(...at));
  $$('.ban-d i', b.parentElement).forEach((d, i) => d.classList.toggle('on', i === k));
}, true);
// با ماوس هم بشه کشید (گوشی خودش بلده)
document.addEventListener('pointerdown', (e) => {
  const b = e.pointerType === 'mouse' && e.button === 0 && e.target.closest?.('.bans, .tds, .myt-l, .dk-row'); if (!b) return;
  const x = e.clientX, from = b.scrollLeft; let moved = 0;
  const drag = (v) => { moved = v.clientX - x; if (Math.abs(moved) > 5) { b.classList.add('drag'); b.scrollLeft = from - moved; } };
  const end = () => {
    removeEventListener('pointermove', drag); if (Math.abs(moved) <= 5) return;
    addEventListener('click', (c) => { c.stopPropagation(); c.preventDefault(); }, { capture: true, once: true }); setTimeout(() => dispatchEvent(new Event('click')), 0); // رها کردن ماوس، بنر رو باز نکنه
    const step = b.children[0].offsetWidth + (parseFloat(getComputedStyle(b).columnGap) || 8), to = Math.round((from - moved * (Math.abs(moved) > 50 ? step / Math.abs(moved) : 0)) / step) * step;
    b.scrollTo({ left: to, behavior: calm.matches ? 'auto' : 'smooth' }); setTimeout(() => b.classList.remove('drag'), 420);
  };
  addEventListener('pointermove', drag); addEventListener('pointerup', end, { once: true });
});
const liveMark = (t) => `<span class="live"><i aria-hidden="true"></i>${t}</span>`, liveTag = liveMark('در حال برگزاری');
// کارت خلوت: عکس، اسم، تعداد شرکت‌کننده‌ها، زیرش قیمت با قرمز و کنارش یه بلیت که می‌گیره، و فلش سمت چپ. زمان و بقیه‌ی جزئیات توی صفحه‌ی خودشه
function raffleCard(r, i) {
  const past = isPast(r), price = `<span class="cost">${tokenIcon(20)}${plus(-r.price)}<span class="sr"> توکن برای هر بلیت قرعه‌کشی</span><span class="get" aria-hidden="true">${icon('ticket', 20)}${plus(1)}</span></span>`;
  const badge = haveTag(r);
  if (isLive(r)) return `<button type="button" class="rf" data-act="go:/raffle/${r.id}" style="--i:${i}">${pic(r)}${badge}<span class="rf-b"><b>${r.title}</b>${peopleTag(r)}${liveTag}</span>${icon('left', 20)}</button>`;
  return `<button type="button" class="rf" data-act="go:/raffle/${r.id}" style="--i:${i}">${pic(r)}${badge}<span class="rf-b"><b>${r.title}</b>${peopleTag(r)}${past ? '<small>تمام شده</small>' : price}</span>${icon('left', 20)}</button>`;
}
// چیدمان جوایز (prizeRows: true توی data.js): دکمه‌های بالا، بعد بنرها و زیرش یه ردیف کارت که با انگشت جابه‌جا می‌شه؛ قرعه‌کشی و فروشگاه جم هر کدوم تب خودشون رو دارن. عکس تمیز بالای کارته و نوشته‌ها پایین، روی همون زمینه‌ی کارت مأموریت‌ها
// ترتیب کارت: عکس و تعداد بلیتت روش، اسم، قیمت و تعداد شرکت‌کننده‌ها، دکمه. کل کارت کلیک می‌خوره و صفحه‌ی خودش رو باز می‌کنه؛ خرید همون‌جا تأیید می‌شه
const tile = (x, i, act, { badge = '', price = '', side = '', cta, cls = '' }) => `<button type="button" class="td ${cls}" data-act="go:${act}" style="--i:${i}">${pic({ ...x, image: x.wide || x.image })}${badge}<span class="td-b"><b>${x.title}</b><span class="td-r">${price}${side}</span>${cta}</span></button>`;
const cta = (label, soft) => `<span class="go ${soft ? 'soft' : ''}">${label}</span>`;
function raffleTile(r, i) {
  const badge = haveTag(r), side = peopleTag(r), to = `/raffle/${r.id}`;
  if (isLive(r)) return tile(r, i, to, { badge, side, price: liveTag, cta: cta('تماشا کن') });
  if (isPast(r)) { // تموم‌شده: جای قیمت، وضعیت خود کاربر. دکمه‌ی رنگی فقط وقتیه که برده و هنوز جایزه‌ش رو نگرفته
    const k = resultOf(r);
    return tile(r, i, to, { badge, side, price: resultTag(r), cls: k === 'lost' || k === 'none' ? 'is-over' : '', cta: cta('دیدن نتیجه', !freshWin(r)) });
  }
  return tile(r, i, to, { badge, side, price: `<span class="cost">${tokenIcon(20)}${plus(-r.price)}<span class="sr"> توکن برای هر بلیت قرعه‌کشی</span><span class="get" aria-hidden="true">${icon('ticket', 20)}${plus(1)}</span></span>`, cta: cta('خرید بلیت') });
}
function gemTile(x, i) {
  const miss = x.price - Store.s.gems, price = `<span class="price">${gemIcon(20)}<b>${fa(x.price)}</b><span class="sr"> جم</span></span>`, to = `/item/${x.id}`;
  if (Store.bought(x)) return tile(x, i, to, { price, cls: 'is-done', cta: cta(`${icon('check', 18, 3)}خریدی`, true) });
  return tile(x, i, to, { price, cta: miss > 0 ? cta(`${fa(miss)} جم کم داری`, true) : cta('خرید') });
}
const prizeRow = (id, title, xs) => (!xs.length ? '' : wide() ? dkSec(id, title, xs) : `<section class="p-row" id="${id}"><h2 class="h2">${title}</h2><div class="tds" role="group" aria-label="${title}" data-keep="${id}">${xs.join('')}</div></section>`);
// بنر فروشگاه جم: همون قاب بنر قرعه‌کشی؛ جای تایمر، دکمه‌ی خرید نشسته. فقط چیزهایی که هنوز نخریده، حداکثر سه تا.
const gemBanner = (x, i, tone = 'c-main') => { const miss = x.price - Store.s.gems; return `<button type="button" class="hero ${tone} hero-rf ${banFull(x)}" data-act="go:/item/${x.id}" style="--i:${i}${banShade(x)}"><span class="hero-pic">${pic({ ...x, image: x.banner || x.image })}</span>
  <span class="hero-b"><span class="h1">${x.title}</span><span class="hero-r"><span><span class="hero-m">${miss > 0 ? `${fa(miss)} جم کم داری` : 'قیمت'}</span><span class="hero-p"><span>${gemIcon()}${fa(x.price)} جم</span></span></span><span class="hero-go">${miss > 0 ? 'دیدن جایزه' : 'خرید'}</span></span></span></button>`; };
const gemBanners = () => { const xs = shopList().filter((x) => !Store.bought(x)).slice(0, 3); return wide() ? dkSlides(xs) : slider(xs, gemBanner); };
// هر دو تب گوشی و آیپد یه چیدمان دارن: بنرها، زیرش یه ردیف کارت
const openRaffles = () => raffleList().filter((r) => !isPast(r)), overRaffles = () => rafflesNow().filter(isPast).sort((a, b) => freshWin(b) - freshWin(a) || new Date(b.drawAt) - new Date(a.drawAt)); // جایزه‌ی گرفته‌نشده اول، بعد تازه‌ترین
const shopRow = () => prizeRow('shop', 'فروشگاه جم', shopList().map((x, i) => gemTile(x, i + 2)));
const ROWS = {
  token: (mid = '') => {
    const open = openRaffles(), over = overRaffles();
    return (open.length ? banners() : emptyBox('raffles', !over.length && !mid)) + prizeRow('raffles', 'قرعه‌کشی‌ها', open.map((r, i) => raffleTile(r, i + 2))) + mid + prizeRow('over', 'قرعه‌کشی‌های انجام‌شده', over.map((r, i) => raffleTile(r, i + 3)));
  },
  gem: () => (shopList().length ? '' : emptyBox('shop')) + gemBanners() + shopRow(),
};
// دسکتاپ: همه‌چیز توی یه صفحه‌ست (قرعه‌کشی‌ها، زیرش فروشگاه جم، آخر انجام‌شده‌ها) و بالاش مثل مأموریت‌ها فیلتر داره. هر فیلتر فقط کارت‌های خودش رو نشون می‌ده
const onePage = () => wide() && picked() === 'desktop' && !!DATA.prizeRows;
const deskKinds = () => {
  const only = (xs, card, none) => (xs.length ? dkGrid(xs.map((x, i) => card(x, i + 1))) : emptyBox(none));
  return {
    all: { path: '/prizes', label: 'همه', body: () => ROWS.token(!shopOn() ? '' : shopRow() || `<section class="dk-sec" id="shop"><h2 class="h2">فروشگاه جم</h2>${emptyBox('shop', false)}</section>`) },
    raffles: { path: '/prizes/raffles', label: 'قرعه‌کشی‌ها', body: () => only(openRaffles(), raffleTile, 'raffles') },
    ...(shopOn() && { gem: { path: '/prizes/gem', label: 'فروشگاه جم', body: () => only(shopList(), gemTile, 'shop') } }),
    ...(overRaffles().length && { over: { path: '/prizes/over', label: 'قرعه‌کشی‌های انجام‌شده', body: () => only(overRaffles(), raffleTile, 'raffles') } }),
  };
};
const shopPath = () => (shopOn() ? '/prizes/gem' : '/prizes');
function gemCard(x, i) {
  const miss = x.price - Store.s.gems;
  if (Store.bought(x)) return `<button type="button" class="gx is-done" data-act="go:/item/${x.id}" style="--i:${i}">${pic(x)}<span class="gx-b"><b>${x.title}</b><span class="got-it">${icon('check', 18, 3)}خریدی</span></span></button>`;
  return `<button type="button" class="gx" data-act="go:/item/${x.id}" style="--i:${i}">${pic(x)}<span class="gx-b"><b>${x.title}</b><span class="price">${gemIcon(18)}<b>${fa(x.price)}</b></span>${miss > 0 ? `${meter(Store.s.gems / x.price)}<small>${fa(miss)} جم کم داری</small>` : '<span class="go">خرید</span>'}</span></button>`;
}
const raffleList = () => rafflesNow().filter((r) => !isPast(r) || !Store.chancesOf(r).length).sort((a, b) => isLive(b) - isLive(a) || isPast(a) - isPast(b) || new Date(a.drawAt) - new Date(b.drawAt)); // تموم‌شده‌هایی که شرکت کرده توی تاریخچه‌ان
const shopList = () => [...shopNow()].sort((a, b) => !!Store.bought(a) - !!Store.bought(b));
function prizeList(kind) {
  if (kind === 'gem') return !shopList().length ? emptyBox('shop') : `<div class="grid">${shopList().map(gemCard).join('')}</div>`;
  const xs = raffleList();
  if (!xs.length) return emptyBox('raffles');
  return (xs.some((r) => !isPast(r)) ? banners() : emptyBox('raffles', false)) + xs.map((r, i) => raffleCard(r, i + 2)).join('');
}

// قالب صفحه‌هایی که بخش دارن (جوایز، تاریخچه). اگه فقط یه بخش بمونه، کلیدش هم نمیاد
function segPage({ tab, title, kinds, start, after = '', act, cls = '' }) {
  const ids = Object.keys(kinds); let kind = ids.includes(start) ? start : ids[0];
  return {
    tab, title,
    html: wide() ? dkPage({ tab, title, cls, xs: ids.map((k) => [k, kinds[k].label, kinds[k].dot?.()]), at: kind, body: kinds[kind]?.body() || '' }) : `${header()}<main class="prizes ${cls}"><h1 class="sr">${title}</h1>
      ${ids.length > 1 ? `<div class="seg" role="tablist" aria-label="بخش‌های ${title}" style="--n:${ids.length};--at:${ids.indexOf(kind)}">${ids.map((k) => `<button type="button" role="tab" id="seg-${k}" aria-controls="seg-panel" aria-selected="${k === kind}" data-kind="${k}">${kinds[k].icon(18)}${kinds[k].label}${kinds[k].dot?.() ? '<span class="dot"></span>' : ''}</button>`).join('')}</div>` : ''}
      <div class="seg-panel" id="seg-panel" ${ids.length > 1 ? 'role="tabpanel"' : ''}>${kinds[kind]?.body() || ''}</div>${after}</main>`,
    mount(root) {
      const seg = $('.seg, .dk-tabs', root), panel = $('.seg-panel', root); this.act = act?.(root) || {}; if (!seg) return;
      const pick = (k) => {
        if (!ids.includes(k) || k === kind) return;
        const dir = Math.sign(ids.indexOf(k) - ids.indexOf(kind)); kind = k; setPath(kinds[k].path); buzz(8);
        seg.style.setProperty('--at', ids.indexOf(k)); $$('[data-kind]', seg).forEach((b) => b.setAttribute('aria-selected', b.dataset.kind === k));
        panel.innerHTML = kinds[k].body(); if (wide()) rowArrows(root); root.scrollTop = 0; move(panel, [{ transform: `translateX(${dir * -36}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340 });
      };
      seg.onclick = (e) => pick(e.target.closest('[data-kind]')?.dataset.kind);
      seg.onkeydown = (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key], k = d && ids[ids.indexOf(kind) + d]; if (k) { pick(k); $(`[data-kind=${k}]`, seg).focus(); } };
    },
  };
}
Screens.prizes = (sub) => {
  const rows = DATA.prizeRows, [token, gem] = ['token', 'gem'].map((k) => (rows ? { ...KINDS[k], body: ROWS[k] } : KINDS[k]));
  if (onePage()) return segPage({ tab: 'prizes', title: 'جوایز', kinds: deskKinds(), start: sub, cls: 'p-all' });
  return segPage({ tab: 'prizes', title: 'جوایز', kinds: { token, ...(shopOn() ? { gem } : {}) }, start: sub || 'token', cls: rows ? 'p-all' : '' });
};

// قالب صفحه‌ی هر جایزه؛ فقط عکس، متن و رنگش عوض می‌شه
const prizePage = ({ x, chip, body, foot, back: to, cls = '' }) => `<div class="pz ${cls}"><div class="pz-pic">${bigPic(x)}</div><div class="top">${round('x', 'بستن', 'back:' + to, 'dark')}${chip ? `<span class="chip solid">${chip}</span>` : ''}</div>
  <main class="info pz-b"><h1 class="h1">${x.title}</h1><p class="desc">${x.desc || ''}</p>${body}</main><footer class="foot">${foot}</footer></div>`;

const codeTag = (c, cls = '') => `<bdi class="rc ${cls}" dir="ltr">${esc(c)}</bdi>`;
const raffleCodes = (r) => `<span class="codes">${Store.chancesOf(r).map((n) => codeTag(n)).join('')}</span>`; // نوار بالای پخش زنده
// بلیت‌های کاربر توی صفحه‌ی هر قرعه‌کشی و پاپ‌آپ «جوایز من»: کدها توی کادرهای کوچیک، تازه‌ترین اول، و با انگشت جابه‌جا می‌شن. بعد از اعلام نتیجه، کد برنده سبز می‌شه و میاد اول
const TICKET = { wait: 'منتظر نتیجه', won: 'برنده شد', lost: 'برنده نشد' };
// info: آیکون راهنما کنار عنوان؛ توی خود برگه‌ی راهنما نیست
function myTickets(r, { info = true } = {}) {
  const has = (c) => r.winners?.some(([, w]) => w === c), xs = [...Store.chancesOf(r)].reverse().sort((a, b) => !!has(b) - !!has(a)), many = xs.length > 1; if (!xs.length) return '';
  const state = (c) => (!isPast(r) ? 'open' : !r.winners ? 'wait' : has(c) ? 'won' : 'lost');
  const paper = DATA.paperTickets;
  return `<section class="myt ${paper ? 'tix' : ''}"><div class="my-h"><b>${many ? 'بلیت‌های من' : 'بلیت من'}</b>${many ? `<span class="cnt">${fa(xs.length)}</span>` : ''}${info ? `<button type="button" class="hint" data-act="hint:${r.id}" aria-haspopup="dialog" aria-label="کد بلیت چیه؟">${icon('info', 20)}</button>` : ''}${wide() && many ? tixArrows : ''}</div>
    <ul class="myt-l ${xs.length > 3 ? 'more' : ''}" tabindex="0" aria-label="کدهای بلیت‌های من">${xs.map((c) => { const k = state(c); return `<li class="t-${k}">${k === 'won' && !paper ? icon('check', 16, 2.6) : ''}${codeTag(c)}${paper ? `<small>${TICKET[k] || 'کد قرعه‌کشی'}</small>` : TICKET[k] ? `<span class="sr"> ${TICKET[k]}</span>` : ''}</li>`; }).join('')}</ul></section>`;
}
// برگه‌ی راهنما: اول می‌گه کد به چه دردی می‌خوره، زیرش ردیف بلیت‌ها. روی پاپ‌آپ «جوایز من» هم باز می‌شه و با بستنش همون پاپ‌آپ می‌مونه
function ticketInfo(id) {
  const r = raffle(id); if (!r) return; const t = 'کد بلیت چیه؟', past = isPast(r);
  sheet(`<h2 class="h1">${t}</h2><p>هر بلیت یه کد داره که باهاش توی قرعه‌کشی شرکت ${past ? 'کردی' : 'می‌کنی'}. ${r.winners ? `کدی که برنده بشه، ${DATA.paperTickets ? 'زرد می‌مونه' : 'سبز می‌شه'}.` : `اگه کدت برنده بشه، جایزه مال توئه.${past ? '' : ' بلیت بیشتر، شانس بیشتر.'}`}</p>${myTickets(r, { info: false })}${btn('باشه', 'shut', 'soft')}`, { label: t, over: true });
}

// فعلاً خاموشه و برای قرعه‌کشی‌های بدون پخش زنده نگه داشته شده؛ با reel: true توی data.js روشن می‌شه.
// ردیف شرکت‌کننده‌ها توی صفحه‌ی لودینگ: از جلوی قاب وسط رد می‌شن، تند و کند، ولی نمی‌ایسته؛ برنده رو فقط سرور اعلام می‌کنه
const REEL = 92; // پهنای هر کارت با فاصله‌ش، هم‌اندازه‌ی css
function reelUsers(r) {
  const xs = (DATA.liveUsers || []).map(([name, code]) => ({ name, code })), mine = Store.chancesOf(r).slice(-3);
  mine.forEach((code, i) => xs.splice(Math.round(((i + 0.5) * xs.length) / mine.length), 0, { name: 'تو', code, me: true })); // کدهای خودش هم بین بقیه‌ست
  return xs;
}
const reel = (xs) => { const row = xs.map((u, i) => `<span class="rl-u r${i % 4} ${u.me ? 'me' : ''}" dir="rtl"><i>${u.me ? icon('ticket', 20) : esc(u.name[0])}</i><b>${esc(u.name)}</b><small>${codeTag(u.code)}</small></span>`).join(''); return xs.length ? `<div class="reel" aria-hidden="true"><div class="rl-t" dir="ltr">${row}${row}</div><i class="rl-f"></i></div>` : ''; };
function runReel(root) {
  const box = $('.reel', root), track = box && $('.rl-t', box); if (!box) return undefined;
  const us = $$('.rl-u', track), n = us.length / 2; let k = 0, from = 0, on = null, raf = 0;
  const pace = () => 80 + 470 * (0.5 - 0.5 * Math.cos((k / 26) * 2 * Math.PI)) ** 3; // هر ۲۶ کارت یه بار آروم می‌شه: از ۸۰ تا ۵۵۰ میلی‌ثانیه برای هر کارت
  const put = (at) => {
    const x = (at + 0.5) * REEL - box.clientWidth / 2, u = us[Math.floor(at + 0.5) + (x < 0 ? n : 0)]; track.style.transform = `translateX(${-(x < 0 ? x + n * REEL : x)}px)`;
    if (u !== on) { on?.classList.remove('on'); on = u; on.classList.add('on'); }
  };
  const step = (t) => {
    from ||= t; const d = pace(), p = Math.min(1, (t - from) / d); put((k % n) + 1 - (1 - p) ** (1 + (d / 550) * 3)); // تندها یک‌نواخت، آروم‌ها توی قاب جا می‌افتن
    if (p === 1) { k++; from = t; } raf = requestAnimationFrame(step);
  };
  put(0); if (!calm.matches) raf = requestAnimationFrame(step);
  return () => cancelAnimationFrame(raf);
}

const noTicket = '<p class="desc">توی این قرعه‌کشی بلیت نداری.</p>';
// چند نفر این جایزه رو می‌برن: wins توی data.js؛ بعد از اعلام نتیجه، تعداد خود برنده‌ها
const winsRow = (r) => { const n = r.winners?.length || r.wins; return n ? [[isPast(r) && r.winners ? 'چند نفر برنده شدن؟' : 'چند نفر برنده می‌شن؟', `${fa(n)} نفر`]] : []; };
const peopleRow = (r) => (r.people ? [['تعداد شرکت‌کننده‌ها', `${fa(peopleOf(r))} نفر`]] : []);
// ساعت شروع. قرعه‌کشی نمونه همیشه زنده‌ست، پس شروعش رو آخرین نیم‌ساعت امروز نشون می‌ده
const began = (r) => { const at = DATA.demo ? new Date(Date.now() - (Date.now() % 18e5)) : new Date(r.drawAt), x = { drawAt: at }; return `${faDate(at) === faDate(Date.now()) ? 'امروز' : `${drawWeek(x)} ${drawDay(x)}`}، ${drawTime(x)}`; };
// روی گوشی‌های کوتاه جا نداره و پنهونه
const howWon = `<p class="how"><span class="n">${icon('play', 18)}</span>کدهای برنده توی پخش زنده اعلام می‌شن.</p>`;
// صفحه‌ی لودینگ قرعه‌کشی در حال برگزاری: وضعیت، زمان شروع، تعداد شرکت‌کننده‌ها، کدها و دکمه‌ی ورود به پخش زنده
const livePage = (r) => ({
  title: r.title,
  html: `<div class="pz is-live"><div class="pz-pic">${pic({ ...r, image: r.liveImage || r.image })}</div><div class="top">${round('x', 'بستن', 'back:/prizes', 'dark')}</div>
  <main class="info pz-b"><h1 class="h1">${r.title}</h1><p class="desc">قرعه‌کشی در حال برگزاری است.</p>${r.reel ? reel(reelUsers(r)) : ''}${myTickets(r)}${facts([['وضعیت', liveTag], ['زمان شروع', began(r)], ...winsRow(r), ...peopleRow(r)])}${Store.chancesOf(r).length ? '' : noTicket}${howWon}</main><footer class="foot">${btn('ورود به پخش زنده', 'go:/live/' + r.id)}</footer></div>`,
  mount: runReel,
});
// چت پخش زنده. پیام‌های بقیه نمونه‌ان (liveChat توی data.js) و پیام کاربر فقط همین‌جا دیده می‌شه؛ نسخه‌ی واقعی باید به سرور وصل بشه
const chats = {}; // تا وقتی برنامه بازه، با رفتن و برگشتن پیام‌ها پاک نمی‌شن
const chatLine = (m) => `<li class="${m.me ? 'me' : ''}"><b>${esc(m.name)}</b> <span dir="auto">${esc(m.text)}</span></li>`;
const chatBox = () => `<section class="talk" aria-label="چت"><button type="button" class="talk-x"></button><ul class="talk-l" role="log" aria-live="off" aria-label="پیام‌ها" tabindex="0"></ul><form class="talk-f"><input type="text" name="msg" maxlength="200" autocomplete="off" enterkeyhint="send" aria-label="پیام تو" placeholder="پیام بنویس"><button type="submit" class="round" aria-label="فرستادن" disabled>${icon('send', 22)}</button></form></section>`;
function runChat(root, r) {
  const list = $('.talk-l', root), form = $('.talk-f', root); if (!list) return undefined;
  const demo = (DATA.demo && DATA.liveChat) || [], sample = (i) => { const [name, text] = demo[i % demo.length]; return { name, text }; }, chat = (chats[r.id] ||= { next: Math.min(3, demo.length), all: demo.slice(0, 3).map((_, i) => sample(i)) });
  const box = $('.talk', root), tog = $('.talk-x', root); // یه دکمه هم می‌بنده هم باز می‌کنه؛ وقتی بسته‌ست فقط همین دکمه روی تصویر می‌مونه
  const fold = (off) => { chat.off = off; box.classList.toggle('off', off); tog.setAttribute('aria-expanded', !off); tog.innerHTML = off ? `<span>${icon('chat', 20)}چت<i class="dot off"></i></span>` : `<span>${icon('x', 18)}بستن چت</span>`; if (!off) down(); };
  const input = form.msg, send = $('button', form), down = () => { list.scrollTop = list.scrollHeight; }; let timer = 0;
  const add = (m, mine) => {
    const stay = !mine && list.scrollHeight - list.scrollTop - list.clientHeight > 40; // داره پیام‌های قبلی رو می‌خونه؛ نپره پایین
    chat.all.push(m); list.insertAdjacentHTML('beforeend', chatLine(m)); list.lastElementChild.classList.add('new');
    if (chat.all.length > 60) { chat.all.shift(); const h = list.scrollHeight; list.firstElementChild.remove(); if (stay) list.scrollTop -= h - list.scrollHeight; }
    if (!stay) down(); if (chat.off) $('.dot', tog)?.classList.remove('off'); // پیام تازه وقتی چت بسته‌ست
  };
  const later = () => { timer = setTimeout(() => { add(sample(chat.next++)); later(); }, 2200 + Math.random() * 2300); };
  list.innerHTML = chat.all.map(chatLine).join(''); fold(!!chat.off); tog.addEventListener('click', () => { fold(!chat.off); buzz(8); move(chat.off ? tog : list, [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 260 }); }); down(); if (demo.length) later();
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  send.addEventListener('mousedown', (e) => e.preventDefault()); // کیبورد گوشی بعد از فرستادن باز بمونه
  form.addEventListener('submit', (e) => { e.preventDefault(); const text = input.value.trim(); if (!text) return; add({ name: 'تو', text, me: true }, true); input.value = ''; send.disabled = true; emit('chat', { raffle: r.id, text }); });
  return () => clearTimeout(timer);
}
// پخش زنده: تصویر تقریباً کل صفحه‌ست، چت روی پایینشه و کدها بالای تصویر، زیر دکمه‌ی بستن. stream الان یه عکس نمونه‌ست؛ آدرس mp4 هم قبول می‌کنه
Screens.live = (id) => {
  const r = raffle(id); if (!r || !isLive(r)) return null;
  return {
    title: `پخش زنده‌ی ${r.title}`,
    html: `<div class="pz is-live on-air"><div class="pz-pic">${pic({ ...r, image: r.stream || r.liveImage || r.image })}${r.chat === false ? '' : chatBox()}</div><div class="top">${round('x', 'بستن', 'back:/raffle/' + r.id, 'dark')}<span class="chip solid">${liveMark('زنده')}</span></div>
  <main class="air"><h1 class="sr">پخش زنده‌ی ${r.title}</h1>${Store.chancesOf(r).length ? `<b>${Store.chancesOf(r).length > 1 ? 'کدهای تو' : 'کد تو'}</b><div class="air-c" tabindex="0">${raffleCodes(r)}</div>` : noTicket}</main></div>`,
    mount: (root) => runChat(root, r),
  };
};

// قرعه‌کشی تموم‌شده: عکس خودش با برچسب «تمام شده»، وضعیت کاربر، جایزه‌ش اگه برده، و لیست برنده‌ها
const RESULTS = { won: 'برنده شدی', lost: 'برنده نشدی', wait: 'منتظر نتیجه', none: 'شرکت نکردی' };
const resultTag = (r) => { const k = resultOf(r); return `<span class="res r-${k}">${k === 'won' ? icon('check', 16, 3) : ''}${RESULTS[k]}</span>`; };
const winnersBox = (r) => { const me = winCode(r); return `<section class="wins"><div class="my-h"><b>برنده‌ها</b><span class="cnt">${fa(r.winners.length)}</span></div><ul>${r.winners.map(([name, code]) => `<li class="${code === me ? 'me' : ''}"><span>${code === me ? 'تو' : esc(name)}</span>${codeTag(code)}</li>`).join('')}</ul></section>`; };
function endedPage(r) {
  const k = resultOf(r), o = k === 'won' && Store.winOf(r), over = o && expired(o), from = /^\/prizes/.test(stack[idx - 1]) ? stack[idx - 1] : '/history'; // از هر جا اومده، بستن همون‌جا برمی‌گرده
  const say = { won: `تبریک! کد ${codeTag(winCode(r) || '')} برنده شد.`, lost: Store.chancesOf(r).length > 1 ? 'این بار بلیت‌هات برنده نشدن.' : 'این بار بلیتت برنده نشد.', none: 'توی این قرعه‌کشی بلیت نداشتی.' };
  return {
    title: r.title, act: { activate },
    html: `<div class="pz ended"><div class="pz-pic">${bigPic(r)}</div><div class="top">${round('x', 'بستن', 'back:' + from, 'dark')}<span class="chip solid">تمام شده</span></div>
  <main class="info pz-b"><h1 class="h1">${r.title}</h1><p class="desc">${r.winners ? say[k] : 'برنده‌ها به‌زودی همین‌جا اعلام می‌شن.'}</p>${o ? (over ? `<p class="desc">کد جایزه ${codeUntil(o)} منقضی شد.</p>` : codeBox(deliveryOf(o).label, o.code) + (o.active ? '' : `<p class="desc">${deliveryOf(o).note(o)}.</p>`)) : ''}${myTickets(r)}${facts([['وضعیت', 'تمام شده'], ['وضعیت تو', resultTag(r)], ['زمان قرعه‌کشی', `${drawWeek(r)} ${drawDay(r)}، ${drawTime(r)}`], ...winsRow(r), ...peopleRow(r)])}${r.winners ? winnersBox(r) : ''}</main><footer class="foot">${(o && !over && ownedFoot(o)) || (wide() ? btn('بستن', 'dim', 'soft') : btn('قرعه‌کشی‌های دیگه', 'next:/prizes'))}</footer></div>`,
  };
}

Screens.raffle = (id) => {
  const r = raffle(id); if (!r) return null;
  if (isPast(r)) return freshWin(r) ? wonScreen(Store.claim(r), 'back-result') : endedPage(r); // بار اول که برده، اول انیمیشن برنده شدن
  if (isLive(r)) return livePage(r);
  const s = Store.s, have = Store.chancesOf(r).length, P = r.price;
  return {
    title: r.title,
    html: prizePage({
      x: r, back: '/prizes', cls: 'is-open', chip: tokenIcon(18) + fa(s.tokens),
      body: timer(r) + myTickets(r) + facts([['زمان قرعه‌کشی', `${drawWeek(r)} ${drawDay(r)}، ${drawTime(r)}`], ['قیمت هر بلیت قرعه‌کشی', `${tokenIcon(17)}${fa(P)} توکن`], ...winsRow(r), ...peopleRow(r)]),
      foot: `<div class="step"><div><b>چند تا بلیت؟</b><small></small></div><div class="step-c"><button type="button" data-up aria-label="یه بلیت بیشتر">${icon('plus', 22, 2.5)}</button><output aria-live="polite"></output><button type="button" data-down aria-label="یه بلیت کمتر">${icon('minus', 22, 2.5)}</button></div></div><div class="buy"></div>`,
    }),
    mount(root) {
      let n = Math.max(1, Math.min(2, Store.maxChances(r)));
      const out = $('output', root), up = $('[data-up]', root), down = $('[data-down]', root), hint = $('.step small', root), foot = $('.buy', root), max = Store.maxChances(r);
      const top = Math.max(100, max); // بلیت سقف نداره؛ این فقط جلوی بی‌نهایت شمردن دکمه رو می‌گیره
      const paintFoot = (dir = 0) => {
        out.textContent = fa(n); if (dir) move(out, [{ transform: `translateY(${dir * 18}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220 });
        down.disabled = n <= 1; up.disabled = n >= top; const cost = n * P, miss = cost - s.tokens;
        foot.innerHTML = miss > 0 ? btn('با انجام مأموریت، توکن بگیر', 'home', 'amber') : btn(`با ${fa(cost)} توکن، ${fa(n)} بلیت بگیر`, 'buy');
        hint.textContent = miss > 0 ? `${fa(miss)} توکن کم داری` : ''; hint.classList.toggle('warn', miss > 0);
      };
      const hold = (b, d) => { // نگه داشتن دکمه، تندتر می‌شمره
        let t; const step = () => { const m = Math.max(1, Math.min(top, n + d)); if (m === n) return; n = m; paintFoot(d); };
        const stop = () => clearTimeout(t); b.onclick = (e) => { if (e.detail === 0) step(); };
        b.onpointerdown = (e) => { if (e.button) return; step(); let w = 380; const loop = () => { step(); w = Math.max(60, w * 0.8); t = setTimeout(loop, w); }; t = setTimeout(loop, w); };
        b.onpointerup = b.onpointerleave = b.onpointercancel = stop; return stop;
      };
      const a = hold(up, 1), b = hold(down, -1); paintFoot();
      this.act = { buy: async () => { const e = $('.foot .btn', root); if (e.disabled) return; e.disabled = true; if (!Store.buyChances(r, n)) { paintFoot(); return; } buzz(20); await fly(e, $('.pz-pic', root), tokenIcon(28), Math.min(9, 3 + n)); if (root.isConnected) go('/ticket', { replace: true }); } };
      return () => { a(); b(); };
    },
  };
};

const BARS = [3, 6, 2, 4, 8, 2, 3, 6, 4, 2, 7, 3, 2, 5, 3, 8, 2, 4, 3, 6, 2, 5].map((w) => `<i style="width:${w}px"></i>`).join('');
Screens.ticket = () => {
  const t = Store.s.ticket, r = t && raffle(t.id); if (!r) return null;
  return {
    title: 'بلیتت ثبت شد', full: true,
    html: `<div class="tk">${beam()}<div class="top">${round('x', 'بستن', 'back:/prizes')}</div><h1 class="shout sm">${fa(t.n.length)} بلیت گرفتی!</h1>
      <div class="printer"><i class="slot" aria-hidden="true"></i><div class="paper"><i class="under" aria-hidden="true"></i><section class="stub" aria-label="بلیت قرعه‌کشی"><div class="stub-a">${pic(r)}</div><div class="stub-t"><b>${r.title}</b><p>${drawDay(r)}، ساعت ${drawTime(r)}</p></div><div class="stub-n"><span>کد<br>قرعه‌کشی</span><b>${t.n.slice(0, 2).map((c) => codeTag(c)).join('<br>')}</b></div>${t.n.length > 2 ? `<small class="stub-m">و ${fa(t.n.length - 2)} کد دیگه</small>` : ''}<div class="bars" aria-hidden="true">${BARS}</div></section></div></div>
      <footer class="foot"><p class="say2"><b>الان ${fa(Store.chancesOf(r).length)} بلیت داری.</b> نتیجه رو روز قرعه‌کشی همین‌جا ببین.</p>${btn('برو سراغ مأموریت‌ها', 'home')}${btn('بلیت‌های من', 'next:/history', 'text')}</footer></div>`,
    async mount(root) {
      const p = $('.paper', root);
      p.onpointermove = (e) => { if (calm.matches) return; const b = p.getBoundingClientRect(); p.style.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 14}deg`); p.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 18}deg`); };
      p.onpointerleave = () => { p.style.setProperty('--rx', '0deg'); p.style.setProperty('--ry', '0deg'); };
      await wait(1500); if (root.isConnected) { confetti({ n: 60, y: 0.45, spread: 0.9 }); buzz([15, 30, 15]); }
    },
  };
};

const ownedFoot = (o) => { const d = deliveryOf(o); return !d.action ? '' : o.active ? `<p class="note ok">${icon('check', 18, 3)} فعال شد</p>` : btn(d.action, 'activate:' + o.code); };
const activate = async (code) => { if (!Store.activate(code)) return; const b = $(`[data-act="activate:${code}"]`); buzz(20); if (b) b.outerHTML = `<p class="note ok in">${icon('check', 18, 3)} فعال شد</p>`; if (!$('.sheet-wrap')) toast('فعال شد، مبارکت باشه!'); };

Screens.item = (id) => {
  const x = shopItem(id); if (!x) return null;
  const s = Store.s, miss = x.price - s.gems, o = Store.bought(x); if (!o && !shopOn()) return null; // فروشگاه خاموشه؛ فقط چیزی که قبلا خریده باز می‌شه
  // قبلا خریده: به جای خرید، کدش رو نشون بده
  if (o) {
    const over = expired(o), f = over ? '' : ownedFoot(o);
    return { title: x.title, act: { activate }, html: prizePage({ x, back: shopPath(), chip: icon('check', 16, 3) + 'خریدی', body: over ? `<p class="desc">کدش ${codeUntil(o)} منقضی شد.</p>` : `${codeBox(deliveryOf(o).label, o.code)}<p class="desc">${prizeNote(o)}</p>`, foot: f + btn('جوایز من', 'next:/history', f ? 'text' : 'soft') }) };
  }
  return {
    title: x.title,
    html: prizePage({
      x: { ...x, desc: x.desc || 'بعد از خرید، کدش رو همون لحظه می‌گیری.' }, back: shopPath(), chip: gemIcon(17) + 'خرید مستقیم',
      body: facts([['قیمت', `${gemIcon()} ${fa(x.price)} جم`], ['موجودی تو', `${fa(s.gems)} جم`], miss > 0 ? ['کم داری', `${fa(miss)} جم`] : ['بعد از خرید', `${fa(-miss)} جم`]]) + (miss > 0 ? `<div class="pz-m">${meter(s.gems / x.price)}</div>` : ''),
      foot: miss > 0 ? `<p class="note warn">${fa(miss)} جم دیگه لازم داری</p>${btn('با انجام مأموریت، جم بگیر', 'home', 'amber')}` : btn(`خرید با ${fa(x.price)} جم`, 'get'),
    }),
    act: {
      activate,
      get: async () => {
        const b = $('.foot .btn'); if (b.disabled) return; b.disabled = true;
        const o = Store.buyItem(x); if (!o) { render(); return; } buzz(20);
        await fly(b, $('.pz-pic'), gemIcon(28), 9); const v = $('.pz'); if (!v) return;
        confetti({ n: 90, y: 0.3 }); pop($('.pz-pic .pic'));
        $('.info', v).innerHTML = `<div class="in"><h1 class="h1" tabindex="-1">خریدت انجام شد!</h1><p class="desc">${x.title}. ${deliveryOf(o).note(o)}.</p>${codeBox(deliveryOf(o).label, o.code)}</div>`;
        $('.foot', v).innerHTML = ownedFoot(o) + btn('جوایز من', 'next:/history', 'text'); $('.info .h1', v).focus({ preventScroll: true });
      },
    },
  };
};

Screens.won = () => { const o = Store.s.owned.find((x) => x.code === Store.s.won); return o ? wonScreen(o, 'back:/prizes') : null; };
// شمارش، بعد «بردی!» با کاغذرنگی. close می‌گه دکمه‌ی بستن کجا بره؛ back-result یعنی همین آدرس، ولی این بار صفحه‌ی نتیجه
function wonScreen(o, close) {
  const x = prizeOf(o.id), d = deliveryOf(o);
  return {
    title: 'برنده شدی', full: true, act: { activate, 'back-result': () => { render(); cur.el.scrollTop = 0; cur.el.focus({ preventScroll: true }); }, tell: async () => { const text = `توی قرعه‌کشی «${x.title}» بردم!`; if (navigator.share) { try { await navigator.share({ text }); } catch { /* بست */ } } else toast(await copyText(text) ? 'متنش کپی شد' : text); } },
    html: `<div class="win big-win c-main">${beam('wide')}${beam()}<div class="top">${round('x', 'بستن', close, 'dark')}</div><div class="count" aria-hidden="true"><span class="disc"><i class="sweep"></i><b></b></span></div>
      <div class="after"><main><div class="won-pic">${pic(x)}</div><h1 class="shout xl">بردی!</h1><p class="lead">${x.title} مال توئه</p></main><section class="panel clear"><div class="code-w">${codeBox(d.label, o.code)}</div>${d.action ? (o.active ? ownedFoot(o) : btn(d.action, 'activate:' + o.code, 'dark')) : `<p class="won-n">${d.note(o)}</p>`}${btn(icon('share', 20) + 'به دوستات بگو', 'tell', 'text')}</section></div></div>`,
    async mount(root) {
      const w = $('.big-win', root), c = $('.count b', root);
      if (!calm.matches) { w.classList.add('counting'); for (const n of [3, 2, 1]) { c.textContent = fa(n); move(c, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260 }); buzz(12); await wait(760); if (!root.isConnected) return; } }
      w.classList.remove('counting'); w.classList.add('revealed'); buzz([40, 40, 80]); confetti({ n: 150, y: 0.35, spread: 1.3 }); await wait(700); if (root.isConnected) confetti({ n: 80, x: 0.2, y: 0.3 }); await wait(350); if (root.isConnected) confetti({ n: 80, x: 0.8, y: 0.3 });
    },
  };
}
