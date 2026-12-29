// مینی‌گیم‌ها: بخش خودشون توی صفحه‌ی مأموریت‌ها، صفحه‌ی بازی (تمام‌صفحه) و صفحه‌ی جدول امتیازها.
// فعلاً یه بازی داره: ماشین پرنده. بزن تا بپره، از بین مانع‌ها رد شو، سکه جمع کن. رنگ‌ها همه از رنگ برند میان.
const CAR = {
  body: 'M3 22c0-5 2-7 7-8l8-1 7-8c1.5-1.7 3-2.5 5.5-2.500H41c3 0 5 1 6.800 3l6 7 5 1.200c3 .8 4.200 2.500 4.200 5.500V24c0 2-1 3-3 3H6c-2 0-3-1-3-3z',
  low: 'M3 21.500h60V24c0 2-1 3-3 3H6c-2 0-3-1-3-3z',
  glass: 'M21.500 13l5.500-6.300c.8-.9 1.600-1.200 2.800-1.200H33V13zM35.500 5.500H41c1.700 0 2.900.6 4 1.800L49.800 13H35.500z',
  lamp: 'M58.500 16.500h2.600c1.100 1 1.700 2.200 1.800 3.700h-4.400z',
  wing: 'M33 19C24 19 14 14 11 5c9 0 19 3 24 11z',
};
const carIcon = () => `<svg class="mg-car" aria-hidden="true" viewBox="0 0 66 35"><path d="${CAR.body}" fill="var(--main)"/><path d="${CAR.low}" fill="#000" opacity=".18"/><path d="${CAR.glass}" fill="#E9F7FA"/><path d="${CAR.lamp}" fill="#FFD66B"/><path d="${CAR.wing}" fill="#fff"/><g fill="#1B1F2A"><circle cx="16" cy="27" r="6.500"/><circle cx="49" cy="27" r="6.500"/></g><g fill="#D9DEE6"><circle cx="16" cy="27" r="2.800"/><circle cx="49" cy="27" r="2.800"/></g></svg>`;

const gameOf = (id) => (DATA.games || []).find((g) => g.id === id);
const bestOf = (g) => Store.s.best?.[g.id] || 0;
const gamesList = (i) => ((DATA.games || []).length ? `<section class="games" style="--i:${i}"><h2 class="h2">مینی‌گیم‌ها</h2><div class="rows">${DATA.games.map((g, k) => `<button type="button" class="row" data-act="go:/game/${g.id}" style="--i:${i + k + 1}"><span class="tile c-${g.color}">${carIcon()}</span><span class="row-t"><b>${g.title}</b><small>${bestOf(g) ? `رکورد تو: ${fa(bestOf(g))} امتیاز` : g.desc}</small></span>${icon('left', 20)}</button>`).join('')}</div></section>` : '');

