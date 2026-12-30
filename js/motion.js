// حرکت‌ها. اگه کاربر «کاهش حرکت» رو روشن کرده باشه، همه خاموش می‌شن.
let appK = 1; // پیش‌نمایش آیپد و دسکتاپ توی پنجره‌ی کوچیک، کل صفحه رو با این ضریب کوچیک می‌کنه؛ اندازه‌هایی که از صفحه خونده می‌شن باید بهش تقسیم بشن
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? Math.min(ms, 60) : ms));
const buzz = (p) => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p); } catch { /* پشتیبانی نمی‌شه */ } };
const SPRING = 'cubic-bezier(.34,1.56,.64,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
const move = (el, frames, opt) => (el && !calm.matches ? el.animate(frames, { easing: OUT, duration: 400, ...opt }) : null);

const pop = (el) => move(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 360, easing: SPRING });
const shake = (el) => move(el, [0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 420, easing: 'ease-out' });

// کارت بزرگ خودش باز می‌شه و صفحه رو پر می‌کنه؛ با برگشتن هم جمع می‌شه سر جاش
function grow(el, r, close) {
  const b = el.getBoundingClientRect(), k = r.width / b.width, small = { transform: `translate(${r.left - b.left}px,${r.top - b.top}px) scale(${k})`, clipPath: `inset(0 0 ${Math.max(0, b.height - r.height / k)}px 0 round 27px)` }, full = { transform: 'none', clipPath: 'inset(0 0 0px 0 round 0px)' };
  el.style.transformOrigin = '0 0';
  return close ? move(el, [{ ...full, opacity: 1 }, { opacity: 1, offset: 0.6 }, { ...small, opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }) : move(el, [{ ...small, opacity: 0 }, { opacity: 1, offset: 0.22 }, { ...full, opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.3,1.08,.4,1)' });
}

function countUp(el, from, to, ms = 900) {
  if (!el) return;
  if (calm.matches || from === to) { el.textContent = fa(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / ms), e = 1 - (1 - p) ** 4;
    el.textContent = fa(Math.round(from + (to - from) * e));
    if (p < 1 && el.isConnected) requestAnimationFrame(step); else el.textContent = fa(to);
  };
  requestAnimationFrame(step);
}

// کاغذرنگی روی یه بوم جدا
function confetti({ x = 0.5, y = 0.35, n = 90, spread = 1 } = {}) {
  if (calm.matches) return;
  const app = $('#app'), c = document.createElement('canvas'), w = app.clientWidth, h = app.clientHeight, d = Math.min(2, devicePixelRatio || 1);
  c.className = 'fx'; c.width = w * d; c.height = h * d; app.append(c);
  const g = c.getContext('2d'); g.scale(d, d);
  const css = getComputedStyle(document.documentElement), col = [...['amber', 'cream', 'soft', 'deep'].map((k) => css.getPropertyValue('--' + k).trim()), '#FFDC85'];
  const P = Array.from({ length: n }, (_, i) => {
    const a = Math.random() * Math.PI * 2, v = (4 + Math.random() * 11) * spread;
    return { x: w * x, y: h * y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6 * spread, s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: col[i % col.length], o: i % 5 === 0 };
  });
  let last = performance.now(), life = 0;
  const step = (t) => {
    const k = Math.min(2.5, (t - last) / 16.7); last = t; life += k;
    g.clearRect(0, 0, w, h);
    for (const p of P) {
      p.vx *= 0.975 ** k; p.vy = p.vy * 0.985 ** k + 0.28 * k; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, Math.min(1, (150 - life) / 40)); g.fillStyle = p.c;
      if (p.o) { g.beginPath(); g.arc(0, 0, p.s / 2, 0, 7); g.fill(); } else g.fillRect(-p.s / 3, -p.s / 2, p.s / 1.5, p.s * Math.abs(Math.cos(p.r * 1.7)) + 2);
      g.restore();
    }
    if (life < 150 && c.isConnected) requestAnimationFrame(step); else c.remove();
  };
  requestAnimationFrame(step);
}

// سکه‌ها از یه جا به جای دیگه پرواز می‌کنن
function fly(from, to, icon, n = 7) {
  if (calm.matches || !from || !to) return Promise.resolve();
  const app = $('#app').getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const [x0, y0, x1, y1] = [a.left + a.width / 2 - app.left, a.top + a.height / 2 - app.top, b.left + b.width / 2 - app.left, b.top + b.height / 2 - app.top].map((v) => v / appK);
  return Promise.all(Array.from({ length: n }, (_, i) => {
    const e = document.createElement('span'); e.className = 'flyer'; e.innerHTML = icon; $('#app').append(e);
    const mx = x0 + (Math.random() - 0.5) * 150, my = y0 + 30 + Math.random() * 60;
    return e.animate([
      { transform: `translate(${x0}px,${y0}px) scale(.3)`, opacity: 0 },
      { transform: `translate(${mx}px,${my}px) scale(1.15)`, opacity: 1, offset: 0.35, easing: 'cubic-bezier(.6,0,.9,.4)' },
      { transform: `translate(${x1}px,${y1}px) scale(.7)`, opacity: 1 },
    ], { duration: 850, delay: i * 55, fill: 'both', easing: OUT }).finished.catch(() => {}).then(() => e.remove());
  }));
}
