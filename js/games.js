// خود مینی‌گیم‌ها. سه نوع بازی داریم و هر کدوم یه تابع کوچیکه: fly (بپر)، catch (باران سکه) و tower (برج).
// موتور مشترک (playGame) اندازه‌ی صفحه، حلقه‌ی بازی، شروع، ایست و باختن رو نگه می‌داره. رنگ آسمون و شهر از رنگ بازی و برند میاد.
// شکل بازیکن: تیکه‌ها به ترتیب روی هم کشیده می‌شن، توی قاب ۶۶ در ۳۵ و رو به راست. رنگ یا اسم یکی از رنگ‌های برنده یا خود کد رنگ
const WING = 'M33 19C24 19 14 14 11 5c9 0 19 3 24 11z';
const PLAYERS = {
  car: { wing: '#fff', wheels: [16, 49], parts: [
    ['M3 22c0-5 2-7 7-8l8-1 7-8c1.5-1.7 3-2.5 5.5-2.500H41c3 0 5 1 6.800 3l6 7 5 1.200c3 .8 4.200 2.500 4.200 5.500V24c0 2-1 3-3 3H6c-2 0-3-1-3-3z', 'main'],
    ['M3 21.500h60V24c0 2-1 3-3 3H6c-2 0-3-1-3-3z', 'rgba(0,0,0,.18)'],
    ['M21.500 13l5.500-6.300c.8-.9 1.600-1.200 2.800-1.200H33V13zM35.500 5.500H41c1.700 0 2.900.6 4 1.800L49.800 13H35.500z', '#E9F7FA'],
    ['M58.500 16.500h2.600c1.100 1 1.700 2.200 1.800 3.700h-4.400z', '#FFD66B'],
  ] },
  rocket: { wing: 'main', parts: [
    ['M8 12.500L-7 18l15 5.500z', '#FFA726'], ['M8 15L-1 18l9 3z', '#FFF0B0'],
    ['M8 12L4 2.500h8.500l11 9zM8 24l-4 9.500h8.500l11-9z', 'soft'],
    ['M10 9.500h27c12 0 21 4.500 27 8.500-6 4-15 8.500-27 8.500H10c-2 0-3-1-3-3v-11c0-2 1-3 3-3z', '#fff'],
    ['M50 11.300c5.800 1.800 10.300 4.300 14 6.700-3.700 2.400-8.200 4.900-14 6.700z', 'main'],
    ['M7 20.500h53c-6 3.300-14 6-23 6H10c-2 0-3-1-3-3z', 'rgba(20,8,50,.14)'],
    ['M37.500 17a5 5 0 1 0 10 0a5 5 0 1 0-10 0z', 'main'], ['M39.600 17a2.900 2.900 0 1 0 5.800 0a2.900 2.900 0 1 0-5.800 0z', '#9BE7FF'],
  ] },
  gold: { wing: '#fff', parts: [
    ['M15.500 4.500h35l5.500 6H10z', '#FFE79B'],
    ['M10 10h46l7 18.500c.5 1.700-.4 3-2.200 3H5.200c-1.800 0-2.700-1.300-2.200-3z', '#FFC247'],
    ['M4.600 24.500h56.800l1.600 4c.5 1.700-.4 3-2.200 3H5.200c-1.800 0-2.700-1.300-2.200-3z', 'rgba(120,64,0,.2)'],
    ['M17.500 14.500h31l3 8h-37z', 'rgba(255,255,255,.42)'],
  ] },
  plane: { wing: 'main', parts: [
    ['M5 14L1.500 1.500h8L20 12.500z', 'main'],
    ['M4 13.500c0-2 1-3 3-3h37c9.500 0 17 4 20.500 8.500-3 4-9.500 6.500-18 6.500H15C8 25.500 4 20.500 4 13.500z', '#fff'],
    ['M6.200 20h57.300c-3.600 3.400-9.600 5.500-17 5.500H15c-4 0-7-2-8.800-5.500z', 'rgba(29,42,77,.14)'],
    ['M51 11.700c4.200 1.200 7.700 3 10.300 5.300H51z', 'deep'],
    ['M15 14h3.600v3.600H15zM22 14h3.600v3.600H22zM36 14h3.600v3.600H36zM43 14h3.600v3.600H43z', 'deep'],
  ] },
};
const playerOf = (g) => PLAYERS[g.player] || PLAYERS.car;
const inkOf = (c, f) => (/^[a-z]+$/.test(c) ? f(c) : c);
const playerIcon = (g) => { const p = playerOf(g), v = (c) => inkOf(c, (k) => `var(--${k})`); return `<svg class="mg-car" aria-hidden="true" viewBox="0 0 66 35" overflow="visible">${p.parts.map(([d, c]) => `<path d="${d}" fill="${v(c)}"/>`).join('')}<path d="${WING}" fill="${v(p.wing)}" stroke="#000" stroke-opacity=".12"/>${(p.wheels || []).map((x) => `<circle cx="${x}" cy="27" r="6.500" fill="#1B1F2A"/><circle cx="${x}" cy="27" r="2.800" fill="#D9DEE6"/>`).join('')}</svg>`; };