// جدول امتیازها هر هفته، شنبه ساعت ۰۰:۰۰، از صفر شروع می‌شه؛ پس با بهترین امتیاز همین هفته‌ست، نه رکورد همیشگی.
// board بازیکن‌های نمونه‌ان. توی نسخه‌ی واقعی لیست، ریست و دادن جایزه‌ها کار سروره
const weekStart = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return d; };
const weekLeft = () => { const d = weekStart(); d.setDate(d.getDate() + 7); const n = Math.ceil((d - Date.now()) / 864e5); return n > 1 ? `${fa(n)} روز تا ریست` : 'امشب ریست می‌شه'; };
const weekOf = (g) => { const w = Store.s.week || {}; return w.at === +weekStart() ? w[g.id] || 0 : 0; };
const ranks = (g) => { const n = weekOf(g); return [...g.board.map(([name, x]) => ({ name, n: x })), ...(n ? [{ name: 'تو', n, me: true }] : [])].sort((a, b) => b.n - a.n || !!b.me - !!a.me); };
const NTH = ['اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم', 'هفتم', 'هشتم', 'نهم', 'دهم'];
// سه نفر اول روی سکو، بقیه توی لیست؛ ردیف خود کاربر همیشه پایین صفحه پیداست
Screens.board = (id) => {
  const g = gameOf(id); if (!g) return null; const xs = ranks(g), me = (x) => (x.me ? 'me' : ''), ps = g.prizes || [];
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
    html: `<div class="mg"><div class="mg-st"><canvas aria-hidden="true"></canvas><b class="mg-s" aria-hidden="true" hidden></b><div class="mg-o" role="status"></div></div>
      <div class="top">${round('x', 'بستن', 'back:/', 'dark')}<span class="chip solid mg-b"></span></div><h1 class="sr">${g.title}</h1></div>`,
    mount(root) {
      const st = $('.mg-st', root), box = $('.mg-o', root), out = $('.mg-s', root), chip = $('.mg-b', root);
      const best = () => { chip.textContent = `رکورد تو: ${fa(bestOf(g))}`; chip.hidden = !bestOf(g); };
      const show = (h) => { box.innerHTML = h; box.hidden = !h; };
      const play = (label) => `<button type="button" class="btn primary" data-play>${label}</button>`, more = btn('جدول امتیازها', `go:/game/${g.id}/board`, 'glass');
      best(); show(`<b class="shout">${g.title}</b><p class="desc">بزن روی صفحه تا ماشین بپره.<br>هر سکه یه امتیاز داره.</p>${play('شروع بازی')}${more}`);
      mini = runCar(st, {
        start() { show(''); out.hidden = false; out.textContent = fa(0); st.classList.add('on'); },
        score(n) { out.textContent = fa(n); pop(out); buzz(8); },
        pause() { st.classList.remove('on'); show(`<b class="shout">ایست!</b>${play('ادامه بده')}`); },
        crash() { buzz([30, 30, 60]); shake($('canvas', st)); },
        over(n) {
          const rec = n > bestOf(g); out.hidden = true; st.classList.remove('on');
          if (n > weekOf(g)) { const at = +weekStart(), w = Store.s.week; Store.s.week = { ...(w?.at === at ? w : {}), at, [g.id]: n }; Store.save(); }
          if (rec) { Store.s.best = { ...Store.s.best, [g.id]: n }; Store.save(); best(); confetti({ n: 80, y: 0.3 }); }
          emit('score', { game: g.id, score: n, best: bestOf(g) });
          show(`<b class="shout">${fa(n)} امتیاز</b><p class="desc">${rec ? 'رکورد تازه!' : bestOf(g) ? `رکورد تو: ${fa(bestOf(g))}` : 'یه سکه بگیر تا بری توی جدول.'}${weekOf(g) ? `<br>رتبه‌ی تو: ${fa(ranks(g).findIndex((x) => x.me) + 1)}` : ''}</p>${play('دوباره بازی کن')}${more}`);
        },
      });
      return () => { mini.stop(); mini = null; };
    },
  };
};

