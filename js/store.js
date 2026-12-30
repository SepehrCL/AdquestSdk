// وضعیت کاربر: توی مرورگر ذخیره می‌شه. برای اتصال واقعی، همین تابع‌ها باید به سرور وصل بشن.
const keyOf = () => `${DATA.id}-club-v1`; // هر برند حساب خودش رو داره
const DAY = 864e5;
const dayKey = (ago = 0, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() - ago); return d.toLocaleDateString('en-CA'); };
const today = () => dayKey();

// کد قرعه‌کشی: ۶ کاراکتر، حرف بزرگ انگلیسی و عدد، از هر کدوم دست‌کم دو تا، مثل K7M2QX.
// حرف‌های صدادار و اون‌هایی که با عدد اشتباه می‌شن (O، I، L و 0، 1) توش نیستن. توی نسخه‌ی واقعی کد از سرور میاد
function raffleCode(rand = Math.random) {
  const set = 'BCDFGHJKMNPQRSTVWXYZ23456789'; let c;
  do c = Array.from({ length: 6 }, () => set[Math.floor(rand() * set.length)]).join(''); while (c.replace(/\D/g, '').length < 2 || c.replace(/\d/g, '').length < 2);
  return c;
}
// کدهای چهاررقمی قدیمی که توی گوشی کسی مونده؛ هر عدد همیشه همون یه کد می‌شه
const fromNumber = (n) => { let x = n; return raffleCode(() => { x = (x * 48271) % 2147483647; return x / 2147483647; }); };

// فروشگاه جم روشنه یا نه: توی پنل ادمین خاموش و روشن می‌شه (برای هر برند جدا)، و اگه shop توی data.js خالی باشه خودش خاموشه.
// خاموش که باشه جم هم مصرفی نداره: از موجودی، مأموریت‌ها و جدول بازی‌ها می‌ره، و جایزه‌ای که فقط جم بود همون‌قدر توکن می‌شه
// فروشگاهی که هست ولی الان جایزه‌ای نداره: shopSoon: true توی data.js؛ تبش می‌مونه و حالت خالیش میاد
const shopOn = () => (DATA.shop.length > 0 || !!DATA.shopSoon) && !(DATA.demo && Store.s?.noShop);
const payOf = (p) => (shopOn() || !p?.gems ? p || {} : { ...p, tokens: p.tokens || p.gems, gems: 0 });

