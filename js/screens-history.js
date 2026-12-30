// تاریخچه: اول جوایز من، بعد مأموریت‌های انجام‌شده
const expired = (o) => !o.active && !deliveryOf(o).auto && deliveryOf(o) !== DELIVERY.contact && Date.now() > o.at + DATA.codeDays * DAY; // مهلت کدش گذشته
const toUse = (o) => !o.active && !expired(o) && !!deliveryOf(o).action; // جایزه‌ای که هنوز باید فعالش کنه
const unusedPrize = () => ownedNow().some(toUse) || myRaffles().some(freshWin);
const HISTORY = {
  mine: { path: '/history', label: 'جوایز من', icon: (n) => icon('gift', n), dot: unusedPrize, body: mineList },
  quests: { path: '/history/quests', label: 'مأموریت‌های انجام‌شده', icon: (n) => icon('check', n, 2.6), body: doneList },
};

function doneList() {
  const xs = doneQuests();
  if (!xs.length) return emptyBox('done');
  if (wide()) return dkGrid(xs.map(questCard));
  return `<p class="seg-d">روی هر مأموریت بزنی، جزئیاتش باز می‌شه.</p><div class="rows">${xs.map((q, i) => questRow(q, i + 1)).join('')}</div>`;
}
// هر دو لیست با همون ردیف مأموریت‌ها؛ کد هر جایزه با زدن روش باز می‌شه
const countH2 = (t, n) => `<h2 class="h2">${t}<span class="cnt">${fa(n)}</span></h2>`;
// فیلترهای «جوایز من». «همه» بخش‌هایی که چیزی دارن رو با تیترشون نشون می‌ده؛ بقیه فقط لیست خودشون رو، یا حالت خالیش (none، از js/empty.js)
const MINE = {
  all: { label: 'همه' },
  raffles: { label: 'بلیت‌های من', none: 'tickets' },
  gem: { label: 'جوایز جم', none: 'gem' },
  results: { label: 'نتایج قرعه‌کشی‌های من', none: 'results' },
};
let mineBy = 'all';
const mineBar = () => `<div class="fls fls-row" role="group" aria-label="فیلتر جوایز من">${Object.entries(MINE).filter(([k]) => k !== 'gem' || shopOn()).map(([k, f]) => `<button type="button" class="fl" data-act="mine:${k}" aria-pressed="${mineBy === k}"><span>${f.label}</span></button>`).join('')}</div>`;
function mineList() { return ownedNow().length + pastNow().length + myRaffles().length ? `${mineBar()}<div class="mine">${mineRows()}</div>` : emptyBox('mine'); }
function mineRows(by = mineBy) {
  const head = (t, n) => (by === 'all' ? countH2(t, n) : ''), ends = (r) => +new Date(r.drawAt), all = myRaffles(), wins = all.filter((r) => !isPast(r)).sort((a, b) => isLive(b) - isLive(a) || ends(a) - ends(b)), ended = all.filter(isPast).sort((a, b) => ends(b) - ends(a));
  const raffles = wins.length ? `${head('بلیت‌های من', wins.reduce((n, r) => n + Store.chancesOf(r).length, 0))}<div class="rows">${wins.map((r, i) => `<button type="button" class="row" data-act="raffle:${r.id}" style="--i:${i + 1}">${pic(r)}<span class="row-t"><b>${r.title}</b>${isLive(r) ? liveTag : dateTag(r)}</span><span class="row-n">${icon('ticket', 16)}${fa(Store.chancesOf(r).length)} بلیت</span></button>`).join('')}</div>` : '';
  const own = ownedNow().filter((o) => by !== 'gem' || shopItem(o.id)), mine = own.filter((o) => !expired(o)), gone = [...own.filter(expired).map((o) => ({ ...prizeOf(o.id), note: `${codeUntil(o)} منقضی شد` })), ...pastNow()];
  // جایزه‌هایی که کدشون منقضی شده ته همین لیست می‌مونن
  const prizes = mine.length + gone.length ? `${head('جوایز من', mine.length + gone.length)}<div class="rows">${mine.map((o, i) => { const x = prizeOf(o.id); return `<button type="button" class="row" data-act="prize:${o.code}" style="--i:${wins.length + i + 1}">${pic(x)}<span class="row-t"><b>${x.title}</b><small>${prizeNote(o)}</small></span>${toUse(o) ? '<span class="dot"></span>' : ''}${icon('left', 20)}</button>`; }).join('')}${gone.map((x) => `<div class="old">${pic(x)}<span><b>${x.title}</b><small>${x.note}</small></span></div>`).join('')}</div>` : '';
  const results = ended.length ? `${head('نتایج قرعه‌کشی‌های من', ended.length)}<div class="rows">${ended.map((r, i) => `<button type="button" class="row ${resultOf(r) === 'won' ? '' : 'is-done'}" data-act="go:/raffle/${r.id}" style="--i:${wins.length + mine.length + i + 1}">${pic(r)}<span class="row-t"><b>${r.title}</b><small>قرعه‌کشی ${drawDay(r)}</small></span><span class="row-n">${resultTag(r)}</span>${freshWin(r) ? '<span class="dot"></span>' : ''}${icon('left', 20)}</button>`).join('')}</div>` : '';
  if (by !== 'all') return { raffles, gem: prizes, results }[by] || emptyBox(MINE[by].none);
  return raffles + prizes + results;
}
const prizeNote = (o) => (o.active && !deliveryOf(o).auto ? 'فعال شده' : deliveryOf(o).note(o));
function prizeSheet(code) {
  const o = Store.s.owned.find((x) => x.code === code); if (!o) return;
  const x = prizeOf(o.id);
  sheet(`<div class="own">${pic(x)}<h2 class="h1">${x.title}</h2><p class="desc" ${x.desc ? '' : 'data-until'}>${x.desc || prizeNote(o)}</p></div>${codeOf(o)}${x.desc ? `<p class="note" data-until>${prizeNote(o)}</p>` : ''}${ownedFoot(o) || btn('باشه', 'shut', 'soft')}`, { label: x.title });
}
// کدهای کاربر توی یه قرعه‌کشی؛ هم از تاریخچه باز می‌شه، هم از «بلیت‌های من» توی منوی کناری. از همین‌جا می‌ره برای خرید بلیت بیشتر، یا اگه در حال برگزاریه برای تماشا
function raffleSheet(id, act = 'more') {
  const r = raffle(id); if (!r || !Store.chancesOf(r).length) return; if (isPast(r)) { go('/raffle/' + id); return; }
  sheet(`<div class="own">${pic(r)}<h2 class="h1">${r.title}</h2><p class="desc">${isLive(r) ? liveTag : `زمان قرعه‌کشی: ${drawWeek(r)} ${drawDay(r)}، ${drawTime(r)}`}</p></div>${myTickets(r)}${btn(isLive(r) ? 'تماشای قرعه‌کشی' : 'خرید بلیت قرعه‌کشی', `${act}:${r.id}`)}`, { label: r.title });
}

