// همه‌ی محتوای نوبیتکس اینجاست. قالب صفحه‌ها همون قالب بقیه‌ی برندهاست؛ فقط متن، رنگ، آیکون، ویدیو و جایزه‌ها فرق داره.
// رنگ‌ها و لوگو همون‌هاییه که توی nobitex.ir و ریلزهای نوبیتکس استفاده شده
// رنگ کارت‌ها: main (بنفش), violet (بنفش تیره), blue (سبزآبی), amber (کهربایی), wine (بنفش سیر), sand و pink (یاسی). آیکون‌ها: پوشه‌ی art
BRANDS.nobitex = {
  name: 'نوبیتکس', club: 'باشگاه نوبیتکس', logo: 'art/logo.svg', logoOnMain: 'art/logo-white.svg', favicon: 'art/icon.svg',
  art: { strip: 'ticket', win: 'coin', prize: 'prize' }, artType: 'webp', artStyle: '3d', questIcon: 'chart',

  demo: true, // انتخاب برند و جای منو، دکمه‌ی «ریست همه‌چیز» و ابزارهای نمایش، همه توی دکمه‌ی کوچیک گوشه‌ی صفحه («پنل ادمین»). برای نسخه‌ی واقعی false کن.

  wide: true, // نسخه‌ی آیپد و دسکتاپ هم داره (js/wide.js). توی نسخه‌ی نمایشی از پنل ادمین انتخاب می‌شه؛ با demo: false خودش از پهنای صفحه می‌فهمه
  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند: بنفش #7630E8، بنفش تیره #2C1C4F، یاسی #B79EF4، سبزآبی #12BAAE
  theme: { main: '#7630E8', deep: '#2C1C4F', soft: '#B79EF4' },
  // این نسخه تیره‌ست، مثل حالت تیره‌ی خود نوبیتکس
  look: {
    night: '#0B0912', surf: '#1A1724', line: '#312D40', ink: '#FFFFFF', mute: '#B9B4C8', dark: '#160D26',
    amber: '#FFC247', cream: '#F6F1FF', sand: '#DCCEF9', blue: '#0C6B66', violet: '#35216B', good: '#6FE3B4',
    'out-bg': '#000000', frame: '#221D30', bar: '#110F19', s1: '#201C2C', s2: '#262233', s3: '#2D283C', s4: '#3A344C', s5: '#4C4562', s6: '#5E5677', off: '#9A93AD',
    glass: 'rgba(16,10,30,.62)', glass2: 'rgba(16,10,30,.55)', have: 'rgba(16,10,30,.82)', scrim: 'rgba(3,2,8,.7)', ink2: '#564A70', sep: 'rgba(255,255,255,.14)',
    bad: '#FF8E9C', 'bad-bg': '#4A1628', tick: '#173F39', link: '#C9B4FF', tint: '#E9DFFF',
    'main-bg': 'linear-gradient(165deg, #8E50F5 0%, #7630E8 38%, #5915C0 100%)', btn: 'linear-gradient(180deg, #8038EC, #6A22D8)',
    // نقش پشت بنرها؛ جای نور پروژکتور فیلم‌نت
    beam: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23fff'%3E%3Cpath opacity='.13' d='M196-60C330-40 420 70 400 190 388 262 330 330 250 352 330 270 330 60 196-60Z'/%3E%3Cpath opacity='.1' d='M164 360C30 340-60 230-40 110-28 38 30-30 110-52 30 30 30 240 164 360Z'/%3E%3Cpath opacity='.08' d='M196 40C250 70 280 120 270 180 262 222 236 250 206 262 236 200 236 110 196 40Z'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    beam2: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%237630E8'%3E%3Cpath opacity='.13' d='M196-60C330-40 420 70 400 190 388 262 330 330 250 352 330 270 330 60 196-60Z'/%3E%3Cpath opacity='.1' d='M164 360C30 340-60 230-40 110-28 38 30-30 110-52 30 30 30 240 164 360Z'/%3E%3Cpath opacity='.08' d='M196 40C250 70 280 120 270 180 262 222 236 250 206 262 236 200 236 110 196 40Z'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    'live-dot': '#B79EF4', // نقطه‌ی «در حال برگزاری» روی بنر تیره
    'beam-clip': 'none', 'beam-inset': '-14%', 'stub-line': '#B79EF4',
    title: 'VazirBlack, Vazir, Tahoma, sans-serif',
  },

  quests: [
    {
      id: 'reserves', type: 'video', color: 'main', art: 'vault', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'پول تو پیش صرافی امنه؟',
      desc: 'ویدیوی کوتاهش رو ببین و به سؤال‌هاش جواب بده.',
      video: { src: 'media/reserves.mp4', poster: 'media/reserves.jpg', seconds: 41 },
      quiz: [ // گزینه‌ی اول همیشه جواب درسته؛ موقع نمایش جابه‌جا می‌شن.
        { q: 'اثبات اندوخته چی رو نشون می‌ده؟', a: ['پشتوانه‌ی دارایی کاربرها', 'قیمت فردای بیت‌کوین', 'سود هر معامله', 'تعداد کاربرهای صرافی'] },
        { q: 'نوبیتکس کدوم دارایی‌ها رو بررسی می‌کنه؟', a: ['رمزارزی و ریالی', 'فقط رمزارزی', 'فقط ریالی', 'فقط طلا'] },
        { q: 'نتیجه‌ی بررسی رو کی تأیید می‌کنه؟', a: ['کارشناسان رسمی دادگستری', 'کاربرهای نوبیتکس', 'بانک‌ها', 'هیچ‌کس'] },
        { q: 'عدد گزارش مال چه روزیه؟', a: ['روز بررسی', 'همین لحظه', 'روز ثبت‌نام تو', 'آخر سال'] },
      ],
    },
    {
      id: 'maker', type: 'video', color: 'violet', art: 'candles', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'میکر یا تیکر؟',
      desc: 'ببین کارمزد معامله توی نوبیتکس چطوری حساب می‌شه.',
      video: { src: 'media/maker.mp4', poster: 'media/maker.jpg', seconds: 40 },
      quiz: [
        { q: 'سفارشت با قیمت دلخواه توی لیست بشینه، چی هستی؟', a: ['میکر', 'تیکر', 'ماینر', 'هولدر'] },
        { q: 'کارمزد معامله از کی گرفته می‌شه؟', a: ['خریدار و فروشنده', 'فقط خریدار', 'فقط فروشنده', 'هیچ‌کدوم'] },
        { q: 'پله‌ی کارمزدت با چی تعیین می‌شه؟', a: ['حجم معاملات ۳۰ روز', 'سطح احراز هویت', 'سن حساب', 'تعداد دوستات'] },
      ],
    },
    { // کوییز: مثل سؤال‌های ویدیوئه ولی بدون ویدیو. گزینه‌ی اول همیشه جواب درسته
      id: 'quiz', type: 'quiz', color: 'amber', art: 'quiz', prize: { id: 'free-fee', title: 'یک روز بدون کارمزد', short: 'کارمزد صفر', desc: 'یک روز، معامله‌هات کارمزد نداره.', image: 'media/prizes/fee.webp', delivery: 'code' }, until: '2027-01-20',
      title: 'رمزارز رو چقدر بلدی؟',
      desc: 'چهار تا سؤال درباره‌ی رمزارزها.',
      quiz: [
        { q: 'اولین رمزارز دنیا کدومه؟', a: ['بیت‌کوین', 'اتریوم', 'تتر', 'دوج‌کوین'] },
        { q: 'بیت‌کوین با چه اسمی معرفی شد؟', a: ['ساتوشی ناکاموتو', 'ویتالیک بوترین', 'ایلان ماسک', 'بیل گیتس'] },
        { q: 'سقف تعداد بیت‌کوین چقدره؟', a: ['۲۱ میلیون', '۱۰۰ میلیون', '۱ میلیارد', 'بی‌نهایت'] },
        { q: 'قیمت تتر به چی وصله؟', a: ['دلار آمریکا', 'یورو', 'طلا', 'بیت‌کوین'] },
      ],
    },
    {
      id: 'profile', type: 'profile', color: 'blue', art: 'shield', tokens: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، پیشنهادهای بهتری برات میاریم.',
      pick: { label: 'سه رمزارز محبوبت', options: ['بیت‌کوین', 'اتریوم', 'تتر', 'ترون', 'سولانا', 'شیبا', 'دوج‌کوین', 'ریپل', 'تون‌کوین'] },
    },
    {
      id: 'taste', type: 'survey', color: 'wine', art: 'rocket', gems: 100, until: '2027-01-20',
      title: 'چه‌جور معامله‌گری هستی؟', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی معامله‌هات.',
      questions: [
        { q: 'بیشتر با کدوم معامله می‌کنی؟', a: ['بیت‌کوین', 'تتر', 'اتریوم', 'بقیه‌ی رمزارزها'] },
        { q: 'چند وقت یه بار معامله می‌کنی؟', a: ['هر روز', 'چند بار در هفته', 'ماهی یه بار', 'فقط نگه می‌دارم'] },
        { q: 'دوست داری جایزه‌ت چی باشه؟', a: ['تتر', 'تخفیف کارمزد', 'گوشی', 'آموزش'] },
      ],
    },
    { // tokens و gems جایزه‌ی بزرگ روز هفتمه و باید از همه‌ی مأموریت‌ها بیشتر باشه؛ day جایزه‌ی کوچیک هر روزه (توکن، جم یا هر دو)
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 300, gems: 300, day: { tokens: 5 }, until: '2027-01-20',
      title: 'هفت روز با نوبیتکس', kind: 'هر روز',
      desc: 'هر روز یه سر به نوبیتکس بزن و جایزه‌ت رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'gift', tokens: 200, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'NX-X7K2', share: 'با کد NX-X7K2 تو نوبیتکس ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'pink', art: 'chat', gems: 60, until: '2027-01-20',
      title: 'باشگاه رو بهتر کنیم', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی خود باشگاه.',
      questions: [
        { q: 'کدوم بخش باشگاه رو بیشتر دوست داری؟', a: ['مأموریت‌ها', 'قرعه‌کشی', 'فروشگاه جم', 'ویدیوها'] },
        { q: 'چند وقت یه بار سر می‌زنی؟', a: ['هر روز', 'چند بار در هفته', 'هفته‌ای یه بار', 'هر وقت یادم بیفته'] },
        { q: 'دوست داری چی بیشتر بشه؟', a: ['جایزه', 'مأموریت', 'قرعه‌کشی', 'ویدیو'] },
      ],
    },
  ],

  // جایزه‌ها، قیمت‌ها و کدها نمونه‌ان. توضیح گزینه‌ها توی راهنما هست.
  // delivery: code = کد فعال‌سازی، promo = کد تخفیف موقع سفارش، contact = برای تحویل تماس می‌گیریم
  // مینی‌گیم‌ها، زیر لیست مأموریت‌ها. type نوع بازیه: fly (بزن تا بپره؛ player شکل بازیکنه: car، rocket، gold یا plane)،
  // catch (سطل رو بکش زیر سکه‌ها؛ drop عکس سکه‌ست) یا tower (بلوک‌ها رو روی هم بنداز؛ block شکل بلوکه: film، box، chain، gold یا hotel).
  // color رنگ کارت، جدول و آسمون بازیه؛ اگه آسمونش باید رنگ دیگه‌ای باشه sky بذار. hint متن راهنمای صفحه‌ی شروعه. board بازیکن‌های نمونه‌ی جدول امتیازهاست: اسم کوتاه و امتیاز
  games: [
    { id: 'rocket', type: 'fly', player: 'rocket', color: 'violet', title: 'راکت پرنده', desc: 'بپر و سکه جمع کن', hint: 'بزن روی صفحه تا راکت بپره.', board: [['سارا م.', 64], ['علی ر.', 51], ['نگار ک.', 47], ['امیر ح.', 38], ['مریم ص.', 33], ['رضا ت.', 26], ['الهام ج.', 19], ['پویا ن.', 14], ['زهرا ق.', 9], ['کیان ف.', 5]] },
    { id: 'coins', type: 'catch', drop: 'art/drop.webp', color: 'blue', title: 'باران بیت‌کوین', desc: 'سکه‌ها رو با سطل بگیر', board: [['مینا ش.', 72], ['پویا ن.', 63], ['سارا م.', 55], ['حسین ب.', 46], ['ترانه د.', 37], ['علی ر.', 29], ['آرش و.', 22], ['مریم ص.', 16], ['امیر ح.', 11], ['الهام ج.', 6]] },
    { id: 'tower', type: 'tower', block: 'chain', color: 'main', title: 'برج بلاک‌ها', desc: 'بلاک‌ها رو روی هم بچین', hint: 'بزن روی صفحه تا بلاک بیفته روی برج.', board: [['نگار ک.', 42], ['کیان ف.', 36], ['آرش و.', 31], ['مینا ش.', 27], ['رضا ت.', 22], ['زهرا ق.', 18], ['سارا م.', 14], ['حسین ب.', 10], ['ترانه د.', 7], ['علی ر.', 3]] },
  ],
  // جایزه‌ی هفتگی جدول هر بازی، به ترتیب از نفر اول؛ هر کدوم توکن، جم یا هر دو. به تعداد همین لیست جایزه داده می‌شه. یه بازی می‌تونه prizes خودش رو داشته باشه
  gamePrizes: [{ tokens: 400, gems: 400 }, { tokens: 300, gems: 300 }, { tokens: 200, gems: 200 }, { tokens: 200 }, { gems: 150 }, { tokens: 150 }, { gems: 100 }, { tokens: 100 }, { gems: 50 }, { tokens: 50 }],

  paperTickets: true, // «بلیت‌های من» به شکل بلیت کاغذی؛ با برداشتن این خط، برمی‌گرده به کادرهای کوچیک
  prizeRows: true, // توی هر دو تب جوایز (قرعه‌کشی و فروشگاه جم) بنرها بالا و زیرش یه ردیف کارت لمسی. برای برگشتن به نسخه‌ی اول، این خط رو پاک کن
  // wide عکس افقی همون جایزه‌ست (۱۶ به ۹) که آیتمش کوچیک‌تره و دورش بازه؛ توی ردیف‌های لمسی میاد. اگه نباشه همون image میاد
  // banner عکس بنر بزرگ بالاست (۱۲۰۰×۷۱۰، آیتم بالا سمت چپ) و shade رنگ تیره‌ی زیر نوشته‌ش
  // people چند نفر شرکت کردن و wins چند نفر برنده می‌شن (نمونه)؛ هر دو توی صفحه‌ی قرعه‌کشی میان
  raffles: [
    { id: 'iphone', featured: true, title: 'آیفون ۱۷ پرومکس', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/iphone.webp', wide: 'media/prizes/wide/iphone.webp', banner: 'media/prizes/banner/iphone.webp', shade: '#3D1690', people: 12480, wins: 1, price: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'btc', featured: true, title: 'یک‌صدم بیت‌کوین', desc: '۰٫۰۱ بیت‌کوین، مستقیم توی کیف پول نوبیتکست.', image: 'media/prizes/btc.webp', wide: 'media/prizes/wide/btc.webp', banner: 'media/prizes/banner/btc.webp', shade: '#26124F', people: 9340, wins: 1, price: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'code', prefix: 'NXB' },
    { id: 'usdt', title: '۱۰۰ تتر', desc: '۱۰۰ تتر توی کیف پول نوبیتکست.', image: 'media/prizes/stack.webp', wide: 'media/prizes/wide/stack.webp', people: 4215, wins: 5, price: 50, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'code', prefix: 'NX100' },
    { id: 'ledger', title: 'کیف پول سخت‌افزاری', desc: 'برای نگه داشتن رمزارزهات بیرون از اینترنت.', image: 'media/prizes/ledger.webp', wide: 'media/prizes/wide/ledger.webp', people: 3870, wins: 3, price: 20, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
    // live: true یعنی همین الان در حال برگزاریه؛ liveImage تصویر صفحه‌ی لودینگه و stream تصویر پخش زنده (عکس یا mp4). people تعداد شرکت‌کننده‌ها و wins تعداد برنده‌هاست (نمونه). chat: false یعنی پخش زنده چت نداره؛ برای روشن شدنش همین رو بردار. عکس نمونه از Dylan Nolte، Unsplash
    { id: 'tether', live: true, chat: false, title: '۵۰ تتر', image: 'media/prizes/usdt.webp', wide: 'media/prizes/wide/usdt.webp', liveImage: 'media/live.svg', stream: 'media/live-photo.webp', people: 1248, wins: 5, price: 20, drawAt: '2026-12-29T20:00:00+03:30', delivery: 'code', prefix: 'NX50' },
    // چهار نمونه‌ی تموم‌شده برای «نتایج قرعه‌کشی‌های من» توی تاریخچه: برنده شده، برنده نشده، منتظر نتیجه، شرکت نکرده. winners لیست [اسم کوتاه، کد]ه؛ تا وقتی نباشه یعنی نتیجه نیومده
    { id: 'past-won', title: '۲۰ تتر', image: 'media/prizes/usdt.webp', wide: 'media/prizes/wide/usdt.webp', people: 2310, price: 20, drawAt: '2026-12-26T20:00:00+03:30', delivery: 'code', prefix: 'NX20', winners: [['مریم ص.', '8KC8D6'], ['پویا ن.', '4GGT8S'], ['تو', 'TBW5H6'], ['کیان ف.', 'B36M22'], ['ترانه د.', 'C2Y57M']] },
    { id: 'past-lost', title: 'سبد سه رمزارز', image: 'media/prizes/coins.webp', wide: 'media/prizes/wide/coins.webp', people: 1874, price: 20, drawAt: '2026-12-21T20:00:00+03:30', delivery: 'code', prefix: 'NXS', winners: [['نگار ک.', 'G8Z4Y7'], ['حسین ب.', 'G8D4MH'], ['الهام ج.', 'F2ZJ3Y'], ['آرش و.', 'GS9J7R'], ['زهرا ق.', 'H7YC9S']] },
    { id: 'past-wait', title: 'یک میلیون اعتبار', image: 'media/prizes/wallet.webp', wide: 'media/prizes/wide/wallet.webp', people: 965, wins: 5, price: 20, drawAt: '2026-12-28T20:00:00+03:30', delivery: 'code', prefix: 'NX1M' },
    { id: 'past-none', title: 'دوره‌ی معامله‌گری', image: 'media/prizes/course.webp', wide: 'media/prizes/wide/course.webp', people: 1420, price: 20, drawAt: '2026-12-18T20:00:00+03:30', delivery: 'code', prefix: 'NXC', winners: [['سینا م.', 'K4M7XD'], ['لیلا ر.', 'P9WT3C'], ['حامد ی.', 'N6RB8Q'], ['شیوا گ.', 'V2HJ5E'], ['بهنام س.', 'Y7DK4L']] },
  ],
  // پیام‌های نمونه‌ی چت پخش زنده: اسم و متن. فقط با demo: true و وقتی چت روشنه نشون داده می‌شن
  liveChat: [['سارا م.', 'سلام به همه'], ['علی ر.', 'موفق باشید'], ['نگار ک.', 'کی اعلام می‌کنن؟'], ['امیر ح.', 'من ۴ تا بلیت دارم'], ['مریم ص.', '۵۰ تتر خیلی خوبه'], ['رضا ت.', 'دفعه‌ی اولمه شرکت می‌کنم'], ['الهام ج.', 'خدا کنه کد من باشه'], ['پویا ن.', 'گوی‌ها دارن می‌چرخن'], ['زهرا ق.', 'من هر روز توی نوبیتکس معامله می‌کنم'], ['کیان ف.', 'استرس گرفتم'], ['مینا ش.', 'به امید برد'], ['حسین ب.', 'هرکی برد مبارکش باشه']],
  // فعلاً استفاده نمی‌شه: شرکت‌کننده‌های نمونه برای ردیف متحرک صفحه‌ی لودینگ (با reel: true توی قرعه‌کشی روشن می‌شه)
  liveUsers: [['سارا م.', 'Y4P9KB'], ['علی ر.', 'BQ648R'], ['نگار ک.', 'G8Z4Y7'], ['امیر ح.', 'SWP595'], ['مریم ص.', '8KC8D6'], ['رضا ت.', 'DX87PG'], ['الهام ج.', 'F2ZJ3Y'], ['پویا ن.', '4GGT8S'], ['زهرا ق.', 'H7YC9S'], ['کیان ف.', 'B36M22'], ['مینا ش.', 'MK38N2'], ['حسین ب.', 'G8D4MH'], ['ترانه د.', 'C2Y57M'], ['آرش و.', 'GS9J7R']],
  shop: [
    { id: 'course', title: 'دوره‌ی معامله‌گری', desc: 'یک دوره‌ی ویدیویی کوتاه برای شروع معامله.', image: 'media/prizes/course.webp', wide: 'media/prizes/wide/course.webp', banner: 'media/prizes/banner/course.webp', shade: '#2A2390', price: 300, delivery: 'code', prefix: 'NXC' },
    { id: 'credit', title: '۵۰ هزار تومان اعتبار', desc: 'اعتبار کیف پول، برای معامله‌ی بعدیت.', image: 'media/prizes/wallet.webp', wide: 'media/prizes/wide/wallet.webp', banner: 'media/prizes/banner/wallet.webp', shade: '#12395E', price: 900, delivery: 'code', prefix: 'NXW' },
    { id: 'fee', title: '۵۰٪ تخفیف کارمزد', desc: 'روی کارمزد معامله‌هات، تا یک هفته.', image: 'media/prizes/fee.webp', wide: 'media/prizes/wide/fee.webp', banner: 'media/prizes/banner/fee.webp', shade: '#7A3D00', price: 1200, delivery: 'code', prefix: 'NF50' },
    { id: 'coin5', title: '۵ تتر', desc: 'مستقیم توی کیف پول نوبیتکست.', image: 'media/prizes/usdt.webp', wide: 'media/prizes/wide/usdt.webp', banner: 'media/prizes/banner/usdt.webp', shade: '#07403D', price: 1500, delivery: 'code', prefix: 'NX5' },
  ],
  codeDays: 30,

  startUser: {
    tokens: 240, gems: 320, chances: { tether: ['5F96YZ', 'D83Z35'], 'past-won': ['F88Z75', 'TBW5H6'], 'past-lost': ['C79X9G', '5ST6WG', 'H852BM'], 'past-wait': ['7XGG5D'], ledger: ['C79RHJ', 'X9K79B', 'KFB68T'], btc: ['DMFC29'], iphone: ['B84N8G', 'FJSX49'] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'fee', code: 'NF50-9K3T', active: false, daysAgo: 6 }, { id: 'credit', code: 'NXW-6WQP', active: false, daysAgo: 12 }],
    past: [{ title: '۲۰٪ تخفیف کارمزد', image: 'media/prizes/fee.webp', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
