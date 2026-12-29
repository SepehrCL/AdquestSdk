// مینی‌گیم‌ها: بخش خودشون توی صفحه‌ی مأموریت‌ها، صفحه‌ی بازی (تمام‌صفحه) و صفحه‌ی جدول امتیازها. خود بازی‌ها توی games.js هستن.
const gameOf = (id) => (DATA.games || []).find((g) => g.id === id);
const bestOf = (g) => Store.s.best?.[g.id] || 0;
const gamesList = (i) => ((DATA.games || []).length ? `<section class="games" style="--i:${i}"><h2 class="h2">مینی‌گیم‌ها</h2><div class="rows">${DATA.games.map((g, k) => `<button type="button" class="row" data-act="go:/game/${g.id}" style="--i:${i + k + 1}"><span class="tile c-${g.color}">${kindOf(g).icon(g)}</span><span class="row-t"><b>${g.title}</b><small>${bestOf(g) ? `رکورد تو: ${fa(bestOf(g))} امتیاز` : g.desc}</small></span>${icon('left', 20)}</button>`).join('')}</div></section>` : '');

// جدول امتیازها هر هفته، شنبه ساعت ۰۰:۰۰، از صفر شروع می‌شه؛ پس با بهترین امتیاز همین هفته‌ست، نه رکورد همیشگی.
// board بازیکن‌های نمونه‌ان. توی نسخه‌ی واقعی لیست، ریست و دادن جایزه‌ها کار سروره
const weekStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return d; };
const weekLeft = () => { const d = weekStart(); d.setDate(d.getDate() + 7); const n = Math.ceil((d - Date.now()) / 864e5); return n > 1 ? `${fa(n)} روز تا ریست` : 'امشب ریست می‌شه'; };
const weekOf = (g) => { const w = Store.s.week || {}; return w.at === +weekStart() ? w[g.id] || 0 : 0; };
const ranks = (g) => { const n = weekOf(g); return [...g.board.map(([name, x]) => ({ name, n: x })), ...(n ? [{ name: 'تو', n, me: true }] : [])].sort((a, b) => b.n - a.n || !!b.me - !!a.me); };
const NTH = ['اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم', 'هفتم', 'هشتم', 'نهم', 'دهم'];
// سه نفر اول روی سکو، بقیه توی لیست؛ ردیف خود کاربر همیشه پایین صفحه پیداست
Screens.board = (id) => {
  const g = gameOf(id); if (!g) return null; const xs = ranks(g), me = (x) => (x.me ? 'me' : ''), ps = (g.prizes || DATA.gamePrizes || []).map(payOf);
  const prize = (i) => (ps[i] ? `<span class="won-p">${ps[i].tokens ? `<span aria-label="${fa(ps[i].tokens)} توکن">${tokenIcon(18)}${fa(ps[i].tokens)}</span>` : ''}${ps[i].gems ? `<span aria-label="${fa(ps[i].gems)} جم">${gemIcon(18)}${fa(ps[i].gems)}</span>` : ''}</span>` : '');
  return {
    title: `جدول امتیازهای ${g.title}`,
    html: `<div class="bd"><div class="bd-t c-${g.color}"><div class="top">${round('x', 'بستن', 'back:/game/' + g.id, 'dark')}<span class="chip solid">${icon('clock', 17)}${weekLeft()}</span></div><h1 class="h1">جدول امتیازها</h1><p class="desc">جدول هر هفته ریست می‌شه.${ps.length > 1 ? `<br>نفر اول تا ${NTH[ps.length - 1] || fa(ps.length)} جایزه می‌گیرن.` : ''}</p>
      <ol class="pod">${xs.slice(0, 3).map((x, i) => `<li class="p${i + 1} ${me(x)}"><span class="n">${fa(i + 1)}</span><span class="pod-n">${esc(x.name)}</span><div class="pod-b"><b class="sc">${fa(x.n)}</b><small>امتیاز</small>${prize(i)}</div></li>`).join('')}</ol></div>
      <main class="info pz-b"><ol class="lb" start="4">${xs.slice(3).map((x, i) => `<li class="${me(x)}"><span class="n">${fa(i + 4)}</span><span class="grow">${esc(x.name)}<small><span class="sc">${fa(x.n)}</span> امتیاز</small></span>${prize(i + 3)}</li>`).join('')}${xs.some((x) => x.me) ? '' : '<li class="me"><span class="n">-</span><span class="grow">تو<small>این هفته بازی نکردی</small></span></li>'}</ol></main></div>`,
  };
};