// فیلتر تا وقتی توی همین بخش و صفحه‌ی قرعه‌کشی‌هاشه می‌مونه؛ از جای دیگه که بیای، اول «همه» رو می‌بینی
Screens.history = (sub) => (cur && ['history', 'raffle', 'live'].includes(cur.name) || (mineBy = 'all')) && segPage({
  tab: 'history', title: 'تاریخچه', kinds: HISTORY, start: sub === 'quests' ? 'quests' : 'mine',
  act: (root) => ({
    mine: (k) => {
      const b = $(`.fl[data-act="mine:${k}"]`, root); if (k === mineBy) return; mineBy = k; buzz(8); $$('.fl', root).forEach((x) => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
      const box = $('.mine', root); box.innerHTML = mineRows(); $$('.row', box).forEach((r) => { r.style.animation = 'none'; }); move(box, [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 });
    },
    prize: prizeSheet,
    activate: async (code) => { await activate(code); $('.sheet [data-until]')?.remove(); const row = $(`[data-act="prize:${code}"]`, root); if (row) { $('small', row).textContent = 'فعال شده'; $('.dot', row)?.classList.add('off'); } newDot(); },
  }),
});

// موجودی بالای صفحه رو که بزنی: هر کدوم به چه دردی می‌خوره
function purse() {
  const s = Store.s, card = (cls, ic, n, unit, text, link, to) => `<button type="button" class="w-card ${cls}" data-sheet="${to}"><span class="w-n">${ic}<b>${fa(n)}</b>${unit}</span><span class="w-t">${text}</span><span class="w-l">${link}${icon('left', 16, 2.4)}</span></button>`;
  sheet(`<h2 class="h1">موجودی تو</h2><div class="w-two">${DATA.raffles.length ? card('w-tok', tokenIcon(28), s.tokens, 'توکن', 'باهاش بلیت قرعه‌کشی می‌گیری.', 'قرعه‌کشی', '/prizes') : ''}${shopOn() ? card('w-gem', gemIcon(28), s.gems, 'جم', 'باهاش از فروشگاه جم جایزه می‌خری.', 'فروشگاه جم', '/prizes/gem') : ''}</div>`, { label: 'موجودی تو', onAct: (to) => { closeSheet(); ACTS.tab(to); } });
}
