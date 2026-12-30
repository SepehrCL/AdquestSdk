// حالت‌های خالی: وقتی یه بخش چیزی برای نشون دادن نداره. هر کدوم یه تصویر، یه تیتر، یه جمله و در صورت نیاز یه دکمه به قدم بعدی داره.
// تصویرها SVGان و فقط از رنگ‌های خود برند استفاده می‌کنن (رنگ‌ها توی css/empty.css)، پس برای برند تازه چیزی لازم ندارن.
const EMPTY_ART = (() => {
  const N = 'fill="url(#ea-n)"', A = 'fill="url(#ea-a)"';
  // نشان گوشه: اول یه حاشیه به رنگ صفحه، بعد خودش. ساعت یعنی «به‌زودی»، به‌علاوه یعنی «خودت می‌تونی اضافه کنی»
  const drop = (x, y, r, c, fill) => `<path d="M${x + r} ${y}a${r} ${r} 0 0 0-${2 * r} 0v${r - c}a${c} ${c} 0 0 0 ${c} ${c}h${r - c}a${r} ${r} 0 0 0 ${r}-${r}z" ${fill}/>`;
  const GLYPH = { clock: 'M0-7V0l5 3.500', plus: 'M-6.500 0h13M0-6.500v13' };
  const badge = (g, x = 42, y = 100) => `<g class="ea-b">${drop(x, y, 22, 9, 'fill="var(--night)"')}${drop(x, y, 17, 6, A)}<path transform="translate(${x} ${y})" d="${GLYPH[g]}" class="ea-g"/></g>`;
  // شیشه: جسم رنگی پشت، از توی جسم جلویی محو دیده می‌شه
  const glass = (k, shape, back) => `${back.replace('/>', ` ${A}/>`)}<clipPath id="ea-${k}">${shape}</clipPath>${shape.replace('/>', ` ${N}/>`)}<g clip-path="url(#ea-${k})">${back.replace('/>', ' class="ea-blur"/>')}</g>${shape.replace('/>', ' class="ea-rim"/>')}`;
  const solid = (shape, back) => `${back.replace('/>', ` ${A}/>`)}${shape.replace('/>', ` ${N}/>`)}`; // همون، بدون شیشه
  const TICKET = 'M-38-27h76a10 10 0 0 1 10 10v9a8 8 0 0 0 0 16v9a10 10 0 0 1-10 10h-76a10 10 0 0 1-10-10v-9a8 8 0 0 0 0-16v-9a10 10 0 0 1 10-10z';
  const GEM = 'M-14-13h28l10 12L0 21-24-1z', GEM_CUT = 'M-24-1h48M-8-1l8 22L8-1 4-13h-8z';
  const tick = (x, y) => `<circle cx="${x}" cy="${y}" r="7.500" class="ea-w"/><path d="M${x - 3.2} ${y + .2}l2.400 2.400 4.200-4.600" class="ea-c"/>`;
  return {
    quests: solid('<rect x="44" y="20" width="72" height="92" rx="16"/>', '<rect x="54" y="18" width="70" height="86" rx="15" transform="rotate(11 89 61)"/>') + `<rect x="62" y="11" width="36" height="18" rx="8" ${A}/><circle cx="80" cy="20" r="3" class="ea-w"/>` + [48, 67].map((y) => `<rect x="91" y="${y - 6}" width="12" height="12" rx="4" class="ea-o"/><path d="M80 ${y}H58" class="ea-l"/>`).join('') + '<rect x="91" y="80" width="12" height="12" rx="4" class="ea-o"/><path d="M80 86h-6" class="ea-l"/>' + badge('clock'),
    raffles: `<path d="M44 66h72v32a14 14 0 0 1-14 14H58a14 14 0 0 1-14-14z" ${N}/><rect x="36" y="50" width="88" height="24" rx="10" ${A}/><path d="M50 62h60" class="ea-h"/><clipPath id="ea-slot"><path d="M0-30h160v92H0z"/></clipPath><g clip-path="url(#ea-slot)"><g transform="translate(67 40) rotate(-102) scale(.56)"><path d="${TICKET}" class="ea-m"/></g><g transform="translate(91 37) rotate(-78) scale(.64)"><path d="${TICKET}" ${N}/><path d="M20-14v28" class="ea-x" stroke-dasharray=".1 9"/><path d="M4-8v16M-9-8v16" class="ea-x"/></g></g><g transform="translate(86 93) rotate(-8) scale(.36)"><path d="${TICKET}" class="ea-w"/><path d="M14-14v28" class="ea-c" stroke-dasharray=".1 9"/></g>` + badge('clock', 40, 100),
    shop: `<path d="M46 40h68v58a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14z" ${N}/>` + [0, 1, 2, 3].map((n) => `<path d="M${47 + 16.500 * n} 17h16.500L${58 + 22 * n} 44a11 11 0 0 1-22 0z" class="${n % 2 ? 'ea-m' : 'ea-m2'}"/>`).join('') + `<path transform="translate(85 84) scale(.82)" d="${GEM}" class="ea-w"/><path transform="translate(85 84) scale(.82)" d="${GEM_CUT}" class="ea-t"/>` + badge('clock', 40, 100),
    tickets: `<g transform="translate(80 60) scale(1.060)">` + glass('tickets', `<path d="${TICKET}" transform="translate(4 10) rotate(8)"/>`, `<path d="${TICKET}" transform="translate(-4 -16) rotate(-13)"/>`) + '<g transform="translate(4 10) rotate(8)"><path d="M24-14v28" class="ea-p"/><path d="M10-6h-34M10 8H-8" class="ea-l"/></g></g>' + badge('plus', 40, 98),
    gem: solid('<path d="M52 42h56a8 8 0 0 1 8 7.400l3.600 50a12 12 0 0 1-12 12.600h-55.200a12 12 0 0 1-12-12.600l3.600-50a8 8 0 0 1 8-7.400z"/>', '<path d="M62 30h52a8 8 0 0 1 8 7.400l3.600 50a12 12 0 0 1-12 12.600h-51.200a12 12 0 0 1-12-12.600l3.600-50a8 8 0 0 1 8-7.400z" transform="rotate(7 92 66)"/>') + '<path d="M64 54V36a16 16 0 0 1 32 0v18" class="ea-k"/>' + `<path transform="translate(82 80)" d="${GEM}" class="ea-w"/><path transform="translate(82 80)" d="${GEM_CUT}" class="ea-t"/>` + badge('plus', 38, 100),
    results: '<path d="M54 30H40v8a18 18 0 0 0 18 18M106 30h14v8a18 18 0 0 1-18 18" class="ea-k2"/>' + `<path d="M73 74h14v20H73z" ${N}/><rect x="52" y="92" width="56" height="20" rx="8" ${A}/><path d="M50 22a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v28a30 30 0 0 1-60 0z" ${N}/><path d="M50 22a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v5H50z" ${A}/>` + `<g transform="translate(80 51) rotate(-8) scale(.42)"><path d="${TICKET}" class="ea-w"/><path d="M14-14v28" class="ea-c" stroke-dasharray=".1 9"/></g>` + badge('clock', 40, 98),
    done: glass('done', '<rect x="38" y="44" width="86" height="68" rx="16"/>', '<rect x="50" y="20" width="76" height="60" rx="14" transform="rotate(-7 88 50)"/>') + tick(106, 64) + tick(106, 90) + '<path d="M90 64H58M90 90H74" class="ea-l"/>' + badge('plus', 38, 102),
    mine: `<path d="M46 60h68v38a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14z" ${N}/><path d="M73 60h14v52H73z" ${A}/><path d="M80 38C74 16 46 10 45 24c-1 11 17 15 35 14zM80 38c6-22 34-28 35-14 1 11-17 15-35 14z" class="ea-k2"/><rect x="38" y="38" width="84" height="26" rx="9" ${A}/><path d="M73 38h14v26H73z" class="ea-m"/>` + badge('plus', 40, 100),
  };
})();
const emptyArt = (k) => `<svg class="ea" viewBox="0 0 160 126" width="160" height="126" aria-hidden="true"><defs><linearGradient id="ea-n" x1="0" y1="0" x2="1" y2="1"><stop class="ea-n1"/><stop offset="1" class="ea-n2"/></linearGradient><linearGradient id="ea-a" x1="0" y1="0" x2="1" y2="1"><stop class="ea-a1"/><stop offset="1" class="ea-a2"/></linearGradient></defs>${EMPTY_ART[k]}</svg>`;