// بلوک‌های بازی برج. هر شکل، تیکه‌های یه بلوک w در h رو می‌ده؛ i شماره‌ی طبقه‌ست تا رنگ‌ها یکی‌درمیون عوض بشن
const slab = (x, y, w, h, r = 0) => { if (w <= 0 || h <= 0) return ''; r = Math.min(r, w / 2, h / 2); return `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${2 * r - w}q${-r} 0 ${-r} ${-r}v${2 * r - h}q0 ${-r} ${r} ${-r}z`; };
const along = (w, step, size, f) => { const n = Math.max(0, Math.floor((w - 8) / step)), x0 = (w - n * step + step - size) / 2; return Array.from({ length: n }, (_, k) => f(x0 + k * step)).join(''); };
const BLOCKS = {
  film: (w, h, i) => [[slab(0, 0, w, h, 5), i % 2 ? 'main' : 'amber'], [slab(0, 9, w, h - 18), i % 2 ? '#FFF1DC' : 'deep'], [along(w, 13, 6, (x) => slab(x, 2.5, 6, 4, 1) + slab(x, h - 6.5, 6, 4, 1)), 'rgba(20,8,12,.55)'], [along(w, 38, 4, (x) => slab(x + 19, 9, 3, h - 18)), 'rgba(20,8,12,.35)']],
  box: (w, h, i) => [[slab(0, 0, w, h, 5), i % 2 ? '#D99A5B' : '#EBB277'], [slab(0, h - 7, w, 7, 4), 'rgba(90,45,10,.2)'], [slab(w / 2 - 9, 0, 18, h), 'rgba(255,240,215,.62)'], [w > 74 ? slab(9, 10, 24, 15, 2) : '', '#FFFFFF'], [w > 74 ? slab(13, 14, 16, 2.5) + slab(13, 19, 10, 2.5) : '', 'main']],
  chain: (w, h, i) => [[slab(0, 0, w, h, 8), i % 2 ? 'main' : 'soft'], [slab(0, h - 8, w, 8, 6), 'rgba(20,8,50,.24)'], [slab(5, 4, w - 10, 4, 2), 'rgba(255,255,255,.35)'], [w > 34 ? `M${w / 2} 9l10 5.500v11l-10 5.500-10-5.500v-11z` : '', i % 2 ? 'rgba(255,255,255,.92)' : 'deep'], [w > 34 ? `M${w / 2} 14.500l5 2.800v5.600l-5 2.800-5-2.800v-5.600z` : '', i % 2 ? 'main' : 'soft'], [w > 110 ? slab(14, h / 2 - 2, w / 2 - 34, 4, 2) + slab(w / 2 + 20, h / 2 - 2, w / 2 - 34, 4, 2) : '', i % 2 ? 'rgba(255,255,255,.4)' : 'rgba(44,28,79,.35)']],
  gold: (w, h, i) => { const q = Math.min(9, w / 5); return [[`M${q} 0h${w - 2 * q}l${q} ${h}h${-w}z`, i % 2 ? '#F2AC24' : '#FFC247'], [`M${q} 0h${w - 2 * q}l${q * 0.2} 7h${-(w - 1.6 * q)}z`, '#FFE79B'], [`M${q * 0.24} ${h - 8}h${w - q * 0.48}l${q * 0.24} 8h${-w}z`, 'rgba(120,64,0,.2)'], [w > 44 ? slab(w / 2 - w * 0.24, 13, w * 0.48, 12, 3) : '', 'rgba(255,255,255,.4)']]; },
  hotel: (w, h, i) => [[slab(0, 0, w, h, 3), i % 2 ? '#FFFFFF' : 'soft'], [along(w, 26, 15, (x) => slab(x, 9, 15, 18, 3)), '#3E8FE0'], [along(w, 26, 15, (x) => slab(x, 9, 15, 6, 3)), 'rgba(255,255,255,.45)'], [slab(-3, h - 6, w + 6, 6, 3), 'main']],
};
const blockOf = (g) => BLOCKS[g.block] || BLOCKS.box;
const towerIcon = (g) => { const f = blockOf(g), v = (c) => inkOf(c, (k) => `var(--${k})`); return `<svg class="mg-tw" aria-hidden="true" viewBox="-4 0 128 122" overflow="visible">${[[14, 80, 0], [32, 40, 1], [6, 0, 2]].map(([x, y, i]) => `<g transform="translate(${x} ${y})">${f(84, 39, i).filter(([d]) => d).map(([d, c]) => `<path d="${d}" fill="${v(c)}"/>`).join('')}</g>`).join('')}</svg>`; };

