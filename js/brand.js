// برندها. هر برند یه پوشه توی brands داره: data.js برای متن و رنگ، art برای استیکرها، media برای ویدیو و عکس جایزه.
// برند تازه: پوشه‌ش رو بساز، data.js رو توی index.html اضافه کن. قالب صفحه‌ها برای همه یکیه.
const BRANDS = {};
let DATA;
const asset = (p, id = DATA.id) => (/^(https?:|data:|\/)/.test(p) ? p : `brands/${id}/${p}`);
const questIcon = () => DATA.questIcon || 'clap';

// برند فعلی: اول از آدرس (?brand=tapsi)، بعد آخرین انتخاب، بعد اولین برند
function useBrand(id) {
  const ids = Object.keys(BRANDS); ids.forEach((k) => { BRANDS[k].id = k; });
  let last; try { last = localStorage.getItem('adquest-brand'); } catch { /* حالت خصوصی مرورگر */ }
  const q = new URLSearchParams(location.search), pick = [id, q.get('brand'), last].find((k) => BRANDS[k]) || ids[0];
  DATA = BRANDS[pick]; try { localStorage.setItem('adquest-brand', pick); } catch { /* مهم نیست */ }
  if (id && q.has('brand')) { q.set('brand', pick); history.replaceState(history.state, '', `?${q}${location.hash}`); }
}
