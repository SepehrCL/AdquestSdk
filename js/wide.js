// نسخه‌ی آیپد و دسکتاپ. فقط برای برندی که توی data.js نوشته wide: true؛ نسخه‌ی گوشی دست نمی‌خوره.
// چیدمان: منوی کناری ثابت، نوار بالا با تب‌ها و موجودی، بنر بزرگ، و شبکه‌ی کارت‌ها. استایلش همه توی css/wide.css
// توی نسخه‌ی نمایشی اندازه از پنل ادمین انتخاب می‌شه؛ «دسکتاپ» و نسخه‌ی واقعی خودشون از پهنای صفحه می‌فهمن
PATHS.user = 'M12 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8M4.500 20.500c0-3.600 3.300-6 7.500-6s7.500 2.400 7.500 6';
const SIZES = { phone: 'گوشی', tablet: 'آیپد', desktop: 'دسکتاپ' };
const sizeIcon = (k) => `<svg class="i" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${{ phone: 'M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 17.800h2', tablet: 'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10.500 17.800h3', desktop: 'M4.500 4h15A1.500 1.500 0 0 1 21 5.500v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 14.500v-9A1.500 1.500 0 0 1 4.500 4zM8.500 20h7M12 16v4' }[k]}"/></svg>`;
const sizeSeg = () => (DATA.wide ? `<div class="mseg mseg-3" role="group" aria-label="اندازه‌ی صفحه">${Object.entries(SIZES).map(([k, t]) => `<button type="button" data-act="size:${k}" aria-pressed="${picked() === k}">${sizeIcon(k)}${t}</button>`).join('')}</div>` : '');