// دنیا همیشه ۷۲۰ واحد بلنده و با اندازه‌ی صفحه کوچیک و بزرگ می‌شه، پس روی همه‌ی گوشی‌ها یه‌جور سخته
const H = 720, ROAD = 88, FLOOR = H - ROAD, HERO = 212; // HERO: وسط نقاشی بزرگ صفحه‌ی شروع
const clampN = (n, a, b) => Math.max(a, Math.min(b, n));
function playGame(st, g, on) {
  const cv = $('canvas', st), c = cv.getContext('2d'), css = getComputedStyle(document.documentElement), hex = (k) => css.getPropertyValue('--' + k).trim();
  const mix = (a, b, p) => { const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = n(a), y = n(b); return `rgb(${x.map((v, i) => Math.round(v * p + y[i] * (1 - p))).join()})`; };
  const light = DATA.tone === 'light', sky = g.sky || hex(g.color || 'blue');
  const SKY = light ? [mix(sky, '#FFFFFF', 0.42), mix(sky, '#FFFFFF', 0.08)] : [mix(sky, '#000000', 0.45), mix(sky, '#FFFFFF', 0.9)];
  const CITY = light ? [mix(sky, '#FFFFFF', 0.2), mix(sky, '#FFFFFF', 0.34)] : [mix(sky, '#000000', 0.72), mix(sky, '#000000', 0.5)];
  let k = 1, dpr = 1, raf = 0, last = 0, since = 0, bits = [];
  const E = { c, hex, main: hex('main'), deep: hex('deep'), amber: hex('amber'), W: 370, mode: 'idle', score: 0, time: 0, intro: 1 }; // intro: ۱ یعنی نقاشی بزرگ صفحه‌ی شروع، ۰ یعنی همه‌چیز سر جاش توی بازی
  E.still = () => calm.matches;
  E.ink = (col) => inkOf(col, hex);
  E.rr = (x, y0, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y0, w, h, r) : c.rect(x, y0, w, h); };
  E.pic = (p) => Object.assign(new Image(), { src: asset(p), onload: () => { if (!raf) draw(); } });
  E.stamp = (im, x, y0, s, a = 0) => { if (!im.complete || !im.naturalWidth) return; const q = s / Math.max(im.naturalWidth, im.naturalHeight), w = im.naturalWidth * q, h = im.naturalHeight * q; c.save(); c.translate(x, y0); if (a) c.rotate(a); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); };
  E.burst = (x, y0, n, col) => { if (!calm.matches) for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 60 + Math.random() * 150; bits.push({ x, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, c: col[i % col.length] }); } };
  E.add = (n = 1) => { E.score += n; on.score(E.score); };
  E.hurt = () => { buzz(40); on.hurt?.(); };
  E.lives = (n) => on.lives?.(n);
  E.end = () => { E.mode = 'fall'; since = 0; on.crash(); };
  // پشت صحنه: آسمون، ماه و دو ردیف شهر. dist حرکت افقی، up بالا رفتن دوربین
  E.back = (dist = 0, up = 0) => {
    const W = E.W, s = c.createLinearGradient(0, 0, 0, FLOOR), town = (far, col, min, max, step) => { c.fillStyle = col; const off = (dist * far) % step, n0 = Math.floor((dist * far) / step); for (let i = -1; i * step < W + step; i++) { const n = n0 + i, h = min + (Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1) * (max - min); E.rr(i * step - off, FLOOR + up * (0.35 + far) - h, step - 7, h + 4, [6, 6, 0, 0]); c.fill(); } };
    s.addColorStop(0, SKY[0]); s.addColorStop(1, SKY[1]); c.fillStyle = s; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(W * 0.76, 170 + up * 0.08, 54, 0, 7); c.fill(); town(0.12, CITY[0], 130, 310, 62); town(0.3, CITY[1], 50, 180, 48);
  };
  E.road = (dist = 0, up = 0) => { const W = E.W, by = FLOOR + up; if (by > H) return; c.fillStyle = light ? '#3A4358' : '#17131A'; c.fillRect(0, by, W, ROAD + 2); c.fillStyle = E.amber; c.fillRect(0, by, W, 4); c.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -(dist % 62); x < W; x += 62) { E.rr(x, by + 42, 34, 6, 3); c.fill(); } };
  const game = GAMES[g.type || 'fly'].run(E, g);

  const reset = () => { Object.assign(E, { score: 0, time: 0, intro: 1 }); bits = []; game.reset(); };
  function begin() { const back = E.mode === 'pause'; if (!back) reset(); E.mode = 'play'; on.start(); if (back) on.score(E.score); game.start?.(back); wake(); }
  function update(dt) {
    E.time += dt; bits = bits.filter((b) => { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 500 * dt; return b.t < 0.6; });
    if (E.mode !== 'idle') E.intro = Math.max(0, E.intro - dt * 3);
    game.update(dt); if (E.mode === 'fall') { since += dt; if (since > 0.75) { E.mode = 'over'; on.over(E.score); } }
  }
  function draw() {
    c.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); game.draw();
    for (const b of bits) { c.globalAlpha = 1 - b.t / 0.6; c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, 4, 0, 7); c.fill(); } c.globalAlpha = 1;
  }
  function loop(t) { raf = 0; const dt = Math.min(0.034, (t - (last || t)) / 1000), m = E.mode; last = t; if (m !== 'pause') update(dt); draw(); if (E.mode !== 'pause' && E.mode !== 'over' && !(E.mode === 'idle' && calm.matches)) raf = requestAnimationFrame(loop); }
  const wake = () => { last = 0; if (!raf) raf = requestAnimationFrame(loop); };
  const size = () => { const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return; dpr = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); k = h / H; E.W = w / k; draw(); };

  const worldX = (e) => (e.clientX - st.getBoundingClientRect().left) / k / appK;
  const press = (e) => { if (e.target.closest('button')) return; if (E.mode === 'play') { e.preventDefault(); game.press?.(worldX(e)); } else if (E.mode === 'idle' || E.mode === 'pause') begin(); };
  const drag = (e) => { if (E.mode === 'play') game.drag?.(worldX(e)); };
  const click = (e) => { if (e.target.closest('[data-play]')) begin(); };
  const key = (e) => {
    const go = [' ', 'ArrowUp'].includes(e.key), side = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if ((!go && !(side && game.side)) || e.target.closest?.('button') || E.mode === 'over' || E.mode === 'fall') return;
    e.preventDefault(); if (e.repeat) return; if (E.mode !== 'play') { if (go) begin(); } else if (side) game.side(side); else game.press?.();
  };
  const keyUp = (e) => { if (['ArrowLeft', 'ArrowRight'].includes(e.key)) game.side?.(0); };
  const hide = () => { if (document.hidden && E.mode === 'play') { E.mode = 'pause'; game.side?.(0); on.pause(); } };
  reset(); size(); const ro = new ResizeObserver(size); ro.observe(st);
  st.addEventListener('pointerdown', press); st.addEventListener('pointermove', drag); st.addEventListener('click', click); document.addEventListener('keydown', key); document.addEventListener('keyup', keyUp); document.addEventListener('visibilitychange', hide); wake();
  return {
    press: (x) => game.press?.(x), drag: (x) => game.drag?.(x), begin, get now() { return { mode: E.mode, score: E.score, W: E.W, ...game.now() }; },
    stop() { cancelAnimationFrame(raf); raf = 1; E.mode = 'over'; ro.disconnect(); document.removeEventListener('keydown', key); document.removeEventListener('keyup', keyUp); document.removeEventListener('visibilitychange', hide); },
  };
}

