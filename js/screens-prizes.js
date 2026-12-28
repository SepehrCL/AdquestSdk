// جوایز (قرعه‌کشی با توکن، خرید با جم)، جوایز من و کیف
const drawDay = (r) => faDate(r.drawAt), drawWeek = (r) => faDate(r.drawAt, { weekday: 'long' });
const drawTime = (r) => new Date(r.drawAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Tehran' });
const facts = (xs) => `<dl class="facts">${xs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const codeUntil = (o) => faDate(o.at + DATA.codeDays * DAY);
const meter = (p) => `<span class="gm" aria-hidden="true"><i style="--p:${Math.min(1, p)}"></i></span>`;

// هر جایزه بعد از گرفتن چی نشون بده
const DELIVERY = {
  code: { label: 'کد فعال‌سازی', note: (o) => `تا ${codeUntil(o)} فعالش کن`, action: 'همین الان فعالش کن' },
  show: { label: 'کد استفاده', note: (o) => `تا ${codeUntil(o)} موقع خرید نشونش بده` },
  contact: { label: 'کد پیگیری', note: () => 'برای تحویل، باهات تماس می‌گیریم' },
};
const deliveryOf = (o) => DELIVERY[prizeOf(o.id).delivery] || DELIVERY.code;

const KINDS = {
  token: { path: '/prizes', label: 'قرعه‌کشی', icon: tokenIcon, text: 'با توکن شانس بگیر. شانس بیشتر، احتمال برد بیشتر.' },
  gem: { path: '/prizes/gem', label: 'خرید با جم', icon: gemIcon, text: 'قرعه‌کشی نداره؛ جمت برسه، همون لحظه مال توئه.' },
  mine: { path: '/mine', label: 'جوایز من', icon: (n) => icon('gift', n) },
};

function raffleCard(r, i, big) {
  const have = Store.chancesOf(r).length, past = isPast(r);
  if (big) {
    return `<button type="button" class="rf rf-big" data-act="go:/raffle/${r.id}" style="--i:${i}"><span class="rf-pic">${pic(r)}<span class="chip solid">${icon('clock', 16)}${raffleLeft(r)}</span></span>
      <span class="rf-b"><b>${r.title}</b><small>${have ? `${fa(have)} شانس داری` : 'هنوز شانسی نداری'}</small></span><span class="rf-f"><span class="price">${tokenIcon(20)}<b>${fa(r.price)}</b> هر شانس</span><span class="go">شانس بگیر</span></span></button>`;
  }
  return `<button type="button" class="rf" data-act="go:/raffle/${r.id}" style="--i:${i}" ${past ? 'disabled' : ''}>${pic(r)}<span class="rf-b"><b>${r.title}</b><small>${past ? (have ? 'منتظر نتیجه' : 'قرعه‌کشی انجام شد') : raffleLeft(r)}</small><span class="price">${tokenIcon(18)}<b>${fa(r.price)}</b> هر شانس</span></span>${have ? `<span class="have">${icon('ticket', 18)}${fa(have)}<span class="sr"> شانس داری</span></span>` : ''}${icon('left', 20)}</button>`;
}
function gemCard(x, i) {
  const miss = x.price - Store.s.gems;
  return `<button type="button" class="gx" data-act="go:/item/${x.id}" style="--i:${i}">${pic(x)}<span class="gx-b"><b>${x.title}</b><span class="price">${gemIcon(18)}<b>${fa(x.price)}</b></span>${miss > 0 ? `${meter(Store.s.gems / x.price)}<small>${fa(miss)} جم مونده</small>` : '<span class="go">بگیرش</span>'}</span></button>`;
}
function mineList() {
  const s = Store.s, wins = DATA.raffles.filter((r) => Store.chancesOf(r).length);
  const waiting = wins.length ? `<h2 class="h2">منتظر قرعه‌کشی</h2>${wins.map((r, i) => { const c = Store.chancesOf(r); return `<button type="button" class="rf" data-act="go:/raffle/${r.id}" style="--i:${i + 1}" ${isPast(r) ? 'disabled' : ''}>${pic(r)}<span class="rf-b"><b>${r.title}</b><small>${fa(c.length)} شانس داری، ${isPast(r) ? 'منتظر نتیجه' : raffleLeft(r)}</small><small>شماره‌ی ${c.slice(-6).map(fa).join('، ')}${c.length > 6 ? ` و ${fa(c.length - 6)} تای دیگه` : ''}</small></span>${icon('left', 20)}</button>`; }).join('')}` : '';
  const own = s.owned.length ? `<h2 class="h2">مال توئه</h2>${s.owned.map((o, i) => { const x = prizeOf(o.id), d = deliveryOf(o); return `<section class="own" style="--i:${i + 2}"><div class="own-h">${pic(x)}<div><b>${x.title}</b><small>${o.active ? 'فعال شده' : d.note(o)}</small></div></div>${codeBox(d.label, o.code)}${o.active || !d.action ? '' : btn('فعالش کن', 'activate:' + o.code)}</section>`; }).join('')}` : '';
  const old = s.past.length ? `<h2 class="h2">قبلی‌ها</h2>${s.past.map((x) => `<div class="old">${pic(x)}<span><b>${x.title}</b><small>${x.note}</small></span></div>`).join('')}` : '';
  const none = !wins.length && !s.owned.length ? `<section class="none">${icon('gift', 56, 1.5)}<b>هنوز جایزه‌ای نداری</b><p>با یه شانس قرعه‌کشی شروع کن.</p>${btn('برو سراغ جوایز', 'kind:' + kindsNow()[0])}</section>` : '';
  return none + waiting + own + old;
}
function prizeList(kind) {
  if (kind === 'gem') return `<div class="grid">${DATA.shop.map(gemCard).join('')}</div>`;
  const main = mainRaffle(), rest = DATA.raffles.filter((r) => r !== main).sort((a, b) => isPast(a) - isPast(b) || new Date(a.drawAt) - new Date(b.drawAt));
  return (main ? raffleCard(main, 1, true) : '') + rest.map((r, i) => raffleCard(r, i + 2)).join('');
}

const kindsNow = () => ['token', 'gem', 'mine'].filter((k) => (k === 'token' ? DATA.raffles.length : k === 'gem' ? DATA.shop.length : true));
Screens.prizes = (sub) => {
  const kinds = kindsNow(); let kind = kinds.includes(sub) ? sub : kinds[0];
  const body = () => (kind === 'mine' ? mineList() : `<p class="seg-d">${KINDS[kind].text}</p>${prizeList(kind)}`);
  const unused = () => Store.s.owned.some((o) => !o.active);
  return {
    tab: 'prizes', title: 'جوایز',
    html: `${header()}<main class="prizes"><h1 class="sr">جوایز</h1>
      <div class="seg" role="tablist" aria-label="بخش‌های جوایز" style="--n:${kinds.length};--at:${kinds.indexOf(kind)}">${kinds.map((k) => `<button type="button" role="tab" id="seg-${k}" aria-controls="seg-panel" aria-selected="${k === kind}" data-kind="${k}">${KINDS[k].icon(18)}${KINDS[k].label}${k === 'mine' && unused() ? '<span class="dot"></span>' : ''}</button>`).join('')}</div>
      <div class="seg-panel" id="seg-panel" role="tabpanel">${body()}</div></main>`,
    mount(root) {
      const seg = $('.seg', root), panel = $('.seg-panel', root);
      const pick = (k) => {
        if (!kinds.includes(k) || k === kind) return;
        const dir = Math.sign(kinds.indexOf(k) - kinds.indexOf(kind)); kind = k; setPath(KINDS[k].path); buzz(8);
        seg.style.setProperty('--at', kinds.indexOf(k)); $$('[data-kind]', seg).forEach((b) => b.setAttribute('aria-selected', b.dataset.kind === k));
        panel.innerHTML = body(); root.scrollTop = 0; move(panel, [{ transform: `translateX(${dir * -36}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340 });
      };
      seg.onclick = (e) => pick(e.target.closest('[data-kind]')?.dataset.kind);
      seg.onkeydown = (e) => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key], k = d && kinds[kinds.indexOf(kind) + d]; if (k) { pick(k); $(`[data-kind=${k}]`, seg).focus(); } };
      this.act = {
        kind: pick,
        activate: async (code) => { const card = $(`[data-act="copy:${code}"]`, root)?.closest('.own'); await activate(code); const sm = card && $('.own-h small', card); if (sm) sm.textContent = 'فعال شده'; if (!unused()) $('.dot', seg)?.classList.add('off'); },
      };
    },
  };
};
Screens.mine = () => Screens.prizes('mine');

