// تاریخچه: مأموریت‌های تموم‌شده و جوایز من
const expired = (o) => !o.active && deliveryOf(o) !== DELIVERY.contact && Date.now() > o.at + DATA.codeDays * DAY; // مهلت کدش گذشته
const toUse = (o) => !o.active && !expired(o) && !!deliveryOf(o).action; // جایزه‌ای که هنوز باید فعالش کنه
const unusedPrize = () => Store.s.owned.some(toUse) || DATA.raffles.some(freshWin);
const HISTORY = {
  quests: { path: '/history', label: 'انجام‌شده‌ها', icon: (n) => icon('check', n, 2.6), body: doneList },
  mine: { path: '/history/prizes', label: 'جوایز من', icon: (n) => icon('gift', n), dot: unusedPrize, body: mineList },
};

function doneList() {
  const xs = doneQuests();
  if (!xs.length) return `<section class="none">${icon('history', 56, 1.5)}<b>هنوز مأموریتی انجام ندادی</b><p>هر مأموریتی که انجام بدی، این‌جا می‌مونه.</p>${btn('برو سراغ مأموریت‌ها', 'tab:/')}</section>`;
  return `<p class="seg-d">روی هر مأموریت بزنی، جزئیاتش باز می‌شه.</p><div class="rows">${xs.map((q, i) => questRow(q, i + 1)).join('')}</div>`;
}
// هر دو لیست با همون ردیف مأموریت‌ها؛ کد هر جایزه با زدن روش باز می‌شه
const countH2 = (t, n) => `<h2 class="h2">${t}<span class="cnt">${fa(n)}</span></h2>`;
function mineList() {
  const s = Store.s, ends = (r) => +new Date(r.drawAt), all = DATA.raffles.filter((r) => Store.chancesOf(r).length), wins = all.filter((r) => !isPast(r)).sort((a, b) => isLive(b) - isLive(a) || ends(a) - ends(b)), ended = all.filter(isPast).sort((a, b) => ends(b) - ends(a));
  const raffles = wins.length ? `${countH2('قرعه‌کشی‌های در حال انجام', wins.length)}<div class="rows">${wins.map((r, i) => `<button type="button" class="row" data-act="raffle:${r.id}" style="--i:${i + 1}">${pic(r)}<span class="row-t"><b>${r.title}</b>${isLive(r) ? liveTag : timer(r)}</span><span class="row-n">${icon('ticket', 16)}${fa(Store.chancesOf(r).length)} بلیت</span></button>`).join('')}</div>` : '';
  const mine = s.owned.filter((o) => !expired(o)), gone = [...s.owned.filter(expired).map((o) => ({ ...prizeOf(o.id), note: `${codeUntil(o)} منقضی شد` })), ...s.past];
  const prizes = mine.length ? `${countH2('جوایز من', mine.length)}<div class="rows">${mine.map((o, i) => { const x = prizeOf(o.id); return `<button type="button" class="row" data-act="prize:${o.code}" style="--i:${wins.length + i + 1}">${pic(x)}<span class="row-t"><b>${x.title}</b><small>${prizeNote(o)}</small></span>${toUse(o) ? '<span class="dot"></span>' : ''}${icon('left', 20)}</button>`; }).join('')}</div>` : '';
  const old = ended.length + gone.length ? `${countH2('منقضی‌شده‌ها', ended.length + gone.length)}${ended.length ? `<div class="rows">${ended.map((r, i) => `<button type="button" class="row ${resultOf(r) === 'won' ? '' : 'is-done'}" data-act="go:/raffle/${r.id}" style="--i:${wins.length + mine.length + i + 1}">${pic(r)}<span class="row-t"><b>${r.title}</b><small>قرعه‌کشی ${drawDay(r)}</small></span><span class="row-n">${resultTag(r)}</span>${freshWin(r) ? '<span class="dot"></span>' : ''}${icon('left', 20)}</button>`).join('')}</div>` : ''}${gone.map((x) => `<div class="old">${pic(x)}<span><b>${x.title}</b><small>${x.note}</small></span></div>`).join('')}` : '';
  const none = !wins.length && !mine.length ? `<section class="none">${icon('gift', 56, 1.5)}<b>هنوز جایزه‌ای نداری</b><p>با توکن‌هات بلیت قرعه‌کشی بگیر.</p>${btn('برو سراغ جوایز', 'tab:/prizes')}</section>` : '';
  return none + raffles + prizes + old;
}
const prizeNote = (o) => (o.active ? 'فعال شده' : deliveryOf(o).note(o));
function prizeSheet(code) {
  const o = Store.s.owned.find((x) => x.code === code); if (!o) return;
  const x = prizeOf(o.id), d = deliveryOf(o);
  sheet(`<div class="own">${pic(x)}<h2 class="h1">${x.title}</h2><p class="desc" ${x.desc ? '' : 'data-until'}>${x.desc || prizeNote(o)}</p></div>${codeBox(d.label, o.code)}${x.desc ? `<p class="note" data-until>${prizeNote(o)}</p>` : ''}${ownedFoot(o) || btn('باشه', 'shut', 'soft')}`, { label: x.title });
}
// کدهای کاربر توی یه قرعه‌کشی؛ از همین‌جا می‌ره برای خرید بلیت بیشتر، یا اگه در حال برگزاریه برای تماشا
function raffleSheet(id) {
  const r = raffle(id); if (!r || !Store.chancesOf(r).length) return; if (isPast(r)) { go('/raffle/' + id); return; }
  sheet(`<div class="own">${pic(r)}<h2 class="h1">${r.title}</h2><p class="desc">${isLive(r) ? liveTag : `زمان قرعه‌کشی: ${drawWeek(r)} ${drawDay(r)}، ${drawTime(r)}`}</p></div>${facts(codesRow(r))}${btn(isLive(r) ? 'تماشای قرعه‌کشی' : 'خرید بلیت قرعه‌کشی', 'more:' + r.id)}`, { label: r.title });
}