// خود بازی. دنیا همیشه ۷۲۰ واحد بلنده و با اندازه‌ی صفحه کوچیک و بزرگ می‌شه، پس روی همه‌ی گوشی‌ها یه‌جور سخته
function runCar(st, on) {
  const cv = $('canvas', st), c = cv.getContext('2d'), css = getComputedStyle(document.documentElement), hex = (k) => css.getPropertyValue('--' + k).trim();
  const mix = (a, b, p) => { const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = n(a), y = n(b); return `rgb(${x.map((v, i) => Math.round(v * p + y[i] * (1 - p))).join()})`; };
  const light = DATA.tone === 'light', blue = hex('blue'), deep = hex('deep'), amber = hex('amber'), main = hex('main');
  const SKY = light ? [mix(blue, '#FFFFFF', 0.42), mix(blue, '#FFFFFF', 0.08)] : [mix(blue, '#000000', 0.45), mix(blue, '#FFFFFF', 0.9)];
  const CITY = light ? [mix(blue, '#FFFFFF', 0.2), mix(blue, '#FFFFFF', 0.34)] : [mix(blue, '#000000', 0.72), mix(blue, '#000000', 0.5)];
  const P = Object.fromEntries(Object.entries(CAR).map(([k, d]) => [k, new Path2D(d)]));
  const H = 720, ROAD = 88, MID = 300, WALL = 58, R = 13; let W = 370, k = 1, dpr = 1, raf = 0, last = 0, mode = 'idle', since = 0;
  let y, vy, dist, score, walls, coins, bits, wing, time, next, gy, intro; // intro: ۱ یعنی ماشین بزرگ و وسط صفحه‌ی شروعه، ۰ یعنی سر جاش توی بازی
  const reset = () => { y = MID; vy = 0; dist = 0; score = 0; walls = []; coins = []; bits = []; wing = 0; time = 0; next = W + 60; gy = MID; intro = 1; };
  const carX = () => Math.min(112, W * 0.29), speed = () => 165 + Math.min(score, 40) * 2.2, gap = () => 178 - Math.min(score, 30) * 1.3;

  function spawn() { // هر مانع یه سکه وسط راهشه؛ گاهی یکی هم بین دو مانع
    const g = gap(), top = g / 2 + 46, low = H - ROAD - g / 2 - 34, to = Math.max(top, Math.min(low, gy + (Math.random() * 2 - 1) * 150));
    if (walls.length && Math.random() < 0.45) coins.push({ x: next - 124, y: Math.max(50, Math.min(H - ROAD - 40, (gy + to) / 2 + (Math.random() * 2 - 1) * 45)) });
    walls.push({ x: next, y: to, g }); coins.push({ x: next, y: to + (Math.random() * 2 - 1) * (g / 2 - 45) }); gy = to; next += 248;
  }
  const flap = () => { vy = -415; wing = 1; };
  function begin() { if (mode === 'pause') { mode = 'play'; on.start(); on.score(score); flap(); } else { reset(); mode = 'play'; on.start(); flap(); } wake(); }
  function crash() { mode = 'fall'; since = 0; vy = Math.min(vy, -160); burst(carX(), y, 14, [main, amber, '#fff']); on.crash(); }
  const burst = (x, y0, n, col) => { if (!calm.matches) for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 60 + Math.random() * 150; bits.push({ x, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, c: col[i % col.length] }); } };

  function update(dt) {
    time += dt; wing = Math.max(0, wing - dt * 3.2); bits = bits.filter((b) => { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 500 * dt; return b.t < 0.6; });
    if (mode === 'idle') { dist += calm.matches ? 0 : 60 * dt; y = MID + (calm.matches ? 0 : Math.sin(time * 3) * 7); return; }
    intro = Math.max(0, intro - dt * 3);
    vy = Math.min(620, vy + 1450 * dt); y += vy * dt;
    if (mode === 'fall') { since += dt; y = Math.min(y, H - ROAD - 16); if (since > 0.75) { mode = 'over'; on.over(score); } return; }
    const v = speed() * dt, x = carX(); dist += v; next -= v; if (y < 18) { y = 18; vy = Math.max(vy, 0); }
    for (const w of walls) w.x -= v; for (const q of coins) q.x -= v; walls = walls.filter((w) => w.x > -60); if (next < W + 60) spawn();
    coins = coins.filter((q) => { if (Math.abs(q.x - x) < 26 + R && Math.abs(q.y - y) < 13 + R) { score++; burst(q.x, q.y, 6, [amber, '#fff']); on.score(score); return false; } return q.x > -30; });
    if (y > H - ROAD - 15 || walls.some((w) => Math.abs(w.x - x) < WALL / 2 + 24 && Math.abs(w.y - y) > w.g / 2 - 11)) crash();
  }

  const rr = (x, y0, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y0, w, h, r) : c.rect(x, y0, w, h); };
  const town = (by, far, col, min, max, step) => { c.fillStyle = col; const off = (dist * far) % step, n0 = Math.floor((dist * far) / step); for (let i = -1; i * step < W + step; i++) { const n = n0 + i, h = min + (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1) * (max - min); rr(i * step - off, by - h, step - 7, h + 4, [6, 6, 0, 0]); c.fill(); } };
  function pillar(x, y0, h, up) { // تنه با نوار هشدار سر مانع
    const l = x - WALL / 2; c.fillStyle = deep; rr(l + 5, y0, WALL - 10, h, 0); c.fill(); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(l + 11, y0, 7, h);
    const cy = up ? y0 + h - 24 : y0; c.save(); rr(l, cy, WALL, 24, 7); c.fillStyle = '#fff'; c.fill(); c.clip(); c.fillStyle = main; for (let i = -1; i < 5; i++) { c.beginPath(); c.moveTo(l + i * 22, cy + 24); c.lineTo(l + i * 22 + 12, cy); c.lineTo(l + i * 22 + 23, cy); c.lineTo(l + i * 22 + 11, cy + 24); c.fill(); } c.restore();
  }
  function draw() {
    c.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); const by = H - ROAD, s = c.createLinearGradient(0, 0, 0, by); s.addColorStop(0, SKY[0]); s.addColorStop(1, SKY[1]); c.fillStyle = s; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(W * 0.76, 170, 54, 0, 7); c.fill(); town(by, 0.12, CITY[0], 130, 310, 62); town(by, 0.3, CITY[1], 50, 180, 48);
    for (const w of walls) { pillar(w.x, -10, w.y - w.g / 2 + 10, true); pillar(w.x, w.y + w.g / 2, by - w.y - w.g / 2, false); }
    for (const q of coins) { const a = calm.matches ? 1 : Math.abs(Math.cos(time * 3.2 + q.x * 0.004)) * 0.75 + 0.25; c.save(); c.translate(q.x, q.y); c.scale(a, 1); c.fillStyle = '#C67D12'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.fillStyle = '#FFC93C'; c.beginPath(); c.arc(0, 0, R - 2.2, 0, 7); c.fill(); c.strokeStyle = '#E79A17'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, R - 5.5, 0, 7); c.stroke(); c.restore(); }
    c.fillStyle = light ? '#3A4358' : '#17131A'; c.fillRect(0, by, W, ROAD); c.fillStyle = amber; c.fillRect(0, by, W, 4); c.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -(dist % 62); x < W; x += 62) { rr(x, by + 42, 34, 6, 3); c.fill(); }
    const e = intro * intro, big = 1 + e * 0.9; c.save(); c.translate(carX() + (W / 2 - carX()) * e, y - 88 * e); c.scale(big, big); c.rotate(mode === 'idle' ? 0 : Math.max(-0.38, Math.min(0.62, vy / 850))); c.translate(-33, -17);
    c.fillStyle = main; c.fill(P.body); c.fillStyle = 'rgba(0,0,0,.18)'; c.fill(P.low); c.fillStyle = '#E9F7FA'; c.fill(P.glass); c.fillStyle = '#FFD66B'; c.fill(P.lamp);
    for (const x of [16, 49]) { c.fillStyle = '#1B1F2A'; c.beginPath(); c.arc(x, 27, 6.5, 0, 7); c.fill(); c.fillStyle = '#D9DEE6'; c.beginPath(); c.arc(x, 27, 2.8, 0, 7); c.fill(); }
    c.translate(34, 18); c.rotate(-Math.sin(wing * Math.PI) * 0.9 + (mode === 'idle' && !calm.matches ? Math.sin(time * 9) * 0.18 : 0)); c.translate(-34, -18); c.fillStyle = '#fff'; c.fill(P.wing); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1; c.stroke(P.wing); c.restore();
    for (const b of bits) { c.globalAlpha = 1 - b.t / 0.6; c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, 4, 0, 7); c.fill(); } c.globalAlpha = 1;
  }
  function loop(t) { raf = 0; const dt = Math.min(0.034, (t - (last || t)) / 1000); last = t; if (mode !== 'pause') update(dt); draw(); if (mode !== 'pause' && mode !== 'over' && !(mode === 'idle' && calm.matches)) raf = requestAnimationFrame(loop); }
  const wake = () => { last = 0; if (!raf) raf = requestAnimationFrame(loop); };
  const size = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); k = h / H; W = w / k; draw(); };

  const press = (e) => { if (e.target.closest('button')) return; if (mode === 'play') { e.preventDefault(); flap(); } else if (mode === 'idle' || mode === 'pause') begin(); };
  const click = (e) => { if (e.target.closest('[data-play]')) begin(); };
  const key = (e) => { if (![' ', 'ArrowUp'].includes(e.key) || e.target.closest?.('button') || mode === 'over' || mode === 'fall') return; e.preventDefault(); if (e.repeat) return; if (mode === 'play') flap(); else begin(); };
  const hide = () => { if (document.hidden && mode === 'play') { mode = 'pause'; on.pause(); } };
  reset(); size(); const ro = new ResizeObserver(size); ro.observe(st); st.addEventListener('pointerdown', press); st.addEventListener('click', click); document.addEventListener('keydown', key); document.addEventListener('visibilitychange', hide); wake();
  return {
    flap, begin, get now() { const x = carX(), w = walls.find((q) => q.x > x - WALL / 2 - 26); return { mode, y, vy, score, aim: w ? w.y : MID }; },
    stop() { cancelAnimationFrame(raf); mode = 'over'; ro.disconnect(); document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', hide); },
  };
}