// بازی ۱: بزن تا بپره، از بین مانع‌ها رد شو، سکه جمع کن
function flyGame(E, g) {
  const { c, main, amber, deep } = E, who = playerOf(g), P = who.parts.map(([d, col]) => [new Path2D(d), E.ink(col)]), wingP = new Path2D(WING), wingC = E.ink(who.wing);
  const MID = 300, WALL = 58, R = 13; let y, vy, dist, walls, coins, wing, next, gy;
  const carX = () => Math.min(112, E.W * 0.29), speed = () => 165 + Math.min(E.score, 40) * 2.2, gap = () => 178 - Math.min(E.score, 30) * 1.3;
  const flap = () => { vy = -415; wing = 1; };
  function spawn() { // هر مانع یه سکه وسط راهشه؛ گاهی یکی هم بین دو مانع
    const q = gap(), top = q / 2 + 46, low = FLOOR - q / 2 - 34, to = Math.max(top, Math.min(low, gy + (Math.random() * 2 - 1) * 150));
    if (walls.length && Math.random() < 0.45) coins.push({ x: next - 124, y: clampN((gy + to) / 2 + (Math.random() * 2 - 1) * 45, 50, FLOOR - 40) });
    walls.push({ x: next, y: to, g: q }); coins.push({ x: next, y: to + (Math.random() * 2 - 1) * (q / 2 - 45) }); gy = to; next += 248;
  }
  function pillar(x, y0, h, up) { // تنه با نوار هشدار سر مانع
    const l = x - WALL / 2; c.fillStyle = deep; E.rr(l + 5, y0, WALL - 10, h, 0); c.fill(); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(l + 11, y0, 7, h);
    const cy = up ? y0 + h - 24 : y0; c.save(); E.rr(l, cy, WALL, 24, 7); c.fillStyle = '#fff'; c.fill(); c.clip(); c.fillStyle = main; for (let i = -1; i < 5; i++) { c.beginPath(); c.moveTo(l + i * 22, cy + 24); c.lineTo(l + i * 22 + 12, cy); c.lineTo(l + i * 22 + 23, cy); c.lineTo(l + i * 22 + 11, cy + 24); c.fill(); } c.restore();
  }
  return {
    reset() { y = MID; vy = 0; dist = 0; walls = []; coins = []; wing = 0; next = E.W + 60; gy = MID; },
    start: flap, press: flap,
    now() { const x = carX(), w = walls.find((q) => q.x > x - WALL / 2 - 26); return { y, vy, aim: w ? w.y : MID }; },
    update(dt) {
      wing = Math.max(0, wing - dt * 3.2);
      if (E.mode === 'idle') { dist += E.still() ? 0 : 60 * dt; y = MID + (E.still() ? 0 : Math.sin(E.time * 3) * 7); return; }
      vy = Math.min(620, vy + 1450 * dt); y += vy * dt;
      if (E.mode === 'fall') { y = Math.min(y, FLOOR - 16); return; }
      const v = speed() * dt, x = carX(); dist += v; next -= v; if (y < 18) { y = 18; vy = Math.max(vy, 0); }
      for (const w of walls) w.x -= v; for (const q of coins) q.x -= v; walls = walls.filter((w) => w.x > -60); if (next < E.W + 60) spawn();
      coins = coins.filter((q) => { if (Math.abs(q.x - x) < 26 + R && Math.abs(q.y - y) < 13 + R) { E.burst(q.x, q.y, 6, [amber, '#fff']); E.add(); return false; } return q.x > -30; });
      if (y > FLOOR - 15 || walls.some((w) => Math.abs(w.x - x) < WALL / 2 + 24 && Math.abs(w.y - y) > w.g / 2 - 11)) { vy = Math.min(vy, -160); E.burst(x, y, 14, [main, amber, '#fff']); E.end(); }
    },
    draw() {
      E.back(dist);
      for (const w of walls) { pillar(w.x, -10, w.y - w.g / 2 + 10, true); pillar(w.x, w.y + w.g / 2, FLOOR - w.y - w.g / 2, false); }
      for (const q of coins) { const a = E.still() ? 1 : Math.abs(Math.cos(E.time * 3.2 + q.x * 0.004)) * 0.75 + 0.25; c.save(); c.translate(q.x, q.y); c.scale(a, 1); c.fillStyle = '#C67D12'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.fillStyle = '#FFC93C'; c.beginPath(); c.arc(0, 0, R - 2.2, 0, 7); c.fill(); c.strokeStyle = '#E79A17'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, R - 5.5, 0, 7); c.stroke(); c.restore(); }
      E.road(dist);
      const e = E.intro * E.intro, big = 1 + e * 0.9; c.save(); c.translate(carX() + (E.W / 2 - carX()) * e, y - 88 * e); c.scale(big, big); c.rotate(E.mode === 'idle' ? 0 : clampN(vy / 850, -0.38, 0.62)); c.translate(-33, -17);
      for (const [d, col] of P) { c.fillStyle = col; c.fill(d); }
      for (const x of who.wheels || []) { c.fillStyle = '#1B1F2A'; c.beginPath(); c.arc(x, 27, 6.5, 0, 7); c.fill(); c.fillStyle = '#D9DEE6'; c.beginPath(); c.arc(x, 27, 2.8, 0, 7); c.fill(); }
      c.translate(34, 18); c.rotate(-Math.sin(wing * Math.PI) * 0.9 + (E.mode === 'idle' && !E.still() ? Math.sin(E.time * 9) * 0.18 : 0)); c.translate(-34, -18); c.fillStyle = wingC; c.fill(wingP); c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1; c.stroke(wingP); c.restore();
    },
  };
}