// متن‌ها. go: [نوشته‌ی دکمه، کاری که می‌کنه]؛ دکمه فقط وقتی میاد که مقصدش خودش خالی نباشه
const hasQuests = () => questsNow().length > 0, hasRaffles = () => raffleList().some((r) => !isPast(r)), hasTickets = () => DATA.raffles.some((r) => !isPast(r) && Store.chancesOf(r).length);
const TO_QUESTS = () => hasQuests() && ['برو سراغ مأموریت‌ها', 'tab:/'];
const EMPTY = {
  quests: () => ({ t: 'الان مأموریتی نداریم', p: 'مأموریت تازه که بیاد، همین‌جا می‌بینیش.', go: hasRaffles() && ['دیدن قرعه‌کشی‌ها', 'tab:/prizes'] }),
  raffles: () => ({ t: 'الان قرعه‌کشی نداریم', p: `قرعه‌کشی بعدی همین‌جا میاد.${hasQuests() ? ' تا اون موقع توکن جمع کن.' : ''}`, go: TO_QUESTS() }),
  shop: () => ({ t: 'فروشگاه جم فعلاً خالیه', p: `جایزه‌ی تازه که بیاد، می‌تونی با جم بخریش.${hasQuests() ? ' تا اون موقع جم جمع کن.' : ''}`, go: TO_QUESTS() }),
  done: () => ({ t: 'هنوز مأموریتی انجام ندادی', p: 'هر مأموریتی که انجام بدی، همین‌جا می‌مونه.', go: TO_QUESTS() }),
  mine: () => ({ t: 'هنوز جایزه‌ای نداری', p: 'بلیت‌ها، جایزه‌ها و نتیجه‌ی قرعه‌کشی‌هات همین‌جا میان.', go: hasRaffles() ? ['دیدن قرعه‌کشی‌ها', 'tab:/prizes'] : TO_QUESTS() }),
  tickets: () => (hasRaffles() ? { t: 'هنوز بلیتی نداری', p: 'با توکن‌هات بلیت بخر و توی قرعه‌کشی شرکت کن.', go: ['دیدن قرعه‌کشی‌ها', 'tab:/prizes'] } : { t: 'هنوز بلیتی نداری', p: 'الان قرعه‌کشی نداریم. قرعه‌کشی بعدی که بیاد، می‌تونی بلیت بخری.' }),
  gem: () => ({ t: 'هنوز با جم جایزه‌ای نخریدی', p: 'هر چی از فروشگاه جم بخری، کدش همین‌جا می‌مونه.', go: shopList().length > 0 && ['برو به فروشگاه جم', 'tab:/prizes/gem'] }),
  results: () => ({ t: 'هنوز نتیجه‌ای نداری', ...(hasTickets() ? { p: 'قرعه‌کشی که تموم بشه، نتیجه‌ی بلیت‌هات همین‌جا میاد.', go: ['دیدن بلیت‌های من', 'mine:raffles'] } : { p: 'توی هر قرعه‌کشی شرکت کنی، نتیجه‌ش همین‌جا میاد.', go: hasRaffles() && ['دیدن قرعه‌کشی‌ها', 'tab:/prizes'] }) }),
};
// solo: تنها چیز صفحه‌ست، پس وسط جای خالی می‌شینه
const emptyBox = (k, solo = true) => { const { t, p, go } = EMPTY[k](); return `<section class="none ${solo ? 'solo' : ''}" data-empty="${k}">${emptyArt(k)}<b>${t}</b><p>${p}</p>${go ? btn(go[0], go[1]) : ''}</section>`; };