let mini = null; // بازی‌ای که الان بازه
Screens.game = (id) => {
  const g = gameOf(id); if (!g) return null;
  return {
    title: g.title, full: true,
    html: `<div class="mg"><div class="mg-st"><canvas aria-hidden="true"></canvas><b class="mg-s" aria-hidden="true" hidden></b><span class="mg-l" aria-hidden="true" hidden></span><div class="mg-o" role="status"></div></div>
      <div class="top">${round('x', 'بستن', 'back:/', 'dark')}<span class="chip solid mg-b"></span></div><h1 class="sr">${g.title}</h1></div>`,
    mount(root) {
      const st = $('.mg-st', root), box = $('.mg-o', root), out = $('.mg-s', root), chip = $('.mg-b', root), hp = $('.mg-l', root), kind = kindOf(g);
      const best = () => { chip.textContent = `رکورد تو: ${fa(bestOf(g))}`; chip.hidden = !bestOf(g); };
      const show = (h) => { box.innerHTML = h; box.hidden = !h; };
      const play = (label) => `<button type="button" class="btn primary" data-play>${label}</button>`, more = btn('جدول امتیازها', `go:/game/${g.id}/board`, 'glass');
      best(); show(`<b class="shout">${g.title}</b><p class="desc">${g.hint || kind.hint}<br>${kind.rule}</p>${play('شروع بازی')}${more}`);
      mini = playGame(st, g, {
        start() { show(''); out.hidden = false; out.textContent = fa(0); st.classList.add('on'); },
        score(n) { out.textContent = fa(n); pop(out); buzz(8); },
        lives(n) { hp.hidden = false; hp.innerHTML = [0, 1, 2].map((i) => `<svg class="i ${i < n ? '' : 'off'}" width="22" height="22" viewBox="0 0 24 24"><path d="M12 20.500C5.500 16 3 12.500 3 8.900A4.900 4.900 0 0 1 12 6.200a4.900 4.900 0 0 1 9 2.700c0 3.600-2.500 7.100-9 11.600z"/></svg>`).join(''); },
        hurt() { shake($('canvas', st)); },
        pause() { st.classList.remove('on'); show(`<b class="shout">ایست!</b>${play('ادامه بده')}`); },
        crash() { buzz([30, 30, 60]); shake($('canvas', st)); },
        over(n) {
          const rec = n > bestOf(g); out.hidden = hp.hidden = true; st.classList.remove('on');
          if (n > weekOf(g)) { const at = +weekStart(), w = Store.s.week; Store.s.week = { ...(w?.at === at ? w : {}), at, [g.id]: n }; Store.save(); }
          if (rec) { Store.s.best = { ...Store.s.best, [g.id]: n }; Store.save(); best(); confetti({ n: 80, y: 0.3 }); }
          emit('score', { game: g.id, score: n, best: bestOf(g) });
          show(`<b class="shout">${fa(n)} امتیاز</b><p class="desc">${rec ? 'رکورد تازه!' : bestOf(g) ? `رکورد تو: ${fa(bestOf(g))}` : kind.none}${weekOf(g) ? `<br>رتبه‌ی تو: ${fa(ranks(g).findIndex((x) => x.me) + 1)}` : ''}</p>${play('دوباره بازی کن')}${more}`);
        },
      });
      return () => { mini.stop(); mini = null; };
    },
  };
};