const PAINTS = [null, { main: '#2456E6', deep: '#14236B', soft: '#A9C1FF' }, { main: '#0B8A5F', deep: '#0B3F32', soft: '#A5E3C8' }, { main: '#FFC21A', deep: '#6A4300', soft: '#FFE7A3' }];
const demoTools = () => (DATA.demo ? `<section class="admin" aria-labelledby="adm"><h2 class="h2" id="adm">پنل ادمین</h2><p>جزو برنامه نیست، فقط برای تسته.</p>${demoBar()}<details class="demo"><summary>ابزارهای بیشتر</summary><div>${btn('رنگ یه برند دیگه', 'demo:color', 'soft')}${btn('۵۰۰ توکن و جم بده', 'demo:rich', 'soft')}${btn('صفحه‌ی برنده شدن', 'demo:win', 'soft')}${btn('برو به فردا', 'demo:day', 'soft')}</div></details></section>` : '');

Screens.history = (sub) => segPage({
  tab: 'history', title: 'تاریخچه', kinds: HISTORY, start: sub === 'prizes' ? 'mine' : 'quests', after: demoTools(),
  act: (root) => ({
    prize: prizeSheet, raffle: raffleSheet, more: (id) => { closeSheet(); go('/raffle/' + id); }, shut: () => closeSheet(),
    activate: async (code) => { await activate(code); $('.sheet [data-until]')?.remove(); const row = $(`[data-act="prize:${code}"]`, root); if (row) { $('small', row).textContent = 'فعال شده'; $('.dot', row)?.classList.add('off'); } newDot(); },
    demo: (a) => {
      const s = Store.s;
      if (a === 'day') { const n = Store.streak(); s.daily.last = s.daily.last ? dayKey(1, `${s.daily.last}T12:00`) : dayKey(1); Store.save(); toast(Store.streak() < n ? 'فردا شد! یه روز جا افتاد و از روز اول شروع شد' : 'فردا شد! روز تازه باز شد'); }
      if (a === 'rich') { s.tokens += 500; s.gems += 500; Store.save(); render(); }
      if (a === 'win') { Store.demoWin(); go('/won'); }
      if (a === 'color') { const at = PAINTS.findIndex((b) => b?.main === s.theme?.main); s.theme = PAINTS[(at + 1) % PAINTS.length]; Store.save(); paint(s.theme || DATA.theme); toast(s.theme ? 'رنگ برند عوض شد' : `برگشت به رنگ ${DATA.name}`); }
    },
  }),
});

// موجودی بالای صفحه رو که بزنی: هر کدوم به چه دردی می‌خوره
function purse() {
  const s = Store.s, card = (cls, ic, n, unit, text, link, to) => `<button type="button" class="w-card ${cls}" data-sheet="${to}"><span class="w-n">${ic}<b>${fa(n)}</b>${unit}</span><span class="w-t">${text}</span><span class="w-l">${link}${icon('left', 16, 2.4)}</span></button>`;
  sheet(`<h2 class="h1">موجودی تو</h2><div class="w-two">${DATA.raffles.length ? card('w-tok', tokenIcon(28), s.tokens, 'توکن', 'باهاش بلیت قرعه‌کشی می‌گیری.', 'قرعه‌کشی', '/prizes') : ''}${DATA.shop.length ? card('w-gem', gemIcon(28), s.gems, 'جم', 'باهاش از فروشگاه جم جایزه می‌خری.', 'فروشگاه جم', '/prizes/gem') : ''}</div>`, { label: 'موجودی تو', onAct: (to) => { closeSheet(); ACTS.tab(to); } });
}
