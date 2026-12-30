// پنل ادمین: فقط برای نسخه‌ی نمایشی (demo: true). یه دکمه‌ی کوچیک گوشه‌ی سه تا صفحه‌ی اصلی، مثل دکمه‌ی پشتیبانی سایت‌ها؛
// با زدنش انتخاب برند، جای منو، روشن و خاموش کردن فروشگاه جم، «ریست همه‌چیز» و ابزارهای نمایش باز می‌شن. توی نسخه‌ی واقعی اصلاً ساخته نمی‌شه
const PAINTS = [null, { main: '#2456E6', deep: '#14236B', soft: '#A9C1FF' }, { main: '#0B8A5F', deep: '#0B3F32', soft: '#A5E3C8' }, { main: '#FFC21A', deep: '#6A4300', soft: '#FFE7A3' }];
const adminButton = () => (DATA.demo ? `<button type="button" class="adm-b" data-act="admin" aria-label="پنل ادمین" aria-haspopup="dialog">${icon('tune', 20)}</button>` : '');
const shopSwitch = () => (DATA.shop.length ? `<button type="button" class="sw" role="switch" aria-checked="${shopOn()}" data-act="demo:shop">${gemIcon(20)}فروشگاه جم<i aria-hidden="true"></i></button>` : '');
// «حالت خالی»: هر کلید یه بخش رو خالی نشون می‌ده؛ صفحه همون لحظه پشت پنل عوض می‌شه. چیزی از حساب پاک نمی‌شه
const OFFS = [['مأموریت‌ها', [['quests', 'مأموریت‌ها'], ['busy', 'مأموریت‌های در حال انجام']]], ['جوایز', [['raffles', 'قرعه‌کشی‌ها'], ['over', 'قرعه‌کشی‌های انجام‌شده'], ['shop', 'جایزه‌های فروشگاه جم']]], ['تاریخچه', [['done', 'مأموریت‌های انجام‌شده'], ['tickets', 'بلیت‌های من'], ['gem', 'جوایز جم'], ['results', 'نتایج قرعه‌کشی‌های من']]]];
const offKeys = OFFS.flatMap(([, xs]) => xs.map(([k]) => k)), allOff = () => offKeys.every(isOff);
const emptyTools = () => `<details class="demo" ${offKeys.some(isOff) ? 'open' : ''}><summary>دیدن حالت خالی</summary><div class="emp"><p>هر کدوم رو خاموش کنی، خالی می‌شه.</p>${OFFS.map(([t, xs]) => `<small>${t}</small>${xs.filter(([k]) => shopOn() || !['shop', 'gem'].includes(k)).map(([k, l]) => `<button type="button" class="sw" role="switch" aria-checked="${!isOff(k)}" data-act="demo:off-${k}" data-off="${k}">${l}<i aria-hidden="true"></i></button>`).join('')}`).join('')}${btn(allOff() ? 'همه رو روشن کن' : 'همه رو خاموش کن', 'demo:off-all', 'soft')}</div></details>`;
const adminPanel = () => sheet(`<h2 class="h2">پنل ادمین</h2><p class="adm-p">جزو برنامه نیست، فقط برای تسته.</p><div class="tools">${brandSeg()}${sizeSeg()}${wide() ? '' : `<div class="mseg" role="group" aria-label="جای منو">${[['bottom', 'منو پایین'], ['top', 'منو بالا']].map(([k, t]) => `<button type="button" data-act="menu:${k}" aria-pressed="${menuAt() === k}">${menuIcon(k)}${t}</button>`).join('')}</div>`}${shopSwitch()}<button type="button" class="reset" data-act="reset">${icon('again', 18, 2.4)}ریست همه‌چیز</button></div>${emptyTools()}<details class="demo"><summary>ابزارهای بیشتر</summary><div>${btn('رنگ یه برند دیگه', 'demo:color', 'soft')}${btn(shopOn() ? '۵۰۰ توکن و جم بده' : '۵۰۰ توکن بده', 'demo:rich', 'soft')}${btn('صفحه‌ی برنده شدن', 'demo:win', 'soft')}${btn('برو به فردا', 'demo:day', 'soft')}</div></details>`, { label: 'پنل ادمین', cls: 'adm' });
let shopWait = 0;
function demoAct(a, b) {
  const s = Store.s;
  if (a === 'day') { const n = Store.streak(); s.daily.last = s.daily.last ? dayKey(1, `${s.daily.last}T12:00`) : dayKey(1); Store.save(); render(); toast(Store.streak() < n ? 'فردا شد! یه روز جا افتاد و از روز اول شروع شد' : 'فردا شد! روز تازه باز شد'); }
  if (a === 'rich') { s.tokens += 500; if (shopOn()) s.gems += 500; Store.save(); render(); }
  if (a === 'shop') { // کلید اول حرکتش رو نشون می‌ده، بعد پنل بسته می‌شه و صفحه با حالت تازه میاد
    s.noShop = shopOn(); Store.save(); buzz(10); b.setAttribute('aria-checked', shopOn()); clearTimeout(shopWait);
    shopWait = setTimeout(() => { if (mineBy === 'gem') mineBy = 'all'; if (here() === '/prizes/gem') setPath('/prizes'); render(); toast(shopOn() ? 'فروشگاه جم روشن شد' : 'فروشگاه جم خاموش شد'); }, 320);
  }
  if (a.startsWith('off-')) { // پنل باز می‌مونه که چند تا کلید رو پشت هم بزنه
    const k = a.slice(4), to = !allOff(), off = { ...s.off }; if (k === 'all') offKeys.forEach((x) => { off[x] = to; }); else off[k] = !off[k];
    s.off = off; Store.save(); buzz(10); const w = b.closest('.demo'); $$('[data-off]', w).forEach((x) => x.setAttribute('aria-checked', !isOff(x.dataset.off))); $('.btn', w).textContent = allOff() ? 'همه رو روشن کن' : 'همه رو خاموش کن';
    view(match(here()), here()); layer();
  }
  if (a === 'win') { Store.demoWin(); go('/won'); }
  if (a === 'color') { const at = PAINTS.findIndex((b) => b?.main === s.theme?.main); s.theme = PAINTS[(at + 1) % PAINTS.length]; Store.save(); paint(s.theme || DATA.theme); toast(s.theme ? 'رنگ برند عوض شد' : `برگشت به رنگ ${DATA.name}`); }
}
