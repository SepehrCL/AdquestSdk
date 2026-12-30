// صفحه‌ی مأموریت‌ها و مسیر انجام هر مأموریت
const Screens = {};
const gain = (q, k) => (payOf(q)[k] || 0) + (q.type === 'daily' && Store.s.done[q.id] ? 6 * (payOf(q.day)[k] || 0) : 0); // هفت روز که کامل شد، جایزه‌ی بزرگ با جمع روزهای قبلش
// جایزه‌ی هر مأموریت آزاده: فقط توکن، فقط جم، هر دو، یا یه جایزه‌ی مستقیم (prize توی data.js). هر جا که جایزه نشون داده می‌شه از همین‌ها میاد
const paysOf = (q) => [['tokens', 'توکن', tokenIcon, 'برای قرعه‌کشی'], ['gems', 'جم', gemIcon, 'برای فروشگاه جم']].map(([k, unit, ic, use]) => ({ n: gain(q, k), unit, ic, use })).filter((x) => x.n);
const payWords = (q) => [...paysOf(q).map((x) => `${fa(x.n)} ${x.unit}`), q.prize && giftName(q)].filter(Boolean).join(' و ');
const giftBox = (cls = '') => `<span class="gift ${cls}">${img(DATA.art.prize || DATA.art.win)}</span>`; // جایزه‌ی قطعی توی مأموریت‌ها همیشه یه هدیه‌ست با اسم کوتاهش؛ عکس خودش توی «جوایز من» میاد
const giftName = (q) => (!Store.s.done[q.id] && q.prize.short) || q.prize.title; // قبلش اسم کوتاه («اشتراک رایگان»)، بعد از گرفتن اسم کامل («یک روز اشتراک رایگان»)
const giftHad = (q) => (q.prize && Store.s.done[q.id] ? Store.s.owned.find((o) => o.id === q.prize.id) : null); // جایزه‌ای که از این مأموریت گرفته
const giftCode = (q) => { const o = giftHad(q); return o && !expired(o) ? codeOf(o) : ''; };
const payMark = (q, s) => (q.prize ? giftBox() : (paysOf(q)[0]?.ic || tokenIcon)(s)); // یه شکل برای کل جایزه: هدیه، توکن یا جم
const payBits = (q, s = 18, unit = false) => paysOf(q).map((x) => `<span>${x.ic(s)}${plus(x.n)}${unit ? ` ${x.unit}` : `<span class="sr"> ${x.unit}</span>`}</span>`).join('') + (q.prize ? `<span>${giftBox('gift-s')}${giftName(q)}</span>` : '');
const rewardChips = (q) => {
  const got = Store.s.done[q.id], xs = paysOf(q).map((x) => [x.ic(28), `${plus(x.n)} ${x.unit}`, got ? 'گرفتی' : x.use]), o = giftHad(q); if (q.prize) xs.push([wide() ? giftBox() : giftIcon(28), giftName(q), o ? (expired(o) ? `کدش ${codeUntil(o)} منقضی شد` : prizeNote(o)) : got ? 'گرفتی' : 'جایزه‌ی قطعی، بدون قرعه‌کشی']);
  return `<div class="pays ${xs.length === 1 ? 'one' : ''}">${xs.map(([ic, t, d]) => `<div>${ic}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}</div>${giftCode(q)}`; // کد جایزه بعد از تموم شدن هم همین‌جا می‌مونه
};
const ORD = ['', 'اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم', 'هفتم'];
const WEEK = [1, 2, 3, 4, 5, 6, 7];
const profileSteps = () => [['photo', 'عکس پروفایل'], ['name', 'اسم و سال تولد'], ['genres', DATA.quests.find((q) => q.type === 'profile')?.pick.label]];
const profileDone = () => profileSteps().filter(([k]) => Store.s.profile[k]).length;

function questMeta(q) {
  const s = Store.s;
  if (s.done[q.id]) return tags([['check', `${faDay(s.done[q.id])} انجام شد`]]);
  if (q.type === 'video') return tags([['clock', `${fa(q.video.seconds)} ثانیه`], ['ask', `${fa(q.quiz.length)} سؤال`]]);
  if (q.type === 'quiz') return `کوییز، ${fa(q.quiz.length)} سؤال`;
  if (q.type === 'profile') return `${fa(profileDone())} از ۳ قدم انجام شده`;
  if (q.type === 'survey') { const n = (s.survey[q.id]?.a || []).filter((x) => x >= 0).length; return n ? `${fa(n)} از ${fa(q.questions.length)} سؤال جواب دادی` : `نظرسنجی، ${fa(q.questions.length)} سؤال`; }
  if (q.type === 'daily') return `<span class="wb"><span aria-hidden="true">${WEEK.map((d) => `<i class="${d <= Store.streak() ? 'on' : ''}"></i>`).join('')}</span>${Store.dailyReady() ? `${fa(Store.streak())} از ۷ روز` : 'فردا بیا'}</span>`;
  return 'برای هر دوست تازه';
}

// مأموریت‌های تموم‌شده، تازه‌ترین اول؛ هم ته صفحه‌ی مأموریت‌ها میان هم توی تاریخچه
const doneQuests = () => { const at = Store.s.done; return isOff('done') ? [] : DATA.quests.filter((q) => at[q.id]).sort((a, b) => at[b.id] - at[a.id]); };
// یه ردیف مأموریت؛ توی خونه و تاریخچه یه‌جوره. کم‌رنگ با تیک: «روزانه»‌ای که امروز ثبت شده، و تموم‌شده‌های ته صفحه‌ی مأموریت‌ها
function questRow(q, i, faded) {
  const ok = faded || (!Store.isOpen(q) && !Store.s.done[q.id]);
  return `<button type="button" class="row ${ok ? 'is-done' : ''}" data-act="go:/q/${q.id}" data-quest="${q.id}" style="--i:${i}"><span class="tile c-${q.color}">${sticker(q.art)}</span><span class="row-t"><b>${q.title}</b><small>${faded ? `${faDay(Store.s.done[q.id])} انجام شد` : questMeta(q)}</small></span>${ok ? `<span class="tick" aria-hidden="true">${icon('check', 18, 3)}</span>` : `<span class="row-p ${q.prize ? 'is-gift' : ''}" aria-label="${payWords(q)}">${q.prize ? `<span>${giftIcon(17)}<small>${giftName(q)}</small></span>` : ''}${paysOf(q).map((x) => `<span>${x.ic(17)}${plus(x.n)}</span>`).join('')}</span>`}</button>`;
}

// فیلتر مأموریت‌ها: هر کدوم یه برچسبه بالای لیست. برای فیلتر تازه، همین‌جا یه خط اضافه کن
const begun = (q) => (q.type === 'profile' ? profileDone() > 0 : q.type === 'daily' ? Store.streak() > 0 : q.type === 'survey' && (Store.s.survey[q.id]?.a || []).some((x) => x >= 0));
const FILTERS = { busy: { label: 'در حال انجام', has: (q) => !isOff('busy') && begun(q), none: 'الان مأموریت نیمه‌کاره‌ای نداری.' } };
let filter = null;
const questList = (list) => { const f = FILTERS[filter], xs = f ? list.filter(f.has) : list; return xs.length ? xs.map((q, i) => questRow(q, i + 3)).join('') : `<section class="few-b" data-empty="${filter}"><p>${f.none}</p>${btn('دیدن همه‌ی مأموریت‌ها', `filter:${filter}`, 'text')}</section>`; };
const filterBar = () => `<div class="fls" role="group" aria-label="فیلتر مأموریت‌ها">${Object.entries(FILTERS).map(([k, f]) => `<button type="button" class="fl" data-act="filter:${k}" aria-pressed="${filter === k}"><span>${icon('check', 14, 3)}${f.label}</span></button>`).join('')}</div>`;

Screens.home = () => {
  const s = Store.s, quests = questsNow(), open = quests.filter((q) => Store.isOpen(q)), rest = quests.filter((q) => !Store.isOpen(q) && !s.done[q.id]), past = doneQuests();
  const hero = open.find((q) => q.type === 'video') || open[0];
  const list = [...open.filter((q) => q !== hero), ...rest];
  const big = mainRaffle(), idle = !quests.length; // idle: هیچ مأموریتی تعریف نشده
  return {
    tab: 'home', title: 'مأموریت‌ها',
    act: { filter: (k) => { filter = filter === k ? null : k; buzz(8); $$('.fl', cur.el).forEach((x) => x.setAttribute('aria-pressed', x.dataset.act === `filter:${filter}`)); const rows = $('.q-rows', cur.el); rows.innerHTML = questList(list); $$('.row', rows).forEach((r) => { r.style.animation = 'none'; }); move(rows, [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); } },
    html: `${header()}<main class="home">
      ${idle ? emptyBox('quests', !past.length && !DATA.games?.length) : hero ? `<button type="button" class="hero c-${hero.color}" data-act="go:/q/${hero.id}" data-quest="${hero.id}" style="--i:0">${beam('b-hero')}<span class="hero-art art-${hero.art}">${sticker(hero.art)}</span><span class="chip">${timeLeft(hero.until)}</span>
        <span class="hero-b"><span class="h1" role="heading" aria-level="1">${hero.title}</span><span class="hero-r"><span><span class="hero-m">${questMeta(hero)}</span><span class="hero-p">${payBits(hero, 18, true)}</span></span><span class="hero-go">شروع کن</span></span></span></button>`
        : `<section class="hero c-main all-done" style="--i:0">${beam('b-hero')}<span class="hero-art art-coin">${sticker(DATA.art.win)}</span><span class="hero-b"><h1 class="h1">همه رو انجام دادی!</h1><span class="hero-m">مأموریت تازه که بیاد، همین‌جا می‌بینیش.</span></span></section>`}
      ${big && !idle ? `<button type="button" class="strip" data-act="go:/prizes" style="--i:1">${img(DATA.art.strip)}<b>توکن جمع کن و بلیت بخر</b>${icon('left', 20)}</button>` : ''}
      ${list.length ? `<div class="q-h"><h2 class="h2" style="--i:2">مأموریت‌ها</h2>${filterBar()}</div><div class="rows q-rows">${questList(list)}</div>` : ''}
      ${gamesList(list.length + 3)}
      ${past.length ? `<section class="past" style="--i:${list.length + 3}">${countH2('مأموریت‌های انجام‌شده', past.length)}<div class="rows">${past.map((q, i) => questRow(q, list.length + i + 4, true)).join('')}</div></section>` : ''}</main>`,
  };
};

// هفت روز توی یه خط: گرفته‌ها تیک، امروز سکه، بقیه قفل، و آخر خط هدیه‌ی بزرگ روز هفتم. c روزهای ثبت‌شده، t روزی که الان بازه
const payText = (x) => { const p = payOf(x); return [p?.tokens && `${fa(p.tokens)} توکن`, p?.gems && `${fa(p.gems)} جم`].filter(Boolean).join(' و '); };
const weekHtml = (q, c, t) => `<ol class="wk" aria-label="هفت روز" style="--p:${Math.max(0, Math.max(c, t) - 1) / 6}">${WEEK.map((d) => {
  const st = d <= c ? 'on' : d === t ? 'now' : '', mark = st === 'on' ? icon('check', 18, 3.500) : st ? '' : icon('lock', d === 7 ? 18 : 15, 2.400);
  return `<li class="${st} ${d === 7 ? 'wk-7' : ''}" data-d="${d}">${d === 7 ? `${img(DATA.art.prize || DATA.art.win)}${mark ? `<span class="wk-o">${mark}</span>` : ''}` : `<span class="wk-o">${st === 'now' ? tokenIcon(34) : mark}</span>`}<small>${d === 7 ? 'روز ۷' : fa(d)}<span class="sr"> ${st === 'on' ? 'گرفتی' : st ? 'امروز' : 'قفل'}</span></small>${d === 7 ? `<b>${payOf(q).tokens ? `<span>${tokenIcon(17)}${fa(payOf(q).tokens)}<span class="sr"> توکن</span></span>` : ''}${payOf(q).gems ? `<span>${gemIcon(17)}${fa(q.gems)}<span class="sr"> جم</span></span>` : ''}${q.prize ? `<span>${giftName(q)}</span>` : ''}</b>` : ''}</li>`;
}).join('')}</ol>`;

const steps = (xs) => `<ol class="steps">${xs.map(([ok, t, sub, act], i) => `<li class="${ok ? 'ok' : ''}">${act ? `<button type="button" data-act="${act}">` : '<div>'}<span class="n">${ok ? icon('check', 17, 3) : fa(i + 1)}</span><span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span>${act ? `<i class="grow"></i>${icon('left', 18)}</button>` : '</div>'}</li>`).join('')}</ol>`;

// قالب پاپ‌آپ هر مأموریت، هم‌شکل پاپ‌آپ جایزه‌ها. نوشته‌ها وسط؛ جایزه‌ها و قدم‌ها توی کادر هم‌عرض عکس، که دو طرف صفحه هم‌وزن بمونه
// مشخصات: آیکون + کوتاه‌ترین متن. بقیه‌ی جمله فقط برای صفحه‌خوان‌هاست
const more = (t) => `<span class="sr"> ${t}</span>`;
const questStage = (color, art) => `<div class="stage c-${color}">${beam()}<div class="stage-art">${art}</div></div>`; // روی آیپد و دسکتاپ بیرون از متن میاد: یه نیمه‌ی پنجره عکسه، یه نیمه‌ش نوشته
const questPop = ({ color, stage, kind, title, desc, body, foot }) => `${wide() ? questStage(color, stage) : ''}<div class="pop-in">${wide() ? '' : questStage(color, stage)}
    <h2 class="h1">${title}</h2>${kind.length ? `<p class="kind">${tags(kind, 18)}</p>` : ''}<p class="desc">${desc}</p>${body}</div><footer class="foot">${foot}</footer>`;
// مأموریت تموم‌شده از تاریخچه باز می‌شه: جواب‌ها و ویدیوش هنوز همون‌جاست
const doneFoot = (q) => (q.type === 'video' ? btn(icon('play', 20) + 'ویدیو رو دوباره ببین', `go:/q/${q.id}/play`) : btn('باشه', 'drop', 'soft'));

Screens.quest = (id) => {
  const q = quest(id); if (!q) return null;
  const s = Store.s, done = s.done[id];
  let body = '', foot = '', kind = [], extra = {}, desc = q.desc;
  if (q.type === 'video') {
    kind = [['clock', `${fa(q.video.seconds)} ثانیه`], ['ask', `${fa(q.quiz.length)} سؤال`]];
    body = done ? steps(q.quiz.map((x) => [1, x.q, x.a[0]])) : steps([[0, 'ویدیو رو تا آخر ببین'], [0, 'به سؤال‌هاش جواب بده']]);
    foot = btn(icon('play', 20) + 'پخش ویدیو', `go:/q/${id}/play`);
  }
  if (q.type === 'quiz') {
    kind = [['ask', `${fa(q.quiz.length)} سؤال`]];
    body = steps(done ? q.quiz.map((x) => [1, x.q, x.a[0]]) : [[0, `به ${fa(q.quiz.length)} سؤال جواب بده`, 'هر سؤال یه جواب درست داره'], [0, 'جایزه‌ت رو بگیر', q.prize && !DELIVERY[q.prize.delivery]?.auto ? 'کدش رو همون لحظه می‌گیری' : 'همون لحظه می‌گیریش']]);
    foot = btn('شروع کوییز', `go:/q/${id}/quiz`);
  }
  if (q.type === 'survey') {
    const n = (s.survey[id]?.a || []).filter((x) => x >= 0).length; kind = [['ask', `${fa(q.questions.length)} سؤال`]];
    body = done ? steps(q.questions.map((x, i) => [1, x.q, x.a[s.survey[id]?.a[i]]])) : steps([[0, `به ${fa(q.questions.length)} سؤال جواب بده`, 'جواب درست و غلط نداره'], [0, 'جایزه‌ت رو بگیر', 'همون لحظه می‌گیریش']]);
    foot = btn(n ? 'ادامه‌ی نظرسنجی' : 'شروع نظرسنجی', `go:/q/${id}/survey`);
  }
  if (q.type === 'profile') {
    kind = [['check', `${fa(profileDone())} از ۳${more('قدم انجام شده')}`]];
    const next = profileSteps().find(([k]) => !s.profile[k]);
    const sub = { name: s.profile.name && `${esc(s.profile.name)}، ${faText(s.profile.year)}`, genres: s.profile.genres?.join('، ') };
    body = steps(profileSteps().map(([k, t]) => [s.profile[k], t, sub[k], s.profile[k] || done ? '' : 'profile:' + k]));
    foot = next ? btn(next[1], 'profile:' + next[0]) : '';
    extra.act = { profile: (k) => profileSheet(q, k) };
  }
  if (q.type === 'daily') {
    const c = done ? 7 : Store.streak(), ready = Store.dailyReady(), t = c + (ready ? 1 : 0), lost = !done && !c && s.daily.count > 0;
    desc = done ? `${payWords(q)} گرفتی.` : !ready ? `جایزه‌ی امروز رو گرفتی. فردا روز ${ORD[Math.min(7, c + 1)]}ه.` : lost ? 'یه روز نیومدی، پس از روز اول شروع شد.' : `${q.desc} اگه یه روز نیای، از اول شروع می‌شه.`;
    body = weekHtml(q, c, t);
    foot = ready ? btn(t === 7 ? 'جایزه‌ی بزرگ رو بگیر' : `${payText(q.day)} امروز رو بگیر`, 'checkin') : btn('باشه', 'drop', 'soft');
    extra.act = { checkin: () => checkIn(q) };
  }
  if (q.type === 'invite') {
    body = `${codeBox('کد دعوتت', q.code)}<p class="line" id="friends">${icon('check', 18, 3)}<span>تا حالا ${fa(s.friends)} نفر با کد تو اومدن</span></p>`;
    foot = btn(icon('share', 20) + 'برای دوستت بفرست', 'share');
    extra.act = { share: () => shareInvite(q) };
  }
  if (done) { const o = giftHad(q); foot = (o && toUse(o) ? ownedFoot(o) : '') + doneFoot(q); if (o) extra.act = { ...extra.act, activate }; kind = [['check', faDay(done) + more('انجام شد')]]; } else if (q.type !== 'daily') { const d = daysTo(q.until); kind.push(['cal', d ? `${fa(d)} روز${more('مونده')}` : 'روز آخره']); }
  return { title: q.title, pop: true, quest: id, ...extra, html: questPop({ color: q.color, stage: sticker(q.art), kind, title: q.title, desc, body: (q.type === 'daily' ? '' : rewardChips(q)) + body, foot }) };
};

async function checkIn(q) {
  const cell = $('.pop .wk .now'), b = $('.pop .foot .btn'); if (!cell || b.disabled) return;
  b.disabled = true;
  if (!Store.checkIn(q)) { render(); return; }
  buzz(20);
  if (Store.s.done[q.id]) { pop(cell); await wait(450); go(`/done/${q.id}`, { replace: true }); return; } // هفت روز کامل شد: صفحه‌ی جشن
  // روزهای معمولی کوچیکن: همون‌جا تیک می‌خوره، توکنش می‌ره بالا توی موجودی و پاپ‌آپ باز می‌مونه
  const p = $('.wk-o', cell), to = $('#b-tok', cur.el), seen = to && to.getBoundingClientRect().top >= $('#app').getBoundingClientRect().top; if (q.day?.tokens && seen) fly(p, to, tokenIcon(22), 3);
  cell.classList.replace('now', 'on'); p.innerHTML = icon('check', 18, 3.500); p.classList.add('stamp');
  await wait(1000); if (cell.isConnected) render();
}

async function shareInvite(q) {
  const text = q.share;
  if (navigator.share) { try { await navigator.share({ text }); } catch (e) { if (e.name === 'AbortError') return; if (await copyText(text)) toast('متن دعوت کپی شد'); } }
  else toast(await copyText(text) ? 'متن دعوت کپی شد، برای دوستت بفرست' : `کد دعوتت: ${q.code}`);
  emit('invite', { code: q.code });
  const line = $('#friends'); if (!line || !DATA.demo) return;
  // نمایشی: توی نسخه‌ی واقعی، سرور خبر ثبت‌نام دوست رو می‌ده
  line.className = 'line wait'; line.innerHTML = '<i class="dots"><i></i><i></i><i></i></i><span>منتظر ثبت‌نام دوستت…</span>';
  await wait(2600); if (!line.isConnected) return;
  Store.s.friends++; Store.reward(q, { finish: false }); go(`/done/${q.id}`, { replace: true });
}

function profileSheet(q, step) {
  const p = Store.s.profile;
  const finish = () => {
    closeSheet(); Store.save();
    if (profileDone() === 3 && Store.reward(q)) go(`/done/${q.id}`, { replace: true }); else render();
  };
  if (step === 'name') {
    const y0 = 1392; // سال‌های تولد، از ۱۳ سال به بالا
    const w = sheet(`<h2 class="h1">خودت رو معرفی کن</h2><label class="field"><span>اسمت</span><input id="p-name" autocomplete="given-name" maxlength="30" placeholder="مثلاً سارا"></label><label class="field"><span>سال تولد</span><select id="p-year"><option value="">انتخاب کن</option>${Array.from({ length: 70 }, (_, i) => `<option value="${y0 - i}">${faText(y0 - i)}</option>`).join('')}</select></label><p class="err" role="alert"></p><button type="button" class="btn primary" data-sheet="save">ثبت</button>`, {
      label: 'اسم و سال تولد',
      onAct: () => {
        const name = $('#p-name', w).value.trim(), year = $('#p-year', w).value;
        if (!name || !year) { $('.err', w).textContent = !name ? 'اسمت رو بنویس' : 'سال تولدت رو انتخاب کن'; shake($(!name ? '#p-name' : '#p-year', w)); return; }
        p.name = name; p.year = year; finish();
      },
    });
  } else {
    const pick = new Set();
    const w = sheet(`<h2 class="h1">${q.pick.label}</h2><div class="genres">${q.pick.options.map((g) => `<button type="button" aria-pressed="false" data-sheet="g:${g}">${g}</button>`).join('')}</div><button type="button" class="btn primary" data-sheet="save" disabled>۳ تای دیگه انتخاب کن</button>`, {
      label: q.pick.label,
      onAct: (a, _w, b) => {
        if (a === 'save') { p.genres = [...pick]; finish(); return; }
        const g = a.slice(2);
        if (pick.has(g)) pick.delete(g); else if (pick.size < 3) pick.add(g); else { shake(b); return; }
        b.setAttribute('aria-pressed', pick.has(g)); pop(b);
        const s = $('[data-sheet=save]', w), left = 3 - pick.size; s.disabled = left > 0; s.textContent = left ? `${fa(left)} تای دیگه انتخاب کن` : 'ثبت';
      },
    });
  }
}

// سؤال‌ها فقط درست بعد از ویدیو باز می‌شن. عمدا جایی ذخیره نمی‌شه: هر کی نیمه‌کاره بره بیرون یا صفحه رو تازه کنه، ویدیو رو از اول می‌بینه
let justSeen = null;
// پخش ویدیو: جلو زدن نداره، چون سؤال‌ها از خود ویدیوئه
Screens.play = (id) => {
  const q = quest(id); if (q?.type !== 'video') return null;
  const done = Store.s.done[id]; // دوباره دیدن: دیگه سؤالی بعدش نیست
  return {
    title: 'پخش ' + q.title, full: true,
    html: `<div class="player"><video playsinline preload="auto" poster="${asset(q.video.poster)}" src="${asset(q.video.src)}"></video><button type="button" class="hit" aria-label="توقف یا پخش"><span class="bigplay" hidden>${icon('play', 40)}</span><span class="spin" hidden></span></button>
      <div class="bar">${round('x', 'بستن', `back:/q/${id}`, 'dark')}<span class="segs">${['v', ...(done ? [] : q.quiz)].map(() => '<i><b></b></i>').join('')}</span><span class="bar-l">ویدیو</span></div>
      <div class="player-b"><div class="player-t"><div><b>${done ? q.title : 'با دقت ببین'}</b>${done ? '' : tags([['ask', `${fa(q.quiz.length)} سؤال داره`]])}</div><button type="button" class="round dark" data-mute aria-label="صدا"></button></div><div class="left" role="timer"><i></i><span></span></div></div></div>`,
    mount(root) {
      const v = $('video', root), P = $('.player', root), big = $('.bigplay', root), spin = $('.spin', root), seg = $('.segs b', root), fill = $('.left i', root), txt = $('.left span', root), mb = $('[data-mute]', root);
      let max = 0, raf, off = false; const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d', { willReadFrequently: true });
      const mute = () => { v.muted = Store.s.muted; mb.innerHTML = icon(v.muted ? 'mute' : 'sound'); mb.setAttribute('aria-label', v.muted ? 'وصل کردن صدا' : 'قطع صدا'); };
      const play = () => v.play().catch(() => { if (!off) big.hidden = false; });
      let k = 0;
      const tick = () => {
        const d = v.duration || q.video.seconds, p = Math.min(1, v.currentTime / d);
        if (!v.seeking) max = Math.max(max, v.currentTime);
        seg.style.transform = fill.style.transform = `scaleX(${p})`; const left = Math.max(0, Math.ceil(d - v.currentTime)), t = left ? `${fa(left)} ثانیه مونده` : 'تموم شد';
        if (txt.textContent !== t) txt.textContent = t;
        if (k++ % 6 === 0 && v.readyState > 1) try { g.drawImage(v, 4, 4, 1, 1, 0, 0, 1, 1); const [r, gg, b] = g.getImageData(0, 0, 1, 1).data; P.style.backgroundColor = `rgb(${r},${gg},${b})`; } catch { k = -1e9; /* بدون سرور، رنگ لبه ثابت می‌مونه */ }
        raf = requestAnimationFrame(tick);
      };
      // پنجره‌ی دسکتاپ که وسط ویدیو کوچیک بشه، این‌جا از همون ثانیه ادامه پیدا می‌کنه. روی خود گوشی چیزی ذخیره نشده و از اول شروع می‌شه
      const from = done ? 0 : Store.s.seen?.[id] || 0;
      if (from > 1) v.addEventListener('loadedmetadata', () => { if (from < v.duration - 1) { max = from; v.currentTime = from; } }, { once: true });
      v.addEventListener('seeking', () => { if (v.currentTime > max + 0.6) v.currentTime = max; });
      v.addEventListener('play', () => { big.hidden = true; }); v.addEventListener('pause', () => { if (!v.ended) big.hidden = false; });
      v.addEventListener('waiting', () => { spin.hidden = false; }); v.addEventListener('playing', () => { spin.hidden = true; });
      v.addEventListener('ended', () => { if (done) { outTo(`/q/${id}`); return; } justSeen = id; emit('watched', { quest: id }); go(`/q/${id}/quiz`, { replace: true }); });
      v.addEventListener('error', () => { if (off) return; spin.hidden = true; sheet(`<h2 class="h1">ویدیو باز نشد</h2><p>اینترنتت رو چک کن و دوباره بزن.</p><button type="button" class="btn primary" data-sheet="again">${icon('again', 20)}دوباره</button>`, { label: 'خطای پخش', x: false, onAct: () => { closeSheet(); v.load(); play(); } }); });
      $('.hit', root).onclick = () => (v.paused ? play() : v.pause());
      mb.onclick = () => { Store.s.muted = !Store.s.muted; Store.save(); mute(); };
      const hide = () => { if (document.hidden) v.pause(); }; document.addEventListener('visibilitychange', hide);
      mute(); play(); tick();
      return () => { if (from > 1 && max > from) { Store.s.seen = { ...Store.s.seen, [id]: max }; Store.save(); } off = true; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', hide); v.pause(); v.removeAttribute('src'); v.load(); };
    },
  };
};

// سؤال‌های چهارگزینه‌ای: هم بعد از ویدیو، هم مأموریت کوییز که ویدیو نداره
Screens.quiz = (id) => {
  const q = quest(id), video = q?.type === 'video'; if (video ? justSeen !== id : q?.type !== 'quiz') return null;
  if (Store.s.done[id]) return null;
  return {
    title: 'سؤال‌های ' + q.title, full: true,
    html: `<div class="qz"><div class="bar">${round('x', 'بستن', `back:/q/${id}`)}<span class="segs"></span><span class="bar-l"></span></div><div class="qz-body"></div><footer class="foot"></footer></div>`,
    mount(root) {
      if (video) justSeen = id; // با رنگ عوض شدن، همین صفحه دوباره ساخته می‌شه
      const body = $('.qz-body', root), foot = $('.foot', root), segs = $('.segs', root);
      const queue = q.quiz.map((_, i) => ({ i })), missed = new Set(); let at = 0, timer = 0;
      const show = () => {
        const { i, again } = queue[at], it = q.quiz[i], opts = it.a.map((t, k) => ({ t, ok: k === 0 })).sort(() => Math.random() - 0.5); let pick = -1, locked = false;
        segs.innerHTML = (video ? '<i class="full"><b></b></i>' : '') + queue.map((_, k) => `<i class="${k < at ? 'full' : k === at ? 'now' : ''}"><b></b></i>`).join('');
        $('.bar-l', root).textContent = again ? 'دوباره' : `سؤال ${fa(at + 1)} از ${fa(q.quiz.length)}`;
        body.innerHTML = `<div class="qz-in asks"><h1 class="h1" tabindex="-1">${it.q}</h1><div class="opts">${opts.map((o, k) => `<button type="button" aria-pressed="false" data-k="${k}" style="--i:${k + 2}"><span>${o.t}</span><em></em></button>`).join('')}</div><p class="say" role="status"></p></div>`;
        foot.innerHTML = '<button type="button" class="btn primary" disabled>یکی رو انتخاب کن</button>';
        const bs = $$('.opts button', body), main = $('.btn', foot), say = $('.say', body);
        bs.forEach((b, k) => { b.onclick = () => { if (locked) return; pick = k; bs.forEach((x, j) => x.setAttribute('aria-pressed', j === k)); pop(b); main.disabled = false; main.textContent = 'ثبت جواب'; }; });
        const next = () => {
          if (++at < queue.length) { const n = $('.qz-in', body); const a = move(n, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(40px)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }); if (a) a.finished.then(show); else show(); }
          else go(`/done/${id}`, { replace: true });
        };
        main.onclick = () => {
          if (pick < 0) return;
          if (!locked) {
            locked = true; const o = opts[pick], b = bs[pick]; b.classList.add(o.ok ? 'good' : 'bad'); $('em', b).textContent = o.ok ? 'درسته' : 'درست نبود';
            bs.forEach((x) => { x.tabIndex = -1; });
            if (o.ok) { say.innerHTML = '<b class="yes">آفرین، درست گفتی!</b>'; pop(b); buzz(15); const r = b.getBoundingClientRect(), a = $('#app').getBoundingClientRect(); confetti({ n: 26, spread: 0.55, x: (r.left + r.width / 2 - a.left) / a.width, y: (r.top - a.top) / a.height });
              // جواب درست، خودش می‌ره سؤال بعدی. جایزه همون لحظه ثبت می‌شه که با بستن صفحه از دست نره
              if (at + 1 === queue.length) Store.reward(q);
              main.disabled = true; main.classList.add('gone'); timer = setTimeout(next, 1100); return;
            } else {
              shake(b); buzz([30, 40, 30]);
              if (missed.has(i)) { again2(); return; }
              missed.add(i); queue.push({ i, again: true }); say.innerHTML = '<b class="no">جوابت درست نبود.</b> آخر سؤال‌ها یه بار دیگه ازت می‌پرسیم.';
              segs.insertAdjacentHTML('beforeend', '<i class="new"><b></b></i>');
            }
            main.textContent = 'سؤال بعدی'; return;
          }
          next();
        };
        runAt(root); $('.h1', body).focus({ preventScroll: true });
      };
      const again2 = () => sheet(video ? `<h2 class="h1">جوابش توی ویدیوئه</h2><p>یه بار دیگه ببینش، بعد جواب بده.</p><button type="button" class="btn primary" data-sheet="play">${icon('play', 20)}دوباره ببین</button><button type="button" class="btn text" data-sheet="quiz">سؤال‌ها از اول</button>`
        : '<h2 class="h1">این یکی هم درست نبود</h2><p>یه بار دیگه از اول جواب بده.</p><button type="button" class="btn primary" data-sheet="quiz">سؤال‌ها از اول</button><button type="button" class="btn text" data-sheet="leave">بعداً</button>', {
        label: 'جواب دوباره اشتباه بود', x: false,
        onAct: (a) => { closeSheet(); if (a === 'leave') outTo(`/q/${id}`); else if (a === 'play') go(`/q/${id}/play`, { replace: true }); else { queue.length = 0; q.quiz.forEach((_, k) => queue.push({ i: k })); missed.clear(); at = 0; show(); } },
      });
      show();
      return () => { clearTimeout(timer); justSeen = null; };
    },
  };
};

Screens.survey = (id) => {
  const q = quest(id); if (q?.type !== 'survey' || Store.s.done[id]) return null;
  return {
    title: q.title, full: true,
    html: `<div class="qz"><div class="bar"><button type="button" class="round" data-leave aria-label="بستن">${icon('x')}</button><span class="segs"></span><span class="bar-l"></span></div><div class="qz-body"></div><footer class="foot two"></footer></div>`,
    mount(root) {
      const n = q.questions.length, sv = (Store.s.survey[id] ||= { a: Array(n).fill(-1) }), C = ['amber', 'main', 'pink', 'wine'];
      let at = Math.max(0, sv.a.findIndex((x) => x < 0)); if (sv.a.every((x) => x >= 0)) at = n - 1;
      const body = $('.qz-body', root), foot = $('.foot', root);
      const show = (dir = 1) => {
        const it = q.questions[at];
        $('.segs', root).innerHTML = q.questions.map((_, k) => `<i class="${k < at ? 'full' : k === at ? 'now' : ''}"><b></b></i>`).join(''); $('.bar-l', root).textContent = `${fa(at + 1)} از ${fa(n)}`;
        body.innerHTML = `<div class="qz-in" style="--dir:${dir}"><p class="kind">${q.title}</p><h1 class="h1" tabindex="-1">${it.q}</h1><div class="tiles">${it.a.map((t, k) => `<button type="button" class="c-${C[k]}" aria-pressed="${sv.a[at] === k}" ${t === 'فروشگاه جم' && !shopOn() ? 'hidden' : ''} style="--i:${k + 1}"><span>${t}</span><i>${icon('check', 20, 3)}</i></button>`).join('')}</div></div>`;
        const paint = () => {
          const ok = sv.a[at] >= 0;
          foot.innerHTML = (at ? '<button type="button" class="btn soft" data-prev>قبلی</button>' : '') + `<button type="button" class="btn primary" data-next ${ok ? '' : 'disabled'}>${!ok ? 'یکی رو انتخاب کن' : at === n - 1 ? 'ثبت جواب‌ها' : 'بعدی'}</button>`;
          if (at) $('[data-prev]', foot).onclick = () => { at--; show(-1); };
          $('[data-next]', foot).onclick = () => { if (at < n - 1) { at++; show(1); } else { emit('survey', { quest: id, answers: sv.a }); Store.reward(q); go(`/done/${id}`, { replace: true }); } };
        };
        const bs = $$('.tiles button', body);
        bs.forEach((b, k) => { b.onclick = () => { sv.a[at] = k; Store.save(); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === k)); pop(b); buzz(8); paint(); }; });
        paint(); runAt(root); $('.h1', body).focus({ preventScroll: true });
      };
      $('[data-leave]', root).onclick = () => sheet('<h2 class="h1">از نظرسنجی می‌ری بیرون؟</h2><p>جواب‌هات می‌مونه و بعداً می‌تونی ادامه بدی.</p><button type="button" class="btn primary" data-sheet="stay">ادامه‌ی نظرسنجی</button><button type="button" class="btn text" data-sheet="leave">خروج</button>', { label: 'خروج از نظرسنجی', x: false, onAct: (a) => { closeSheet(); if (a === 'leave') outTo(`/q/${id}`); } });
      show();
    },
  };
};

// چیزی که همین الان گرفته: توکن و جم با شمارش، یا جایزه‌ی قطعی که همون لحظه به حسابش اضافه شده (روی آیپد و دسکتاپ هم همین‌ها، js/wide.js)
const gotHtml = (l) => [['t', l.tokens, tokenIcon, 'توکن'], ['g', l.gems, gemIcon, 'جم']].filter(([, n]) => n).map(([k, n, ic, u]) => `<span>${ic(24)}<span dir="ltr">+<b data-${k}="${n}">۰</b></span> ${u}</span>`).join('');
const countGot = (root) => { for (const k of ['t', 'g']) { const e = $(`[data-${k}]`, root); if (e) countUp(e, 0, +e.dataset[k]); } };
const winMark = (l) => `<div class="coin3d">${l.code ? img(DATA.art.prize || DATA.art.win) : !l.tokens && l.gems ? gemIcon(200) : img(DATA.art.win)}</div>`; // هدیه، جم یا سکه
const giftOf = (l) => (l.code ? Store.s.owned.find((o) => o.code === l.code) : null);
// موجودی‌ای که زیاد شده، و قدم بعدیش: توکن تا بلیت بعدی، جم تا جایزه‌ی بعدی فروشگاه
function walletNow(l) {
  const s = Store.s;
  if (!l.tokens && l.gems) {
    const xs = shopNow().filter((x) => !Store.bought(x)).sort((a, b) => a.price - b.price), can = xs.filter((x) => x.price <= s.gems).pop(), x = can || xs[0];
    return { unit: 'جم', ic: gemIcon, from: l.fromGems ?? s.gems - l.gems, now: s.gems, to: x && '/prizes/gem', link: 'فروشگاه جم', say: can ? `می‌تونی «${can.title}» رو بخری.` : x ? `${fa(x.price - s.gems)} جم دیگه تا «${x.title}»` : 'جایزه‌ی تازه که بیاد، می‌تونی باهاش بخری.', p: can || !x ? null : s.gems / x.price };
  }
  const P = mainRaffle()?.price;
  return { unit: 'توکن', ic: tokenIcon, from: l.from, now: s.tokens, to: P && '/prizes', link: 'قرعه‌کشی', say: P ? `${fa(P - (s.tokens % P))} توکن دیگه تا بلیت بعدی` : 'قرعه‌کشی بعدی که بیاد، می‌تونی باهاش بلیت بخری.', p: P ? (s.tokens % P) / P : null };
}

Screens.done = (id) => {
  const s = Store.s, q = quest(id), l = s.last; if (!q || l?.id !== id) return null;
  const next = questsNow().find((x) => x.id !== id && x.type !== 'invite' && Store.isOpen(x)), o = giftOf(l), x = o && prizeOf(o.id), w = walletNow(l), got = gotHtml(l), use = o && ownedFoot(o);
  const more = (cls) => (next ? btn(`مأموریت بعدی: ${next.title}`, `next:/q/${next.id}`, cls) : '');
  return {
    title: 'آفرین', full: true, act: { activate },
    html: `<div class="win c-main">${beam()}<div class="top">${round('x', 'بستن', 'back:/', 'dark')}</div><main>${winMark(l)}<h1 class="shout ${q.type === 'daily' || o ? 'sm' : ''}">${o ? x.title : q.type === 'daily' ? 'هفت روز کامل شد!' : 'آفرین!'}</h1>${o ? `${x.desc ? `<p class="lead">${x.desc}</p>` : ''}${deliveryOf(o).auto ? `<div class="got"><span>${icon('check', 18, 3)}${prizeNote(o)}</span></div>` : ''}` : `<p class="sr">${payText(l)} گرفتی</p>`}
      ${got ? `<div class="got" aria-hidden="true">${got}</div>` : ''}</main>
      <section class="panel">${o ? `${deliveryOf(o).auto ? '' : `${codeOf(o)}<p>${prizeNote(o)}.</p>${use}`}${more(use ? 'soft' : 'primary')}${use && next ? '' : btn('جوایز من', 'next:/history', 'text')}`
    : `<div class="panel-h"><b>الان <span data-total>${fa(w.from)}</span> ${w.unit} داری</b>${w.to ? `<button type="button" class="link" data-act="go:${w.to}">${w.link}</button>` : ''}</div><p>${w.say}</p>${w.p == null ? '' : `<div class="meter"><i style="--p:${w.p}"></i></div>`}
      ${more('primary') || (w.to ? btn(`برو سراغ ${w.link}`, `next:${w.to}`) : '')}${btn('برو سراغ مأموریت‌ها', 'back:/', 'text')}`}</section></div>`,
    async mount(root) {
      await wait(350); if (!root.isConnected) return; confetti({ n: q.type === 'daily' ? 180 : 110, y: 0.3 }); buzz([20, 40, 20]);
      countGot(root); if (o) return;
      await wait(900); if (!root.isConnected) return;
      fly($('.got span', root), $('[data-total]', root), w.ic(26)); await wait(700); countUp($('[data-total]', root), w.from, w.now, 700);
    },
  };
};
