// پنل ادمین: فقط برای نسخه‌ی نمایشی (demo: true). یه دکمه‌ی کوچیک گوشه‌ی سه تا صفحه‌ی اصلی، مثل دکمه‌ی پشتیبانی سایت‌ها؛
// با زدنش انتخاب برند، جای منو، «ریست همه‌چیز» و ابزارهای نمایش باز می‌شن. توی نسخه‌ی واقعی اصلاً ساخته نمی‌شه
const PAINTS = [null, { main: '#2456E6', deep: '#14236B', soft: '#A9C1FF' }, { main: '#0B8A5F', deep: '#0B3F32', soft: '#A5E3C8' }, { main: '#FFC21A', deep: '#6A4300', soft: '#FFE7A3' }];
const adminButton = () => (DATA.demo ? `<button type="button" class="adm-b" data-act="admin" aria-label="پنل ادمین" aria-haspopup="dialog">${icon('tune', 20)}</button>` : '');
const adminPanel = () => sheet(`<h2 class="h2">پنل ادمین</h2><p class="adm-p">جزو برنامه نیست، فقط برای تسته.</p><div class="tools">${brandSeg()}<div class="mseg" role="group" aria-label="جای منو">${[['bottom', 'منو پایین'], ['top', 'منو بالا']].map(([k, t]) => `<button type="button" data-act="menu:${k}" aria-pressed="${menuAt() === k}">${menuIcon(k)}${t}</button>`).join('')}</div><button type="button" class="reset" data-act="reset">${icon('again', 18, 2.4)}ریست همه‌چیز</button></div><details class="demo"><summary>ابزارهای بیشتر</summary><div>${btn('رنگ یه برند دیگه', 'demo:color', 'soft')}${btn('۵۰۰ توکن و جم بده', 'demo:rich', 'soft')}${btn('صفحه‌ی برنده شدن', 'demo:win', 'soft')}${btn('برو به فردا', 'demo:day', 'soft')}</div></details>`, { label: 'پنل ادمین', cls: 'adm' });
function demoAct(a) {
  const s = Store.s;
  if (a === 'day') { const n = Store.streak(); s.daily.last = s.daily.last ? dayKey(1, `${s.daily.last}T12:00`) : dayKey(1); Store.save(); render(); toast(Store.streak() < n ? 'فردا شد! یه روز جا افتاد و از روز اول شروع شد' : 'فردا شد! روز تازه باز شد'); }
  if (a === 'rich') { s.tokens += 500; s.gems += 500; Store.save(); render(); }
  if (a === 'win') { Store.demoWin(); go('/won'); }
  if (a === 'color') { const at = PAINTS.findIndex((b) => b?.main === s.theme?.main); s.theme = PAINTS[(at + 1) % PAINTS.length]; Store.save(); paint(s.theme || DATA.theme); toast(s.theme ? 'رنگ برند عوض شد' : `برگشت به رنگ ${DATA.name}`); }
}