const Store = {
  s: null,
  fresh() {
    const u = JSON.parse(JSON.stringify(DATA.startUser));
    return {
      tokens: u.tokens, gems: u.gems, chances: u.chances, owned: u.owned.map(({ daysAgo, ...o }) => ({ ...o, at: Date.now() - daysAgo * DAY })), past: u.past,
      done: Object.fromEntries(Object.entries(u.done || {}).map(([k, daysAgo]) => [k, Date.now() - daysAgo * DAY])), survey: u.survey || {}, v: 3, profile: { photo: u.photo }, daily: { count: u.dailyCount, last: '' },
      friends: u.friends, muted: false, last: null, won: false, seenIntro: false, best: {}, week: {}, // best: رکورد هر مینی‌گیم؛ week: بهترین امتیاز همین هفته، برای جدول امتیازها
    };
  },
  load() {
    try { this.s = JSON.parse(localStorage.getItem(keyOf())); } catch { this.s = null; }
    const f = this.fresh(), old = this.s || {};
    this.s = { ...f, ...old, ...(old.v >= 3 ? {} : { done: { ...f.done, ...old.done }, survey: { ...f.survey, ...old.survey }, ...(DATA.demo ? { chances: { ...f.chances, ...old.chances }, owned: [...(old.owned || []), ...f.owned.filter((o) => !old.owned?.some((x) => x.code === o.code))] } : {}), v: 3 }), ...(DATA.demo ? { past: f.past } : {}) }; // حساب‌های قبل از صفحه‌ی تاریخچه
    delete this.s.history;
    const text = (c) => (typeof c === 'number' ? fromNumber(c) : c); if (!Array.isArray(this.s.chances)) for (const k in this.s.chances) this.s.chances[k] = this.s.chances[k].map(text); if (this.s.ticket) this.s.ticket.n = this.s.ticket.n.map(text);
    if (DATA.demo) DATA.raffles.filter((r) => (isLive(r) || isPast(r)) && !(r.id in this.s.chances) && f.chances[r.id]).forEach((r) => { this.s.chances[r.id] = f.chances[r.id]; }); // حساب نمونه‌ی قدیمی هم کدهای قرعه‌کشی زنده و تموم‌شده رو داشته باشه
    if (Array.isArray(this.s.chances)) Object.assign(this.s, { chances: { year: this.s.chances.map(fromNumber) }, ticket: null }); // نسخه‌ی قبلی فقط یه قرعه‌کشی داشت
  },
  save() { try { localStorage.setItem(keyOf(), JSON.stringify(this.s)); } catch { /* حالت خصوصی مرورگر */ } },
  reset() { this.s = { ...this.fresh(), menu: this.s.menu, size: this.s.size, noShop: this.s.noShop }; this.save(); }, // جای منو، اندازه‌ی صفحه و کلید فروشگاه جم با ریست عوض نمی‌شن

  // جایزه‌ی یه مأموریت
  reward(q, { finish = true, pay = q } = {}) {
    if (finish && this.s.done[q.id]) return false;
    const { tokens = 0, gems = 0 } = payOf(pay);
    this.s.last = { id: q.id, tokens, gems, from: this.s.tokens, fromGems: this.s.gems };
    this.s.tokens += tokens; this.s.gems += gems;
    if (pay.prize) { this.s.last.code = this.code(pay.prize.prefix || 'GIFT'); this.s.owned.unshift({ id: pay.prize.id, code: this.s.last.code, active: pay.prize.delivery === 'auto', at: Date.now() }); } // جایزه‌ی قطعی: همون لحظه می‌ره توی «جوایز من»
    if (finish) this.s.done[q.id] = Date.now();
    this.save();
    emit('reward', { quest: q.id, tokens, gems, ...(pay.prize && { prize: pay.prize.id, code: this.s.last.code }) });
    return true;
  },
  // چند روز پشت سر هم اومده؛ اگه یه روز جا بیفته، از صفر شروع می‌شه
  streak() { const { count, last } = this.s.daily; return count < 7 && last && last !== today() && last !== dayKey(1) ? 0 : count; },
  dailyReady() { return this.s.daily.last !== today() && this.streak() < 7; },
  // روزهای ۱ تا ۶ جایزه‌ی کوچیک همون روز (day)، روز هفتم جایزه‌ی بزرگ خود مأموریت
  checkIn(q) {
    if (!this.dailyReady()) return false;
    const n = this.streak() + 1, full = n >= 7; this.s.daily = { count: n, last: today() };
    if (full) this.s.done[q.id] = Date.now();
    return this.reward(q, { finish: false, pay: full ? q : q.day || {} });
  },
  isOpen(q) { return !this.s.done[q.id] && (q.type !== 'daily' || this.dailyReady()); },

  chancesOf(r) { return this.s.chances[r.id] || []; },
  maxChances(r) { return r && !isLive(r) ? Math.max(0, Math.floor(this.s.tokens / r.price)) : 0; },
  buyChances(r, n) {
    if (isPast(r) || n < 1 || n > this.maxChances(r)) return null;
    const got = [], used = new Set(this.chancesOf(r));
    while (got.length < n) { const x = raffleCode(); if (!used.has(x)) { used.add(x); got.push(x); } }
    this.s.tokens -= n * r.price; this.s.chances[r.id] = [...this.chancesOf(r), ...got]; this.s.ticket = { id: r.id, n: got };
    this.save();
    emit('chance', { raffle: r.id, count: n });
    return got;
  },
  code(prefix) { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return prefix + '-' + Array.from({ length: 4 }, () => A[Math.floor(Math.random() * A.length)]).join(''); },
  bought(item) { return this.s.owned.find((o) => o.id === item.id); }, // هر جایزه‌ی فروشگاه فقط یه بار خریده می‌شه، حتی اگه کدش منقضی شده باشه
  buyItem(item) {
    if (!shopOn() || this.bought(item) || this.s.gems < item.price) return null;
    const o = { id: item.id, code: this.code(item.prefix), active: false, at: Date.now() };
    this.s.gems -= item.price; this.s.owned.unshift(o);
    this.save();
    emit('purchase', { item: item.id });
    return o;
  },
  activate(code) { const o = this.s.owned.find((x) => x.code === code); if (!o || o.active) return false; o.active = true; this.save(); emit('activate', { item: o.id, code }); return true; },
  // جایزه‌ی قرعه‌کشی‌ای که برده؛ بار اول ساخته می‌شه و بعدش توی «جوایز من» هم هست
  winOf(r) { return this.s.owned.find((o) => o.id === r.id); },
  claim(r) {
    const o = { id: r.id, code: this.code(r.prefix || 'WIN'), active: false, at: Date.now() };
    this.s.owned.unshift(o); this.save(); emit('win', { raffle: r.id });
    return o;
  },
  // فقط برای نمایش: برنده رو در حالت واقعی سرور مشخص می‌کنه
  demoWin() {
    const mine = DATA.raffles.filter((x) => !isPast(x) && this.chancesOf(x).length), r = mine.find((x) => x.delivery === 'code') || mine[0] || mainRaffle(DATA.raffles);
    const o = { id: r.id, code: this.code(r.prefix || 'WIN'), active: false, at: Date.now() };
    this.s.owned.unshift(o); delete this.s.chances[r.id]; this.s.won = o.code; this.save();
    return o;
  },
};