// بازی ۲: باران سکه. سطل رو بکش زیر سکه‌ها؛ سکه‌ای که بیفته یا بمبی که بگیری یه جون کم می‌کنه
function catchGame(E, g) {
  const { c, main, amber } = E, cup = E.pic('art/bucket.webp'), coin = E.pic(g.drop || `art/coin.${DATA.artType || 'png'}`), bomb = E.pic('art/bomb.webp');
  const S = 104, RIM = FLOOR - 78, LIFE = 3; let x, to, dir, tilt, drops, wait, lives, t, lastX, hop;
  const half = () => S / 2 - 6, level = () => Math.min(1, t / 55), put = (v) => { to = clampN(v, half(), E.W - half()); };
  const lose = () => { lives--; E.lives(lives); if (lives <= 0) E.end(); else E.hurt(); };
  function drop() { // سکه‌ی بعدی همیشه جاییه که بشه بهش رسید
    const L = level(), bad = t > 4 && !drops.at(-1)?.bad && Math.random() < 0.16 + L * 0.2, far = 120 + 90 * (1 - L); wait = 0.92 - L * 0.44; lastX = clampN(lastX + (Math.random() * 2 - 1) * far, 34, E.W - 34);
    drops.push({ x: bad ? 34 + Math.random() * (E.W - 68) : lastX, y: -30, v: 240 + L * 190, bad, a: Math.random() * 6, s: (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random()) });
  }
  return {
    reset() { x = to = lastX = E.W / 2; dir = tilt = hop = t = 0; drops = []; wait = 0.35; lives = LIFE; },
    start() { E.lives(lives); },
    press(v) { if (v !== undefined) put(v); }, drag: put, side(d) { dir = d; },
    now: () => ({ x, lives, drops: drops.map((d) => ({ x: d.x, y: d.y, bad: d.bad })), rim: RIM }),
    update(dt) {
      if (E.mode === 'idle') return; hop = Math.max(0, hop - dt * 5); if (dir) put(to + dir * 430 * dt);
      const was = x; x += (to - x) * Math.min(1, dt * 20); tilt += (clampN((x - was) / dt / 2600, -0.22, 0.22) - tilt) * Math.min(1, dt * 12);
      if (E.mode === 'fall') { for (const d of drops) d.y += d.v * dt; return; }
      t += dt; if ((wait -= dt) <= 0) drop();
      drops = drops.filter((d) => {
        const y0 = d.y; d.y += d.v * dt; d.a += d.s * dt; if (E.mode !== 'play') return true;
        if (y0 < RIM + 14 && d.y >= RIM - 12 && Math.abs(d.x - x) < (d.bad ? 40 : 52)) { hop = 1; if (d.bad) { E.burst(d.x, RIM, 16, ['#262B3D', amber, main]); lose(); } else { E.burst(d.x, RIM, 6, [amber, '#fff']); E.add(); } return false; }
        if (d.y > FLOOR - 12) { if (d.bad) { E.burst(d.x, FLOOR - 6, 6, ['#454C66', '#fff']); } else { E.burst(d.x, FLOOR - 6, 6, [amber]); lose(); } return false; }
        return true;
      });
    },
    draw() {
      E.back(); E.road(); const e = E.intro * E.intro, big = 1 + e * 0.55, sy = FLOOR - S / 2 + 8, cy = sy + (HERO + 34 - sy) * e, cx = x + (E.W / 2 - x) * e, bob = E.mode === 'idle' && !E.still() ? Math.sin(E.time * 3) * 5 : 0;
      for (const d of drops) if (d.bad) { c.fillStyle = 'rgba(255,86,66,.32)'; c.beginPath(); c.arc(d.x, d.y, 31 + (E.still() ? 0 : Math.sin(E.time * 9) * 2.5), 0, 7); c.fill(); }
      for (const d of drops) E.stamp(d.bad ? bomb : coin, d.x, d.y, d.bad ? 46 : 40, d.bad ? Math.sin(d.a) * 0.3 : d.a * 0.35);
      if (e > 0.02) { c.globalAlpha = e; for (const [dx, dy, s, a] of [[-62, -118, 44, -0.3], [4, -142, 52, 0.15], [66, -112, 40, 0.4]]) E.stamp(coin, cx + dx, cy + dy + bob * (1 + s / 60), s, a); c.globalAlpha = 1; }
      c.save(); c.translate(cx, cy + Math.sin(hop * Math.PI) * 5); c.rotate(tilt); E.stamp(cup, 0, 0, S * big); c.restore();
    },
  };
}