// قالب صفحه‌ی هر جایزه؛ فقط عکس، متن و رنگش عوض می‌شه
const prizePage = ({ x, chip, body, foot, back: to }) => `<div class="pz"><div class="pz-pic">${pic(x)}</div><div class="top">${round('x', 'بستن', 'back:' + to, 'dark')}<span class="chip solid">${chip}</span></div>
  <main class="info pz-b"><h1 class="h1">${x.title}</h1><p class="desc">${x.desc || ''}</p>${body}</main><footer class="foot">${foot}</footer></div>`;

Screens.raffle = (id) => {
  const r = raffle(id); if (!r || isPast(r)) return null;
  const s = Store.s, have = Store.chancesOf(r).length, room = r.cap - have, P = r.price;
  return {
    title: r.title,
    html: prizePage({
      x: r, back: '/prizes', chip: icon('clock', 16) + raffleLeft(r),
      body: facts([['قرعه‌کشی', `${drawWeek(r)} ${drawDay(r)}، ${drawTime(r)}`], ['شانس‌های تو', `${fa(have)} از ${fa(r.cap)}`]])
        + `<div class="step"><div><b>چند تا شانس؟</b><small>هر کدوم <span>${tokenIcon(17)}${fa(P)} توکن</span></small></div><div class="step-c"><button type="button" data-up aria-label="یکی بیشتر">${icon('plus', 22, 2.5)}</button><output aria-live="polite"></output><button type="button" data-down aria-label="یکی کمتر">${icon('minus', 22, 2.5)}</button></div></div>`,
      foot: '',
    }),
    mount(root) {
      let n = Math.max(1, Math.min(2, Store.maxChances(r)));
      const out = $('output', root), up = $('[data-up]', root), down = $('[data-down]', root), foot = $('.foot', root);
      const paintFoot = (dir = 0) => {
        out.textContent = fa(n); if (dir) move(out, [{ transform: `translateY(${dir * 18}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220 });
        down.disabled = n <= 1; up.disabled = n >= room; const cost = n * P, miss = cost - s.tokens;
        foot.innerHTML = room < 1 ? '<p class="note">به سقف شانس این قرعه‌کشی رسیدی</p>' + btn('باشه', 'back:/prizes', 'soft')
          : miss > 0 ? `<p class="note warn">${fa(miss)} توکن کم داری</p>${btn('با مأموریت توکن جمع کن', 'home', 'amber')}`
            : `<p class="note">${fa(s.tokens)} توکن داری، ${fa(s.tokens - cost)} تا برات می‌مونه</p>${btn(`${fa(n)} شانس بگیر، ${fa(cost)} توکن`, 'buy')}`;
      };
      const hold = (b, d) => { // نگه داشتن دکمه، تندتر می‌شمره
        let t; const step = () => { const m = Math.max(1, Math.min(room, n + d)); if (m === n) return; n = m; paintFoot(d); };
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
    title: 'شانس ثبت شد', full: true,
    html: `<div class="tk">${beam()}<div class="top">${round('x', 'بستن', 'back:/prizes')}</div><h1 class="shout sm">شانست ثبت شد!</h1>
      <div class="printer"><i class="slot" aria-hidden="true"></i><div class="paper"><i class="under" aria-hidden="true"></i><section class="stub" aria-label="بلیت شانس"><div class="stub-a">${pic(r)}</div><div class="stub-t"><b>${r.title}</b><p>${drawDay(r)}، ساعت ${drawTime(r)}</p></div><div class="stub-n"><span>شماره‌ی<br>شانس‌هات</span><b>${t.n.slice(0, 2).map(fa).join('<br>')}</b></div>${t.n.length > 2 ? `<small class="stub-m">و ${fa(t.n.length - 2)} شماره‌ی دیگه</small>` : ''}<div class="bars" aria-hidden="true">${BARS}</div></section></div></div>
      <footer class="foot"><p class="say2"><b>حالا ${fa(Store.chancesOf(r).length)} شانس داری.</b> روز قرعه‌کشی، نتیجه رو همین‌جا می‌گیم.</p>${btn('یه مأموریت دیگه', 'home')}${btn('شانس‌های من', 'next:/mine', 'text')}</footer></div>`,
    async mount(root) {
      const p = $('.paper', root);
      p.onpointermove = (e) => { if (calm.matches) return; const b = p.getBoundingClientRect(); p.style.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 14}deg`); p.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 18}deg`); };
      p.onpointerleave = () => { p.style.setProperty('--rx', '0deg'); p.style.setProperty('--ry', '0deg'); };
      await wait(1500); if (root.isConnected) { confetti({ n: 60, y: 0.45, spread: 0.9 }); buzz([15, 30, 15]); }
    },
  };
};

const ownedFoot = (o) => { const d = deliveryOf(o); return !d.action ? '' : o.active ? `<p class="note ok">${icon('check', 18, 3)} فعال شد</p>` : btn(d.action, 'activate:' + o.code); };
const activate = async (code) => { if (!Store.activate(code)) return; const b = $(`[data-act="activate:${code}"]`); buzz(20); if (b) b.outerHTML = `<p class="note ok in">${icon('check', 18, 3)} فعال شد</p>`; toast('فعال شد، مبارکت باشه!'); };

Screens.item = (id) => {
  const x = shopItem(id); if (!x) return null;
  const s = Store.s, miss = x.price - s.gems;
  return {
    title: x.title,
    html: prizePage({
      x: { ...x, desc: x.desc || 'با جم بگیرش، همون لحظه مال تو می‌شه.' }, back: '/prizes/gem', chip: gemIcon(17) + 'بدون قرعه‌کشی',
      body: facts([['قیمت', `${gemIcon()} ${fa(x.price)} جم`], ['الان داری', `${fa(s.gems)} جم`], miss > 0 ? ['کم داری', `${fa(miss)} جم`] : ['بعد از خرید', `${fa(-miss)} جم`]]) + (miss > 0 ? `<div class="pz-m">${meter(s.gems / x.price)}</div>` : ''),
      foot: miss > 0 ? `<p class="note warn">${fa(miss)} جم دیگه جمع کنی، مال توئه</p>${btn('با مأموریت جم جمع کن', 'home', 'amber')}` : btn(`با ${fa(x.price)} جم بگیرش`, 'get'),
    }),
    act: {
      activate,
      get: async () => {
        const b = $('.foot .btn'); if (b.disabled) return; b.disabled = true;
        const o = Store.buyItem(x); if (!o) { render(); return; } buzz(20);
        await fly(b, $('.pz-pic'), gemIcon(28), 9); const v = $('.pz'); if (!v) return;
        confetti({ n: 90, y: 0.3 }); pop($('.pz-pic .pic'));
        $('.info', v).innerHTML = `<div class="in"><h1 class="h1" tabindex="-1">مال تو شد!</h1><p class="desc">${x.title}. ${deliveryOf(o).note(o)}.</p>${codeBox(deliveryOf(o).label, o.code)}</div>`;
        $('.foot', v).innerHTML = ownedFoot(o) + btn('جوایز من', 'next:/mine', 'text'); $('.info .h1', v).focus({ preventScroll: true });
      },
    },
  };
};

const BRANDS = [null, { main: '#2456E6', deep: '#14236B', soft: '#A9C1FF' }, { main: '#0B8A5F', deep: '#0B3F32', soft: '#A5E3C8' }, { main: '#FFC21A', deep: '#6A4300', soft: '#FFE7A3' }];
Screens.wallet = () => {
  const s = Store.s;
  const card = (id, cls, ic, n, unit, text, link, to) => `<button type="button" class="w-card ${cls}" data-act="go:${to}" style="--i:${id}"><span class="w-n">${ic}<b>${fa(n)}</b>${unit}</span><span class="w-t">${text}</span><span class="w-l">${link}${icon('left', 16, 2.4)}</span></button>`;
  // نزدیک‌ترین چیزی که با جم می‌تونه بگیره
  const shop = [...DATA.shop].sort((a, b) => a.price - b.price), goal = shop.find((x) => x.price > s.gems) || shop[shop.length - 1], left = goal ? goal.price - s.gems : 0;
  const kindOf = (h) => (h.tokens < 0 ? 'ticket' : h.gems < 0 ? 'gift' : 'clap');
  const amount = (ic, n) => (n ? `<span>${ic}${plus(n)}</span>` : '');
  const days = []; for (const h of s.history.slice(0, 14)) { const d = faDay(h.at); if (days[days.length - 1]?.d !== d) days.push({ d, xs: [] }); days[days.length - 1].xs.push(h); }
  let i = 4;
  return {
    tab: 'wallet', title: 'کیف من',
    act: {
      demo: (a) => {
        if (a === 'day') { s.daily.last = ''; Store.save(); toast('فردا شد! روز تازه باز شد'); }
        if (a === 'rich') { s.tokens += 500; s.gems += 500; Store.log('هدیه‌ی نمایشی', 500, 500); Store.save(); render(); }
        if (a === 'win') { Store.demoWin(); go('/won'); }
        if (a === 'color') { const at = BRANDS.findIndex((b) => b?.main === s.theme?.main); s.theme = BRANDS[(at + 1) % BRANDS.length]; Store.save(); paint(s.theme || DATA.theme); toast(s.theme ? 'رنگ برند عوض شد' : 'برگشت به رنگ فیلم‌نت'); }
        if (a === 'reset') sheet('<h2 class="h1">از اول شروع کنیم؟</h2><p>توکن‌ها، جواب‌ها و جایزه‌های این مرورگر پاک می‌شن.</p><button type="button" class="btn primary" data-sheet="yes">از اول شروع کن</button><button type="button" class="btn text" data-sheet="no">نه، بمونه</button>', { label: 'شروع از اول', onAct: (x) => { closeSheet(); if (x === 'yes') { Store.reset(); shown = null; paint(DATA.theme); toast('همه‌چیز از اول شروع شد'); back('/'); } } });
      },
    },
    html: `${header(minePill())}<main class="wallet"><h1 class="h1">کیف من</h1>
      <div class="w-two">${DATA.raffles.length ? card(1, 'w-tok', tokenIcon(28), s.tokens, 'توکن', 'باهاش توی قرعه‌کشی‌ها شانس می‌گیری.', 'قرعه‌کشی‌ها', '/prizes') : ''}${DATA.shop.length ? card(2, 'w-gem', gemIcon(28), s.gems, 'جم', 'باهاش جایزه رو مستقیم می‌خری.', 'فروشگاه جم', '/prizes/gem') : ''}</div>
      ${goal ? `<button type="button" class="goal" data-act="go:/item/${goal.id}" style="--i:3">${pic(goal)}<span class="goal-b"><small>هدف بعدی</small><b>${goal.title}</b>${left > 0 ? `${meter(s.gems / goal.price)}<small>${fa(left)} جم دیگه مونده</small>` : '<small class="can">جمت می‌رسه، همین الان بگیرش</small>'}</span>${icon('left', 20)}</button>` : ''}
      <h2 class="h2">تاریخچه</h2>${days.map((g) => `<section class="day"><h3>${g.d}</h3><ul class="hist">${g.xs.map((h) => `<li style="--i:${i++}"><span class="hi">${icon(kindOf(h), 20)}</span><b>${esc(h.title)}</b><span class="amt">${amount(tokenIcon(17), h.tokens)}${amount(gemIcon(17), h.gems)}</span></li>`).join('')}</ul></section>`).join('')}
      ${DATA.demo ? `<details class="demo"><summary>ابزار نمایش</summary><p>فقط برای امتحان کردن. توی نسخه‌ی واقعی خاموشش کن.</p><div>${btn('رنگ یه برند دیگه', 'demo:color', 'soft')}${btn('۵۰۰ توکن و جم بده', 'demo:rich', 'soft')}${btn('صفحه‌ی برنده شدن', 'demo:win', 'soft')}${btn('برو به فردا', 'demo:day', 'soft')}${btn('از اول شروع کن', 'demo:reset', 'soft')}</div></details>` : ''}</main>`,
  };
};

Screens.won = () => {
  const o = Store.s.owned.find((x) => x.code === Store.s.won); if (!o) return null;
  const x = prizeOf(o.id), d = deliveryOf(o);
  return {
    title: 'برنده شدی', full: true, act: { activate, tell: async () => { const text = `توی قرعه‌کشی «${x.title}» بردم!`; if (navigator.share) { try { await navigator.share({ text }); } catch { /* بست */ } } else toast(await copyText(text) ? 'متنش کپی شد' : text); } },
    html: `<div class="win big-win c-main">${beam('wide')}${beam()}<div class="top">${round('x', 'بستن', 'back:/prizes', 'dark')}</div><div class="count" aria-hidden="true"><span class="disc"><i class="sweep"></i><b></b></span></div>
      <div class="after"><main><div class="won-pic">${pic(x)}</div><h1 class="shout xl">بردی!</h1><p class="lead">${x.title} مال توئه</p></main><section class="panel clear"><div class="code-w">${codeBox(d.label, o.code)}</div>${d.action ? (o.active ? ownedFoot(o) : btn(d.action, 'activate:' + o.code, 'dark')) : `<p class="won-n">${d.note(o)}</p>`}${btn(icon('share', 20) + 'به دوستات بگو', 'tell', 'text')}</section></div></div>`,
    async mount(root) {
      const w = $('.big-win', root), c = $('.count b', root);
      if (!calm.matches) { w.classList.add('counting'); for (const n of [3, 2, 1]) { c.textContent = fa(n); move(c, [{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260 }); buzz(12); await wait(760); if (!root.isConnected) return; } }
      w.classList.remove('counting'); w.classList.add('revealed'); buzz([40, 40, 80]); confetti({ n: 150, y: 0.35, spread: 1.3 }); await wait(700); if (root.isConnected) confetti({ n: 80, x: 0.2, y: 0.3 }); await wait(350); if (root.isConnected) confetti({ n: 80, x: 0.8, y: 0.3 });
    },
  };
};