// خبر دادن به صفحه‌ای که باشگاه توش باز شده
function emit(type, detail = {}) {
  window.dispatchEvent(new CustomEvent(`${DATA.id}-club`, { detail: { type, ...detail } }));
  if (window.parent !== window) window.parent.postMessage({ source: `${DATA.id}-club`, type, ...detail }, '*');
}

const fa = (n) => Number(n).toLocaleString('fa-IR', { useGrouping: Math.abs(n) >= 10000 });
const faText = (s) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
function faDay(at) {
  const d = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / DAY);
  if (d <= 0) return 'امروز';
  if (d === 1) return 'دیروز';
  return new Date(at).toLocaleDateString('fa-IR-u-ca-persian', { day: 'numeric', month: 'long' });
}
const faDate = (at, opt = { day: 'numeric', month: 'long' }) => new Date(at).toLocaleDateString('fa-IR-u-ca-persian', { timeZone: 'Asia/Tehran', ...opt });
const daysTo = (at) => Math.max(0, Math.round((new Date(at).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY));
const timeLeft = (at) => { const d = daysTo(at); return d ? `${fa(d)} روز مونده` : 'روز آخره'; };
const quest = (id) => DATA.quests.find((q) => q.id === id);
// live یعنی همین الان داره برگزار می‌شه: بلیت دیگه فروخته نمی‌شه و صفحه‌ش می‌شه صفحه‌ی پخش
const isLive = (r) => !!r.live;
const isPast = (r) => !isLive(r) && Date.now() > new Date(r.drawAt);
// نتیجه‌ی کاربر توی قرعه‌کشی تموم‌شده: won برنده، lost برنده نشده، wait هنوز اعلام نشده، none شرکت نکرده.
// winners لیست [اسم کوتاه، کد] برنده‌هاست و از سرور میاد؛ تا نیومده یعنی منتظر نتیجه
const winCode = (r) => Store.chancesOf(r).find((c) => r.winners?.some(([, w]) => w === c));
const resultOf = (r) => (!Store.chancesOf(r).length ? 'none' : !r.winners ? 'wait' : winCode(r) ? 'won' : 'lost');
const freshWin = (r) => isPast(r) && resultOf(r) === 'won' && !Store.winOf(r); // برده ولی هنوز بازش نکرده
// چیزهایی که الان برای نشون دادن داریم. توی نسخه‌ی نمایشی هر بخش از پنل ادمین خاموش می‌شه تا حالت خالیش دیده بشه؛ خود داده‌ها دست نمی‌خورن
const isOff = (k) => !!(DATA.demo && Store.s?.off?.[k]);
const questsNow = () => (isOff('quests') ? [] : DATA.quests);
const rafflesNow = () => DATA.raffles.filter((r) => !isOff(isPast(r) ? 'over' : 'raffles'));
const shopNow = () => (isOff('shop') ? [] : DATA.shop);
const myRaffles = () => DATA.raffles.filter((r) => Store.chancesOf(r).length && !isOff(isPast(r) ? 'results' : 'tickets')); // قرعه‌کشی‌هایی که توشون بلیت داره
const ownedNow = () => Store.s.owned.filter((o) => !isOff(raffle(o.id) ? 'results' : 'gem')), pastNow = () => (isOff('gem') ? [] : Store.s.past);
const raffle = (id) => DATA.raffles.find((r) => r.id === id);
const shopItem = (id) => DATA.shop.find((x) => x.id === id);
const questPrize = (id) => DATA.quests.find((q) => q.prize?.id === id)?.prize; // جایزه‌ی مستقیم یه مأموریت
const prizeOf = (id) => raffle(id) || shopItem(id) || questPrize(id) || { id, title: 'جایزه', delivery: 'code' };
const mainRaffle = (xs = rafflesNow()) => { const open = xs.filter((r) => !isPast(r) && !isLive(r)); return open.find((r) => r.featured) || open[0]; };
const raffleLeft = (r) => { if (isPast(r)) return 'تمام شده'; const d = daysTo(r.drawAt); return d ? `${fa(d)} روز مونده` : `${fa(Math.max(1, Math.ceil((new Date(r.drawAt) - Date.now()) / 36e5)))} ساعت مونده`; };