// بازی ۳: برج. بلوک از بغل میاد؛ بزن تا بیفته روی برج. هر چی بیرون بمونه بریده می‌شه
function towerGame(E, g) {
  const { c, amber } = E, shape = blockOf(g), BH = 40, W0 = 168, BASE = 3; let tower, live, chips, cam, streak, flash;
  const make = (x, w, i) => ({ x, w, i, p: shape(w, BH - 1, i).filter(([d]) => d).map(([d, col]) => [new Path2D(d), E.ink(col)]) });
  const yOf = (i) => FLOOR - (i + 1) * BH + cam, speed = () => 150 + Math.min(E.score, 45) * 4.6;
  const next = () => { const n = tower.length, top = tower[n - 1], s = n % 2 ? 1 : -1; live = Object.assign(make(s > 0 ? -top.w * 0.7 : E.W - top.w * 0.3, top.w, n), { s }); };
  const paint = (b, x, y) => { c.save(); c.translate(x, y); for (const [d, col] of b.p) { c.fillStyle = col; c.fill(d); } c.restore(); };
  function land() {
    const top = tower.at(-1), d = live.x - top.x, over = top.w - Math.abs(d), y = yOf(live.i);
    if (over < 5) { chips.push({ ...live, y, vy: 0, vx: Math.sign(d) * 40, a: 0, va: Math.sign(d) * 1.6 }); live = null; E.end(); return; }
    const exact = Math.abs(d) < 5; streak = exact ? streak + 1 : 0; let x = Math.max(live.x, top.x), w = over;
    if (exact) { w = Math.min(W0, top.w + (streak > 1 ? 8 : 0)); x = clampN(top.x - (w - top.w) / 2, 4, E.W - w - 4); flash = 1; buzz(18); for (const q of [0.1, 0.5, 0.9]) E.burst(x + w * q, y + BH, 4, [amber, '#fff']); }
    else { const left = d < 0; chips.push({ ...make(0, Math.abs(d), live.i), x: left ? live.x : top.x + top.w, y, vy: 0, vx: left ? -50 : 50, a: 0, va: left ? -2 : 2 }); }
    tower.push(make(x, w, live.i)); E.add(); next();
  }
  return {
    reset() { cam = streak = flash = 0; chips = []; live = null; tower = Array.from({ length: BASE }, (_, i) => make((E.W - W0) / 2, W0, i)); },
    press: () => { if (live && E.intro < 0.1) land(); },
    now: () => ({ live: live && { x: live.x, w: live.w, s: live.s }, top: { x: tower.at(-1).x, w: tower.at(-1).w }, floors: tower.length, intro: E.intro }),
    update(dt) {
      if (E.mode === 'idle') return; flash = Math.max(0, flash - dt * 3); if (E.mode === 'play' && !live && E.intro < 0.1) next();
      cam += (Math.max(0, (tower.length - 6) * BH) - cam) * Math.min(1, dt * 6);
      if (live) { live.x += live.s * speed() * dt; const lo = -live.w * 0.72, hi = E.W - live.w * 0.28; if (live.x < lo) { live.x = lo; live.s = 1; } if (live.x > hi) { live.x = hi; live.s = -1; } }
      chips = chips.filter((q) => { q.vy += 1300 * dt; q.y += q.vy * dt; q.x += q.vx * dt; q.a += q.va * dt; return q.y < H + 60; });
    },
    draw() {
      E.back(0, cam); E.road(0, cam); const e = E.intro * E.intro, off = [-16, 14, -4], bob = E.mode === 'idle' && !E.still() ? Math.sin(E.time * 3) * 5 : 0;
      tower.forEach((b, n) => { const y = yOf(b.i), hy = HERO + 4 - (n - 1) * BH + bob; if (y < H) paint(b, b.x + (e && n < BASE ? off[n] * e : 0), n < BASE ? y + (hy - y) * e : y); });
      if (flash) { const b = tower.at(-1); c.globalAlpha = flash * 0.55; c.fillStyle = '#fff'; E.rr(b.x, yOf(b.i), b.w, BH - 1, 5); c.fill(); c.globalAlpha = 1; }
      if (live) paint(live, live.x, yOf(live.i) - 6);
      for (const q of chips) { c.save(); c.translate(q.x + q.w / 2, q.y + BH / 2); c.rotate(q.a); paint(q, -q.w / 2, -BH / 2); c.restore(); }
    },
  };
}

// متن‌های هر نوع بازی. hint رو می‌شه توی data.js برای هر برند عوض کرد
const GAMES = {
  fly: { run: flyGame, icon: playerIcon, hint: 'بزن روی صفحه تا ماشین بپره.', rule: 'هر سکه یه امتیاز داره.', none: 'یه سکه بگیر تا بری توی جدول.' },
  catch: { run: catchGame, icon: () => `<img class="mg-bk" src="${asset('art/bucket.webp')}" alt="" draggable="false">`, hint: 'سطل رو بکش زیر سکه‌ها. بمب نگیر!', rule: 'هر سکه یه امتیاز داره.', none: 'یه سکه بگیر تا بری توی جدول.' },
  tower: { run: towerGame, icon: towerIcon, hint: 'بزن روی صفحه تا بلوک بیفته روی برج.', rule: 'هر طبقه یه امتیاز داره.', none: 'یه طبقه بساز تا بری توی جدول.' },
};
const kindOf = (g) => GAMES[g.type || 'fly'];