let size = 'phone'; // اندازه‌ای که الان انتخاب شده
let tall = false; // آیپد عمودی: همون چیدمان گوشیه، فقط توی قاب آیپد
const wide = () => size !== 'phone' && !tall;
// عکس بزرگ صفحه‌ی جایزه. آیپد عمودی عکس پهن می‌خواد. توی پنجره‌ی دسکتاپ جا باریکه، پس کل عکس کامل دیده می‌شه و لبه‌ی بالا و پایینش تا آخر قاب ادامه پیدا می‌کنه که جایزه بریده نشه
const bigPic = (x) => { const edge = `<span><img src="${asset(x.image)}" alt="" draggable="false"></span>`; return tall && x.wide ? pic({ ...x, image: x.wide }) : wide() && x.image && !/\.(mp4|webm)$/i.test(x.image) ? `<div class="dk-fit">${edge}${edge}${pic(x)}</div>` : pic(x); };
// اندازه‌ای که کاربر انتخاب کرده. «دسکتاپ» ریسپانسیوه: پنجره که کوچیک بشه، منوی کناری اول فقط آیکون می‌شه، بعد چیدمان گوشی تمام‌عرض میاد و آخرش خود گوشی. نسخه‌ی واقعی هم همیشه همینه
const picked = () => (!DATA.wide ? 'phone' : !DATA.demo ? 'desktop' : SIZES[Store.s.size] ? Store.s.size : 'phone');
const RAIL = 760, FULL = 1100, PHONE = 560; // کمتر از FULL منو آیکونی، کمتر از RAIL چیدمان گوشی، کمتر از PHONE خود گوشی
const touch = () => matchMedia('(pointer: coarse)').matches;
const sizeNow = () => { const k = picked(); return k !== 'desktop' ? k : innerWidth < PHONE || (touch() && innerHeight < PHONE) ? 'phone' : innerWidth < FULL ? 'tablet' : 'desktop'; };
// دسکتاپ همیشه کل پنجره رو می‌گیره. آیپد نمایشی توی قاب خودش میاد، افقی یا عمودی به شکل پنجره، و اگه جا نشه با هم کوچیک می‌شه (appK)
function fit() {
  const app = $('#app'), W = innerWidth, H = innerHeight; let w = W, h = H; appK = 1; tall = false;
  app.classList.remove('framed');
  if (size === 'tablet') {
    const own = picked() === 'desktop' || !DATA.demo || (touch() && Math.min(W, H) >= 700); // خود صفحه، نه قاب نمایشی
    if (!own) { [w, h] = W > H ? [1180, 820] : [820, 1180]; appK = Math.min(1, (W - 36) / w, (H - 36) / h); app.classList.add('framed'); }
    tall = own && picked() === 'desktop' ? W < RAIL || (touch() && h > w) : h > w;
  }
  app.toggleAttribute('data-wide', wide()); app.toggleAttribute('data-tall', tall); app.dataset.size = size;
  app.style.cssText = size === 'phone' ? '' : `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;${appK === 1 ? '' : `transform:scale(${appK})`}`;
}
addEventListener('resize', () => { const was = tall; if (sizeNow() === size) { fit(); if (tall === was) return; } wear(); shown = null; render(); });
function setSize(k) {
  closeSheet(true); if (k === picked()) return; Store.s.size = k; Store.save(); buzz(10); wear(); shown = null; render();
  move($('#app'), [{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); toast(`الان نسخه‌ی ${SIZES[k]} رو می‌بینی`);
}

// صفحه‌ای که کنارش منو هست، با فلش برمی‌گرده؛ ضربدر مال بستن خود باشگاهه
const backArrow = (el) => { const b = $('.top .round', el); if (b) { b.innerHTML = icon('right'); b.setAttribute('aria-label', 'برگشت'); } };

// چقدر از یه مأموریت جلو رفته، بین ۰ و ۱؛ و همون به نوشته
const surveyDone = (q) => (Store.s.survey[q.id]?.a || []).filter((x) => x >= 0).length;
const seenOf = (q) => (q.type === 'video' && !Store.s.done[q.id] ? Store.s.seen?.[q.id] || 0 : 0); // چند ثانیه از ویدیو رو دیده
const VIDEO = 0.6; // ویدیو ۶۰٪ یه مأموریت ویدیوییه و سؤال‌هاش ۴۰٪
const partOf = (q) => (isOff('busy') ? 0 : q.type === 'video' ? VIDEO * Math.min(1, seenOf(q) / q.video.seconds) : q.type === 'profile' ? profileDone() / 3 : q.type === 'daily' ? Store.streak() / 7 : q.type === 'survey' ? surveyDone(q) / q.questions.length : 0);
const partText = (q) => ({ video: () => `${fa(Math.max(1, Math.ceil(q.video.seconds - seenOf(q))))} ثانیه مونده`, profile: () => `${fa(profileDone())} از ۳ قدم`, daily: () => `${fa(Store.streak())} از ۷ روز`, survey: () => `${fa(surveyDone(q))} از ${fa(q.questions.length)} سؤال` }[q.type]());
// حلقه‌ی جایزه. مأموریت که شروع نشده باشه یه کاشی ساده‌ست، شروع که بشه دورش حلقه‌ی پیشرفت میاد
const ring = (p, inner, on = p > 0) => `<span class="dk-ring ${on ? 'on' : ''}">${on ? `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29.500"/><circle class="at" cx="32" cy="32" r="29.500" pathLength="100" stroke-dasharray="${Math.round(p * 100)} 100"/></svg>` : ''}<span>${inner}</span></span>`;

// منوی کناری: لوگو و بستن، بخش‌ها، قرعه‌کشی‌هایی که توشون بلیت داره، و پایینش مأموریت نیمه‌کاره و حساب کاربر.
// روی آیپد فقط آیکون‌ها با اسم کوتاه زیرشون. دکمه‌ی پنل ادمین هم همین‌جاست
const SIDE_OF = { raffle: 'prizes', item: 'prizes', board: 'home' };
let sideHtml = '';
function side() {
  const el = $('.dk-side'); if (!el) return;
  const full = size === 'desktop', s = Store.s, bare = !!cur?.bare, busy = questsNow().filter((q) => !s.done[q.id] && partOf(q) > 0).sort((a, b) => !!seenOf(b) - !!seenOf(a) || Store.isOpen(b) - Store.isOpen(a) || partOf(b) - partOf(a))[0];
  const mine = full ? myRaffles().filter((r) => !isPast(r)).sort((a, b) => isLive(b) - isLive(a) || new Date(a.drawAt) - new Date(b.drawAt)).slice(0, 5) : [];
  const html = `<div class="dk-top">${full ? `<img class="logo" src="${asset(DATA.logo)}" alt="${DATA.name}">` : ''}${round('x', `برگشت به ${DATA.name}`, 'close')}</div>
    <nav class="dk-nav" aria-label="بخش‌ها">${TABS.map(([k, p, l, i]) => `<button type="button" data-act="tab:${p}" data-side="${k}"><span>${icon(i || questIcon())}${k === 'history' && unusedPrize() ? '<i class="dot"></i>' : ''}</span>${l}</button>`).join('')}</nav>
    ${mine.length ? `<section class="dk-mine"><h2>بلیت‌های من</h2>${mine.map((r) => `<button type="button" data-act="raffle:${r.id}" aria-haspopup="dialog">${pic(r)}<span><b>${r.title}</b><small>${isLive(r) ? liveTag : `${fa(Store.chancesOf(r).length)} بلیت`}</small></span></button>`).join('')}</section>` : ''}
    <div class="dk-low">${busy ? `<div class="dk-busy"><div class="dk-busy-x"><div><button type="button" class="dk-busy-a c-${busy.color}" data-act="go:/q/${busy.id}" aria-label="جزئیات ${busy.title}">${beam()}${sticker(busy.art)}${busy.type === 'video' ? `<span class="dk-play">${icon('play', 20)}</span>` : ''}</button></div></div><button type="button" class="dk-busy-r" data-act="${questGo(busy)[1]}">${ring(partOf(busy), tokenIcon(26))}<span class="dk-busy-t"><b>${busy.title}</b><small>${partText(busy)}</small></span></button><div class="dk-busy-x"><div>${btn(questGo(busy)[0], questGo(busy)[1])}</div></div></div>` : ''}
    <div class="dk-user"><span class="dk-ava">${s.profile.name ? esc(s.profile.name[0]) : icon('user', 20)}</span><span class="dk-user-t"><b>${s.profile.name ? esc(s.profile.name) : `کاربر ${DATA.name}`}</b><small>${DATA.club}</small></span>${DATA.demo ? `<button type="button" class="dk-adm" data-act="admin" aria-label="پنل ادمین" aria-haspopup="dialog">${icon('tune', 20)}</button>` : ''}</div></div>`;
  if (html !== sideHtml) { el.innerHTML = html; sideHtml = html; }
  el.classList.toggle('off', bare); el.inert = bare; $('.dk-dim')?.classList.toggle('on', bare);
  const top = bare && base ? base : cur, on = top?.tab || SIDE_OF[top?.name]; $$('[data-side]', el).forEach((b) => { if (b.dataset.side === on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
}

// نوار بالا: آیکون و اسم بخش، تب‌ها و موجودی
const TAB_ICON = { home: () => questIcon(), prizes: () => 'gift', history: () => 'history' };
const dkTabs = (title, xs, at, attr) => (xs.length > 1 ? `<i class="dk-sep"></i><div class="dk-tabs" role="tablist" aria-label="بخش‌های ${title}">${xs.map(([k, l, dot]) => `<button type="button" role="tab" aria-selected="${k === at}" aria-controls="seg-panel" ${attr}="${k}">${l}${dot ? '<span class="dot"></span>' : ''}</button>`).join('')}</div>` : '');
const dkBar = (tab, title, tabs) => `<header class="dk-bar">${icon(TAB_ICON[tab](), 22)}<h1>${title}</h1>${tabs}<i class="grow"></i>${balance()}</header>`;
const dkPage = ({ tab, title, xs, at, attr = 'data-kind', cls = '', body }) => `${dkBar(tab, title, dkTabs(title, xs, at, attr))}<main class="dk-main ${cls}"><div class="seg-panel" id="seg-panel" ${xs.length > 1 ? 'role="tabpanel"' : ''}>${body}</div></main>`;

// کارت مأموریت: تصویر بالا، زیرش جایزه و اسم، و دکمه‌ای که خود کار رو شروع می‌کنه. بقیه‌ی کارت جزئیات رو باز می‌کنه
const cardMeta = (q) => { const s = Store.s; return s.done[q.id] ? `${faDay(s.done[q.id])} انجام شد` : q.type === 'video' ? `ویدیو، ${fa(q.video.seconds)} ثانیه` : q.type === 'daily' && !Store.dailyReady() ? 'امروز رو گرفتی' : partOf(q) > 0 ? partText(q) : { quiz: () => `کوییز، ${fa(q.quiz.length)} سؤال`, survey: () => `نظرسنجی، ${fa(q.questions.length)} سؤال`, profile: () => 'پروفایل، ۳ قدم', daily: () => 'هر روز، تا ۷ روز', invite: () => 'برای هر دوست تازه' }[q.type](); };
function questGo(q) {
  const at = `go:/q/${q.id}`;
  if (Store.s.done[q.id]) return q.type === 'video' ? ['دوباره ببین', at + '/play', 'soft'] : [q.type === 'quiz' || q.type === 'survey' ? 'دیدن جواب‌ها' : 'دیدن جزئیات', at, 'soft'];
  if (q.type === 'daily' && !Store.dailyReady()) return ['فردا بیا', at, 'soft'];
  return { video: [seenOf(q) ? 'ادامه‌ی ویدیو' : 'پخش ویدیو', at + '/play'], quiz: ['شروع کوییز', at + '/quiz'], survey: [surveyDone(q) ? 'ادامه‌ی نظرسنجی' : 'شروع نظرسنجی', at + '/survey'], profile: ['تکمیل پروفایل', at], daily: ['گرفتن جایزه', at], invite: ['دعوت دوستان', at] }[q.type];
}
const payLine = (q) => `<span class="dk-pay"><span>${tokenIcon(18)}${plus(gain(q, 'tokens'))}<span class="sr"> توکن</span></span>${shopOn() ? `<span>${gemIcon(18)}${plus(gain(q, 'gems'))}<span class="sr"> جم</span></span>` : ''}</span>`;
function questCard(q, i) {
  const done = Store.s.done[q.id], [label, act, cls] = questGo(q), more = !done && act !== `go:/q/${q.id}`;
  return `<article class="dk-card ${done ? 'is-got' : ''}" data-quest="${q.id}" style="--i:${i}"><button type="button" class="dk-art c-${q.color}" data-act="go:/q/${q.id}" tabindex="-1" aria-hidden="true">${beam()}<span class="dk-stk">${sticker(q.art)}</span>${q.type === 'video' ? `<span class="dk-play">${icon('play', 18)}</span>` : ''}</button>
    <div class="dk-in">${ring(done ? 1 : partOf(q), done ? icon('check', 28, 3) : tokenIcon(36))}<span class="dk-t"><small>${cardMeta(q)}</small><button type="button" class="dk-name" data-act="go:/q/${q.id}">${q.title}</button>${payLine(q)}</span></div>
    <div class="dk-two">${more ? btn('جزئیات', `go:/q/${q.id}`, 'soft') : ''}${btn(label, act, cls)}</div></article>`;
}
// ردیفی که با انگشت، چرخ موس یا فلش‌هاش جابه‌جا می‌شه
const dkRow = (id, xs) => `<div class="dk-slide"><div class="dk-row" data-keep="dk-${id}">${xs.join('')}</div><button type="button" class="dk-prev" data-act="shift:-1" aria-label="قبلی‌ها" hidden>${icon('right', 20, 2.4)}</button><button type="button" class="dk-next" data-act="shift:1" aria-label="بعدی‌ها" hidden>${icon('left', 20, 2.4)}</button></div>`;
const dkSec = (id, title, xs) => `<section class="dk-sec" id="${id}" aria-label="${title}"><h2 class="h2">${title}</h2>${dkRow(id, xs)}</section>`;
// همیشه به اندازه‌ی چند کارت کامل جابه‌جا می‌شه که هیچ کارتی نصفه نمونه
const shift = (d, b) => {
  const r = $('.dk-row', b.parentElement), step = r.children[0].offsetWidth + (parseFloat(getComputedStyle(r).columnGap) || 0), pad = 2 * parseFloat(getComputedStyle(r).paddingRight), n = Math.max(1, Math.floor((r.clientWidth - pad) / step));
  r.scrollTo({ left: -Math.max(0, Math.round(Math.abs(r.scrollLeft) / step) + d * n) * step, behavior: calm.matches ? 'auto' : 'smooth' });
};
// فلش‌ها فقط وقتی هستن که چیزی اون طرف مونده باشه
function rowArrows(root) {
  $$('.dk-slide', root).forEach((w) => {
    const r = $('.dk-row', w), see = () => { const at = Math.abs(r.scrollLeft), max = r.scrollWidth - r.clientWidth; $('.dk-prev', w).hidden = at < 8; $('.dk-next', w).hidden = at > max - 8; w.classList.toggle('more', at < max - 8); };
    r.addEventListener('scroll', see, { passive: true }); new ResizeObserver(see).observe(r); see();
  });
}
// بلیت‌های من: وقتی توی ردیف جا نشن، موس روشون دست می‌شه و دو تا فلش کوچیک کنار عنوان میاد. همه که جا بشن، هیچ‌کدوم نیست
const tixArrows = `<span class="tix-a" hidden><button type="button" data-act="tix:-1" aria-label="بلیت‌های قبلی">${icon('right', 16, 2.6)}</button><button type="button" data-act="tix:1" aria-label="بلیت‌های بعدی">${icon('left', 16, 2.6)}</button></span>`;
function ticketArrows(root) {
  $$('.myt', root).forEach((m) => {
    const l = $('.myt-l', m), a = $('.tix-a', m); if (!a) return; const [prev, next] = a.children;
    const see = () => { const at = Math.abs(l.scrollLeft), max = l.scrollWidth - l.clientWidth; a.hidden = max < 8; l.classList.toggle('pull', max >= 8); prev.disabled = at < 4; next.disabled = at > max - 4; };
    l.addEventListener('scroll', see, { passive: true }); new ResizeObserver(see).observe(l); see();
  });
}
const moveTix = (d, b) => {
  const l = $('.myt-l', b.closest('.myt')), step = l.children[0].offsetWidth + 8, n = Math.max(1, Math.floor((l.clientWidth + 8) / step)), max = l.scrollWidth - l.clientWidth;
  l.scrollTo({ left: -Math.min(max, Math.max(0, (Math.round(Math.abs(l.scrollLeft) / step) + +d * n) * step)), behavior: calm.matches ? 'auto' : 'smooth' });
};
const dkGrid = (xs) => `<div class="dk-grid">${xs.join('')}</div>`;
// کارت مینی‌گیم: کل کارت تصویر خود بازیه، اسمش پایین روی تصویر، و دکمه با رفتن موس روی کارت بالا میاد (روی آیپد که موس نداره، همیشه هست).
// تصویر از خود بازی ساخته می‌شه: رنگ، بازیکن، بلوک و سکه‌ی همون برند. اگه برند عکس خودش رو بخواد، cover رو توی data.js به بازی بده
const CITY = `<svg class="ga-city" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true"><path opacity=".45" d="M0 120V70h46V44h52v40h34V20h58v64h40V52h62v28h38V10h54v62h44V38h60v44h36V26h48v50h28v44z"/><path d="M0 120V92h70V64h48v34h62V74h44v28h66V56h50v42h58V80h52v20h54V62h46v32h50v26z"/></svg>`;
const gameCoin = (g) => `<img src="${asset(g.type === 'catch' && g.drop ? g.drop : `art/coin.${DATA.artType || 'png'}`)}" alt="" draggable="false">`;
const gameTower = (g) => { const f = blockOf(g), v = (c) => inkOf(c, (k) => `var(--${k})`), b = (x, y, i, cls = '') => `<g class="${cls}" transform="translate(${x} ${y})"><g>${f(132, 41, i).filter(([d]) => d).map(([d, c]) => `<path d="${d}" fill="${v(c)}"/>`).join('')}</g></g>`; return `<svg viewBox="0 0 250 200" aria-hidden="true" overflow="visible">${b(59, 158, 0)}${b(66, 116, 1)}${b(54, 74, 2)}${b(82, 14, 3, 'ga-top')}</svg>`; };
const GAME_ART = {
  fly: (g) => `<span class="ga-hero">${playerIcon(g)}</span>${gameCoin(g).repeat(3)}`,
  catch: (g) => `<span class="ga-hero">${kindOf(g).icon(g)}</span>${gameCoin(g).repeat(3)}`,
  tower: (g) => gameTower(g),
};
const gameArt = (g) => (g.cover ? pic({ image: g.cover }) : `<span class="dk-ga ga-${g.type || 'fly'} c-${g.color}" aria-hidden="true"${g.sky ? ` style="--c:${g.sky}"` : ''}><i class="ga-moon"></i>${CITY}<span class="ga-o">${GAME_ART[g.type || 'fly'](g)}</span></span>`);
const gameCard = (g, i) => `<button type="button" class="dk-game" data-act="go:/game/${g.id}" style="--i:${i}">${gameArt(g)}<span class="dk-game-b"><b>${g.title}</b><small>${bestOf(g) ? `رکورد تو: ${fa(bestOf(g))} امتیاز` : g.desc}</small><span class="go">بازی کن</span></span></button>`;

// بنر بزرگ. art لایه‌ی تصویره و go دکمه‌ها؛ برای مأموریت و جایزه یکیه
const dkHero = ({ tone, cls = '', style = '', art, chip = '', top = '', title, desc = '', go }) => `<section class="dk-hero ${tone} ${cls}" style="--i:0;${style}">${art}${chip}<div class="dk-hero-b">${top}<h2>${title}</h2>${desc ? `<p>${desc}</p>` : ''}<div class="dk-hero-g">${go}</div></div></section>`;

// مأموریت‌ها: تب‌ها، بنر، ردیف کارت‌ها و مینی‌گیم‌ها
let questBy = 'all';
const WIDE = {
  home: () => {
    if (cur && ['prizes', 'history'].includes(cur.name)) questBy = 'all';
    const s = Store.s, quests = questsNow(), open = quests.filter((q) => Store.isOpen(q)), rest = quests.filter((q) => !Store.isOpen(q) && !s.done[q.id]), hero = open.find((q) => q.type === 'video') || open[0], list = [...open, ...rest].filter((q) => q !== hero);
    const going = list.filter((q) => partOf(q) > 0), fresh = list.filter((q) => !partOf(q)), rows = [['مأموریت‌ها', 'new', fresh], ['در حال انجام', 'busy', going]].filter(([, , xs]) => xs.length);
    const top = () => (!quests.length ? emptyBox('quests', !DATA.games?.length) : hero
      ? dkHero({ tone: `c-${hero.color}`, art: `${beam('wide')}<span class="dk-hero-a art-${hero.art}">${sticker(hero.art)}</span>`, chip: `<span class="chip">${timeLeft(hero.until)}</span>`, top: payLine(hero), title: hero.title, desc: hero.desc, go: btn((hero.type === 'video' ? icon('play', 20) : '') + questGo(hero)[0], questGo(hero)[1], 'cream') + btn('جزئیات', `go:/q/${hero.id}`, 'ghost') })
      : dkHero({ tone: 'c-main', art: `${beam('wide')}<span class="dk-hero-a art-coin">${sticker(DATA.art.win)}</span>`, title: 'همه رو انجام دادی!', desc: 'مأموریت تازه که بیاد، همین‌جا می‌بینیش.', go: mainRaffle() ? btn('دیدن قرعه‌کشی‌ها', 'tab:/prizes', 'cream') : '' }));
    const body = {
      all: () => `${top()}${quests.length && mainRaffle() ? `<button type="button" class="strip" data-act="tab:/prizes" style="--i:1">${img(DATA.art.strip)}<b>توکن جمع کن و بلیت بخر</b>${icon('left', 20)}</button>` : ''}${rows.map(([t, id, xs]) => dkSec(id, t, xs.map((q, i) => questCard(q, i + 1)))).join('')}
        ${DATA.games?.length ? `<section class="dk-sec"><h2 class="h2">مینی‌گیم‌ها</h2><div class="dk-grid dk-games">${DATA.games.map((g, i) => gameCard(g, i + 4)).join('')}</div></section>` : ''}`,
      busy: () => { const xs = [...open, ...rest].filter((q) => partOf(q) > 0); return xs.length ? dkGrid(xs.map(questCard)) : `<section class="few-b" data-empty="busy"><p>${FILTERS.busy.none}</p>${btn('دیدن همه‌ی مأموریت‌ها', 'tab:/', 'text')}</section>`; },
      done: () => { const xs = doneQuests(); return xs.length ? dkGrid(xs.map(questCard)) : emptyBox('done'); },
    };
    return {
      tab: 'home', title: 'مأموریت‌ها', html: dkPage({ tab: 'home', title: 'مأموریت‌ها', attr: 'data-by', xs: [['all', 'همه'], ['busy', 'در حال انجام'], ['done', 'انجام‌شده‌ها']], at: questBy, body: body[questBy]() }),
      mount(root) {
        const tabs = $('.dk-tabs', root), panel = $('.seg-panel', root), ids = Object.keys(body);
        const pick = (k) => { if (k === questBy || !body[k]) return; const dir = Math.sign(ids.indexOf(k) - ids.indexOf(questBy)); questBy = k; buzz(8); $$('[data-by]', tabs).forEach((b) => b.setAttribute('aria-selected', b.dataset.by === k)); panel.innerHTML = body[k](); rowArrows(root); root.scrollTop = 0; move(panel, [{ transform: `translateX(${dir * -28}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 }); };
        tabs.onclick = (e) => pick(e.target.closest('[data-by]')?.dataset.by);
        tabs.onkeydown = (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key], k = d && ids[ids.indexOf(questBy) + d]; if (k) { pick(k); $(`[data-by=${k}]`, tabs).focus(); } };
        this.act.tab = (p) => { if (p === '/' && questBy !== 'all') pick('all'); else ACTS.tab(p); };
      },
      act: {},
    };
  },
};

// ---------- پنجره‌ی اجرای مأموریت ----------
// هیچ‌چیزی تمام‌صفحه نمی‌شه: جایزه‌ها، ویدیو، سؤال‌ها، نظرسنجی و جایزه همه توی یه پنجره‌ی ثابت پشت سر هم میان و صفحه‌ی زیرش تیره می‌مونه.
// بالا صحنه‌ست (ویدیو یا سؤال)، پایین نواری که همیشه هست: حلقه‌ی پیشرفت، اسم و جایزه، و دکمه. دکمه‌ی جایزه تا آخر کار قفله
const inWindow = (s) => wide() && (!!s.full || ['live', 'raffle', 'item', 'board'].includes(s.name));
// صفحه‌ی زیر پنجره: نزدیک‌ترین صفحه‌ی معمولی‌ای که ازش اومده؛ اگه نبود، همونی که الان روی صفحه‌ست. بخش جوایز فقط وقتیه که با لینک مستقیم اومده باشه
function baseOf(path) {
  for (let i = idx - 1; i >= 0; i--) { const s = match(stack[i]); if (s && !s.pop && !inWindow(s)) return stack[i]; }
  const now = cur?.bare ? base?.path : cur?.path; if (now) return now;
  return /^\/item/.test(path) ? shopPath() : /^\/(live|raffle|ticket|won)/.test(path) ? '/prizes' : '/';
}
const outTo = (to) => back(cur.bare && base ? base.path : to); // بستن پنجره برمی‌گرده به صفحه‌ی زیرش؛ روی گوشی به خود مأموریت
function leaveWindow(a, b, stay) {
  a.inert = true; a.classList.add('leaving'); a.style.zIndex = stay ? 6 : 8; const end = () => a.remove();
  const o = move(a, stay ? [{ opacity: 1 }, { opacity: 1 }] : [{ transform: 'none', opacity: 1 }, { transform: 'scale(.95)', opacity: 0 }], { duration: stay ? 240 : 200, easing: 'ease-in', fill: 'forwards' }); if (o) o.finished.catch(() => {}).then(end); else end(); setTimeout(end, 700);
  if (stay) { b.style.zIndex = 7; move(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 240 }); }
}
const runX = `<div class="top">${round('x', 'بستن', 'back:/', 'dark')}</div>`;
const lockBtn = `<button type="button" class="btn soft dk-lock" disabled>${icon('lock', 19)}گرفتن جایزه</button>`;
const runBox = (q, { p, cls, stage, foot, x = runX }) => `<div class="dk-run ${cls}"><div class="dk-stage">${stage}${x}</div><footer class="dk-rf">${ring(p, p === 1 ? icon('check', 26, 3) : tokenIcon(30), true)}<span class="dk-rt"><b>${q.title}</b>${payLine(q)}</span>${foot}</footer></div>`;
// حلقه‌ی پایین پنجره. بدون p خودش از روی سؤال‌های جواب‌داده حساب می‌کنه. روی گوشی حلقه‌ای نیست و کاری نمی‌کنه
function runAt(root, p) {
  const c = $('.dk-rf .at', root); if (!c) return;
  if (p == null) { const video = $('.dk-run', root).classList.contains('has-video'), xs = $$('.segs i', root).slice(video ? 1 : 0), k = xs.filter((x) => x.classList.contains('full')).length / (xs.length || 1); p = video ? VIDEO + (1 - VIDEO) * k : k; }
  c.setAttribute('stroke-dasharray', `${Math.round(p * 100)} 100`);
}
const clock = (t) => { const n = Math.max(0, Math.floor(t)); return `<span dir="ltr">${faText(Math.floor(n / 60))}:${faText(String(n % 60).padStart(2, '0'))}</span>`; };
Object.assign(WIDE, {
  // جلو زدن نداره، ولی هر جا ببندیش دفعه‌ی بعد از همون‌جا ادامه می‌ده
  play: (id) => {
    const q = quest(id); if (q?.type !== 'video') return null; const done = Store.s.done[id], key = (k, i, l) => `<button type="button" data-k="${k}" aria-label="${l}">${i}</button>`;
    return {
      title: 'پخش ' + q.title, full: true,
      html: runBox(q, { cls: 'is-video', p: done ? 1 : partOf(q), foot: done ? btn('بستن', 'shutRun', 'soft') : lockBtn,
        stage: `<canvas class="dk-amb" width="32" height="20" aria-hidden="true" style="background-image:url(${asset(q.video.poster)})"></canvas><video playsinline preload="auto" poster="${asset(q.video.poster)}" src="${asset(q.video.src)}"></video><button type="button" class="hit" aria-label="توقف یا پخش"><span class="bigplay" hidden>${icon('play', 40)}</span><span class="spin" hidden></span></button>
          <div class="dk-ctl"><div class="dk-line"><i></i></div><div class="dk-keys">${key('play', icon('pause', 26), 'توقف')}${key('rew', `${icon('again', 26)}<small>${fa(10)}</small>`, '۱۰ ثانیه عقب')}${key('mute', '', 'صدا')}<span class="dk-time" role="timer"></span><i class="grow"></i>${key('full', icon('full', 24), 'تمام‌صفحه')}</div></div>` }),
      act: { shutRun: () => outTo('/') },
      mount(root) {
        const box = $('.dk-run', root), v = $('video', root), amb = $('.dk-amb', root), g = amb.getContext('2d'), big = $('.bigplay', root), spin = $('.spin', root), line = $('.dk-line i', root), time = $('.dk-time', root), K = Object.fromEntries($$('[data-k]', root).map((b) => [b.dataset.k, b]));
        let max = 0, raf, k = 0, idle, off = false, saved = 0;
        const play = () => v.play().catch(() => { if (!off) { big.hidden = false; wake(); } });
        const wake = () => { box.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => { if (!v.paused) box.classList.add('idle'); }, 2200); };
        const mute = () => { v.muted = Store.s.muted; K.mute.innerHTML = icon(v.muted ? 'mute' : 'sound', 26); K.mute.setAttribute('aria-label', v.muted ? 'وصل کردن صدا' : 'قطع صدا'); };
        const toggle = () => { if (v.paused) play(); else v.pause(); wake(); };
        const hold = (t) => { if (done) return; Store.s.seen = { ...Store.s.seen, [id]: t }; Store.save(); saved = t; };
        const tick = () => {
          const d = v.duration || q.video.seconds; if (!v.seeking) max = Math.max(max, v.currentTime);
          line.style.transform = `scaleX(${Math.min(1, v.currentTime / d)})`; const t = `${clock(v.currentTime)}<i>/</i>${clock(d)}`; if (time.innerHTML !== t && time.dataset.t !== t) { time.innerHTML = t; time.dataset.t = t; }
          if (!done) runAt(root, VIDEO * Math.min(1, max / d));
          if (k++ % 5 === 0 && v.readyState > 1) g.drawImage(v, 0, 0, 32, 20); // رنگ‌های خود ویدیو، محو، دو طرفش
          if (max - saved > 2) hold(max);
          raf = requestAnimationFrame(tick);
        };
        v.addEventListener('loadedmetadata', () => { const t = done ? 0 : Store.s.seen?.[id] || 0; if (t > 1 && t < v.duration - 1) { max = saved = t; v.currentTime = t; } }, { once: true });
        v.addEventListener('seeking', () => { if (!done && v.currentTime > max + 0.6) v.currentTime = max; });
        v.addEventListener('play', () => { big.hidden = true; K.play.innerHTML = icon('pause', 26); K.play.setAttribute('aria-label', 'توقف'); wake(); }); v.addEventListener('pause', () => { if (!v.ended && !off) { big.hidden = false; box.classList.remove('idle'); } K.play.innerHTML = icon('play', 26); K.play.setAttribute('aria-label', 'پخش'); });
        v.addEventListener('waiting', () => { spin.hidden = false; }); v.addEventListener('playing', () => { spin.hidden = true; });
        v.addEventListener('ended', () => { if (done) { outTo('/'); return; } max = 0; hold(0); justSeen = id; emit('watched', { quest: id }); go(`/q/${id}/quiz`, { replace: true }); });
        v.addEventListener('error', () => { if (off) return; spin.hidden = true; sheet(`<h2 class="h1">ویدیو باز نشد</h2><p>اینترنتت رو چک کن و دوباره بزن.</p><button type="button" class="btn primary" data-sheet="again">${icon('again', 20)}دوباره</button>`, { label: 'خطای پخش', x: false, onAct: () => { closeSheet(); v.load(); play(); } }); });
        $('.hit', root).onclick = K.play.onclick = toggle; K.rew.onclick = () => { v.currentTime = Math.max(0, v.currentTime - 10); wake(); };
        K.mute.onclick = () => { Store.s.muted = !Store.s.muted; Store.save(); mute(); wake(); };
        K.full.hidden = !document.fullscreenEnabled; K.full.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen().catch(() => {}); };
        for (const n of ['pointermove', 'pointerdown', 'keydown']) box.addEventListener(n, wake);
        const hide = () => { if (document.hidden) v.pause(); }; document.addEventListener('visibilitychange', hide);
        mute(); wake(); play(); tick();
        return () => { if (max > 1) hold(max); off = true; cancelAnimationFrame(raf); clearTimeout(idle); document.removeEventListener('visibilitychange', hide); v.pause(); };
      },
    };
  },
  quiz: (id) => { const s = Screens.quiz(id), q = quest(id); return s && { ...s, html: runBox(q, { cls: `is-qz ${q.type === 'video' ? 'has-video' : ''}`, p: q.type === 'video' ? VIDEO : 0, stage: '<div class="qz"><span class="bar-l"></span><div class="qz-body"></div></div><span class="segs" aria-hidden="true"></span>', foot: '<div class="foot"></div>' }) }; },
  survey: (id) => { const s = Screens.survey(id), q = quest(id); return s && { ...s, html: runBox(q, { cls: 'is-qz is-sv', p: partOf(q), x: `<div class="top"><button type="button" class="round dark" data-leave aria-label="بستن">${icon('x')}</button></div>`, stage: '<div class="qz"><span class="bar-l"></span><div class="qz-body"></div></div><span class="segs" aria-hidden="true"></span>', foot: '<div class="foot two"></div>' }) }; },
  // کار تموم شده و جایزه همون لحظه ثبت شده؛ قفل باز می‌شه و با زدن دکمه، جشنش میاد
  done: (id) => {
    const s = Store.s, q = quest(id), l = s.last; if (!q || l?.id !== id) return null;
    const next = questsNow().find((x) => x.id !== id && x.type !== 'invite' && Store.isOpen(x));
    return {
      title: 'آفرین', full: true,
      html: runBox(q, { cls: 'is-end', p: 1, foot: `<div class="foot two">${btn(icon('open', 19) + 'گرفتن جایزه', 'take')}</div>`,
        stage: `<div class="dk-end c-main">${beam()}<div class="coin3d">${img(DATA.art.win)}</div><h1 class="shout" role="status">${q.type === 'daily' ? 'هفت روز کامل شد!' : 'مأموریت تموم شد!'}</h1><p>جایزه‌ت آماده‌ست.</p></div>` }),
      act: {
        take: (_, b) => {
          b.disabled = true; const box = $('.dk-end', cur.el), h = $('.shout', box), p = $('p', box), foot = $('.foot', cur.el); buzz([20, 40, 20]); confetti({ n: q.type === 'daily' ? 180 : 120, y: 0.4 });
          h.textContent = 'آفرین!'; move(h, [{ transform: 'scale(.6)' }, { transform: 'none' }], { duration: 480, easing: SPRING });
          p.outerHTML = `<div class="got"><span>${tokenIcon(24)}<span dir="ltr">+<b data-t>۰</b></span> توکن</span>${shopOn() ? `<span>${gemIcon(24)}<span dir="ltr">+<b data-g>۰</b></span> جم</span>` : ''}</div>`;
          countUp($('[data-t]', box), 0, l.tokens); countUp($('[data-g]', box), 0, l.gems);
          const pay = $('.dk-rt .dk-pay', cur.el); if (pay) { pay.className = 'dk-now'; pay.innerHTML = `الان <span data-n>${fa(l.from)}</span> توکن داری`; setTimeout(() => countUp($('[data-n]', pay), l.from, s.tokens, 700), calm.matches ? 0 : 700); }
          foot.innerHTML = btn('بستن', 'shutRun', 'soft') + (next ? btn('مأموریت بعدی', `next:/q/${next.id}`) : ''); $('.btn:last-child', foot).focus({ preventScroll: true });
        },
        shutRun: () => outTo('/'),
      },
    };
  },
});

// بنر جایزه‌ها: عکس سمت چپ، نرم توی رنگ خودش می‌ره؛ نوشته و دکمه سمت راست
function prizeHero(x, i, tone) {
  const gem = !!shopItem(x.id), live = !gem && isLive(x), miss = gem ? x.price - Store.s.gems : 0, to = gem ? `go:/item/${x.id}` : `go:/raffle/${x.id}`, img0 = (live ? x.liveImage : x.banner) || x.wide || x.image;
  const price = live ? liveTag : `<span class="dk-pay"><span>${gem ? gemIcon(20) : tokenIcon(20)}${fa(x.price)} ${gem ? 'جم' : 'توکن'}</span>${!gem && peopleOf(x) ? `<span>${icon('users', 18)}${fa(peopleOf(x))} نفر<span class="sr"> شرکت کردن</span></span>` : ''}</span>`;
  return dkHero({ tone, cls: 'dk-prize', style: `--shade:${x.shade || 'var(--c)'}`, art: `<span class="dk-hero-p">${pic({ ...x, image: img0 })}</span>`, chip: gem ? '' : haveTag(x), top: price, title: x.title, desc: x.desc || '', go: btn(live ? 'تماشا کن' : gem ? (miss > 0 ? 'دیدن جایزه' : 'خرید') : 'خرید بلیت', to, 'cream') + (gem || live ? '' : timer(x)) });
}
const dkSlides = (xs) => (xs.length < 2 ? xs.map((x) => prizeHero(x, 0, 'c-main')).join('') : `<div class="dk-slides">${slider(xs, prizeHero)}<button type="button" class="dk-prev" data-act="slide:-1" aria-label="بنر قبلی">${icon('right', 20, 2.4)}</button><button type="button" class="dk-next" data-act="slide:1" aria-label="بنر بعدی">${icon('left', 20, 2.4)}</button></div>`);
const slide = (d, b) => {
  const w = $('.bans', b.parentElement), n = w.children.length, step = w.children[0].offsetWidth + 12;
  w.to = ((w.to ?? Math.round(Math.abs(w.scrollLeft) / step)) + +d + n) % n; clearTimeout(w.wait); w.wait = setTimeout(() => { delete w.to; }, 800); // فلش رو تندتند بزنه، از بنری که داره میاد می‌شمره
  w.scrollTo({ left: -w.to * step, behavior: calm.matches ? 'auto' : 'smooth' });
};
