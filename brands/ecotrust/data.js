// همه‌ی محتوای اکوتراست اینجاست. قالب صفحه‌ها همون قالب بقیه‌ی برندهاست؛ فقط متن، رنگ، آیکون، ویدیو و جایزه‌ها فرق داره.
// رنگ‌ها و لوگو همون‌هاییه که توی ecotrust.ir و ریلزهای اکوتراست استفاده شده
// رنگ کارت‌ها: main و violet (بنفش), blue (سبز), amber (طلایی), wine (بنفش تیره), sand و pink (یاسی). آیکون‌ها: پوشه‌ی art
BRANDS.ecotrust = {
  name: 'اکوتراست', club: 'باشگاه اکوتراست', logo: 'art/logo.svg', logoOnMain: 'art/logo-white.svg', favicon: 'art/icon.svg',
  art: { strip: 'ticket', win: 'coin', prize: 'prize' }, artType: 'webp', artStyle: '3d', questIcon: 'chart',

  demo: true, // انتخاب برند و جای منو، دکمه‌ی «ریست همه‌چیز» و ابزارهای نمایش، همه توی دکمه‌ی کوچیک گوشه‌ی صفحه («پنل ادمین»). برای نسخه‌ی واقعی false کن.

  wide: true, // نسخه‌ی آیپد و دسکتاپ هم داره (js/wide.js). توی نسخه‌ی نمایشی از پنل ادمین انتخاب می‌شه؛ با demo: false خودش از پهنای صفحه می‌فهمه
  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند: بنفش #4840BA، بنفش تیره #251E78، یاسی #E0E6FF، سبز #37AC86، طلایی #FFC247
  theme: { main: '#4840BA', deep: '#251E78', soft: '#C3C9FF' },
  tone: 'light',
  look: {
    night: '#FFFFFF', surf: '#FFFFFF', flat: '#F6F7FD', line: '#E3E5F2', ink: '#17152B', mute: '#5A5D75', dark: '#17152B',
    amber: '#FFC247', cream: '#FFFFFF', sand: '#E0E6FF', blue: '#1C7F61', violet: '#352C9A', good: '#7FDDA3',
    'out-bg': '#E2E5F6', frame: '#FFFFFF', bar: '#FFFFFF', s1: '#F6F7FD', s2: '#EEF0F9', s3: '#EEF0F9', s35: '#EEF0F9', s4: '#E1E4F1', s5: '#C6CBE0', s6: '#AAB0CA', off: '#6F748E',
    glass: 'rgba(255,255,255,.94)', glass2: 'rgba(255,255,255,.94)', have: 'rgba(255,255,255,.95)', scrim: 'rgba(20,16,60,.45)', ink2: '#5A5D75', drop: 'rgba(37,30,120,.22)', sep: '#E3E5F2', track: '#E1E4F1', focus: '#17152B', slot: '#17152B', veil: 'rgba(20,16,60,.7)',
    card: '#F3F4FC', 'card-b': '#DFE2F1', // کارت‌هایی که می‌شه روشون زد: زمینه، خط دور
    'on-dark': '#FFFFFF', 'on-glass': '#17152B', hi: '#4840BA', 'have-t': '#4840BA', link: '#4840BA', bad: '#C62F22', cost: '#C62F22', wait: '#9E6500', 'bad-bg': '#FCE4E1', 'good-t': '#177A3E', tick: '#DCF5E5',
    tint: '#E0E6FF', pick: '#4840BA', 'pick-bg': '#EFF1FF', 'tile-pick': '#4840BA', toast: '#17152B', 'toast-t': '#FFFFFF',
    'main-bg': 'linear-gradient(165deg, #665CDD 0%, #4840BA 42%, #2A2386 100%)', btn: 'linear-gradient(180deg, #554CC8, #4038AC)',
    // نقش پشت بنرها؛ جای نور پروژکتور فیلم‌نت
    beam: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23fff' opacity='.11'%3E%3Crect x='8' y='20' width='46' height='46' rx='11'/%3E%3Crect x='58' y='20' width='46' height='46' rx='11'/%3E%3Crect x='58' y='70' width='46' height='46' rx='11'/%3E%3Crect x='108' y='70' width='46' height='46' rx='11'/%3E%3Crect x='262' y='6' width='46' height='46' rx='11'/%3E%3Crect x='312' y='6' width='46' height='46' rx='11'/%3E%3Crect x='312' y='56' width='46' height='46' rx='11'/%3E%3Crect x='-6' y='206' width='46' height='46' rx='11'/%3E%3Crect x='-6' y='256' width='46' height='46' rx='11'/%3E%3Crect x='44' y='256' width='46' height='46' rx='11'/%3E%3Crect x='268' y='250' width='46' height='46' rx='11'/%3E%3Crect x='318' y='250' width='46' height='46' rx='11'/%3E%3Crect x='318' y='200' width='46' height='46' rx='11'/%3E%3C/g%3E%3Cg fill='none' stroke='%23fff' stroke-width='1.2' opacity='.16'%3E%3Ccircle cx='180' cy='150' r='118'/%3E%3Ccircle cx='180' cy='150' r='172'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    beam2: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%234840BA' opacity='.11'%3E%3Crect x='8' y='20' width='46' height='46' rx='11'/%3E%3Crect x='58' y='20' width='46' height='46' rx='11'/%3E%3Crect x='58' y='70' width='46' height='46' rx='11'/%3E%3Crect x='108' y='70' width='46' height='46' rx='11'/%3E%3Crect x='262' y='6' width='46' height='46' rx='11'/%3E%3Crect x='312' y='6' width='46' height='46' rx='11'/%3E%3Crect x='312' y='56' width='46' height='46' rx='11'/%3E%3Crect x='-6' y='206' width='46' height='46' rx='11'/%3E%3Crect x='-6' y='256' width='46' height='46' rx='11'/%3E%3Crect x='44' y='256' width='46' height='46' rx='11'/%3E%3Crect x='268' y='250' width='46' height='46' rx='11'/%3E%3Crect x='318' y='250' width='46' height='46' rx='11'/%3E%3Crect x='318' y='200' width='46' height='46' rx='11'/%3E%3C/g%3E%3Cg fill='none' stroke='%234840BA' stroke-width='1.2' opacity='.16'%3E%3Ccircle cx='180' cy='150' r='118'/%3E%3Ccircle cx='180' cy='150' r='172'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    'live-dot': '#B5B0FF', // نقطه‌ی «در حال برگزاری» روی بنر تیره
    'beam-clip': 'none', 'beam-inset': '-14%', 'stub-line': '#4840BA',
    title: 'VazirBlack, Vazir, Tahoma, sans-serif',
  },

  quests: [
    {
      id: 'gold', type: 'video', color: 'main', art: 'gold', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'طلای فیزیکی یا صندوق طلا؟',
      desc: 'ویدیوی کوتاهش رو ببین و به سؤال‌هاش جواب بده.',
      video: { src: 'media/gold.mp4', poster: 'media/gold.jpg', seconds: 37 },
      quiz: [ // گزینه‌ی اول همیشه جواب درسته؛ موقع نمایش جابه‌جا می‌شن.
        { q: 'معامله‌ی کدوم یکی متوقف نمی‌شه؟', a: ['طلای فیزیکی', 'صندوق طلا', 'هر دو', 'هیچ‌کدوم'] },
        { q: 'برای طلای فیزیکی حواست به چی باشه؟', a: ['نگهداری و اصالت', 'ساعت کار بورس', 'کارمزد صندوق', 'کد بورسی'] },
        { q: 'قیمت صندوق طلا ممکنه از چی فاصله بگیره؟', a: ['ارزش واقعی دارایی‌هاش', 'قیمت مسکن', 'قیمت بیت‌کوین', 'وزن سکه'] },
        { q: 'واحد صندوق طلا رو کجا می‌خری؟', a: ['توی بورس', 'طلافروشی', 'بانک مرکزی', 'پست'] },
      ],
    },
    {
      id: 'token', type: 'video', color: 'wine', art: 'coins', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'کوین یا توکن؟',
      desc: 'ببین فرقشون چیه و کدوم بلاکچین خودش رو داره.',
      video: { src: 'media/token.mp4', poster: 'media/token.jpg', seconds: 39 },
      quiz: [
        { q: 'کدوم یکی بلاکچین مستقل خودش رو داره؟', a: ['کوین', 'توکن', 'هر دو', 'هیچ‌کدوم'] },
        { q: 'کدوم یکی توکنه؟', a: ['تتر', 'بیت‌کوین', 'اتریوم', 'سولانا'] },
        { q: 'کارمزد انتقال تتر روی ترون رو با چی می‌دی؟', a: ['TRX', 'تتر', 'بیت‌کوین', 'تومان'] },
      ],
    },
    { // کوییز: مثل سؤال‌های ویدیوئه ولی بدون ویدیو. گزینه‌ی اول همیشه جواب درسته
      id: 'quiz', type: 'quiz', color: 'amber', art: 'quiz', prize: { id: 'free-day', title: 'یک روز اکوتراست رایگان', short: '۱ روز رایگان', desc: 'همه‌ی تحلیل‌ها، برای یک روز.', image: 'media/prizes/month.webp', delivery: 'auto' }, until: '2027-01-20',
      title: 'بازار رو چقدر بلدی؟',
      desc: 'چهار تا سؤال درباره‌ی طلا و سرمایه‌گذاری.',
      quiz: [
        { q: 'طلای ۱۸ عیار چند درصد طلای خالص داره؟', a: ['۷۵ درصد', '۱۰۰ درصد', '۵۰ درصد', '۹۰ درصد'] },
        { q: 'تنوع سبد یعنی چی؟', a: ['پخش سرمایه بین چند بازار', 'خرید فقط طلا', 'فروش همه‌چیز', 'معامله‌ی هر روز'] },
        { q: 'هر اونس طلا حدوداً چند گرمه؟', a: ['۳۱ گرم', '۱۰ گرم', '۵۰ گرم', '۱۰۰ گرم'] },
        { q: 'بازار صعودی رو با کدوم حیوون نشون می‌دن؟', a: ['گاو', 'خرس', 'شیر', 'عقاب'] },
      ],
    },
    {
      id: 'profile', type: 'profile', color: 'blue', art: 'shield', tokens: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، پیشنهادهای بهتری برات میاریم.',
      pick: { label: 'سه بازار محبوبت', options: ['طلا', 'سکه', 'بورس', 'صندوق‌ها', 'رمزارز', 'ارز', 'مسکن', 'نقره', 'خودرو'] },
    },
    {
      id: 'taste', type: 'survey', color: 'violet', art: 'test', gems: 100, until: '2027-01-20',
      title: 'تست شخصیت سرمایه‌گذاری', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه تا بفهمیم چه‌جور سرمایه‌گذاری هستی.',
      questions: [
        { q: 'اگه بازار یهو بریزه چیکار می‌کنی؟', a: ['صبر می‌کنم', 'بیشتر می‌خرم', 'می‌فروشم', 'مشورت می‌کنم'] },
        { q: 'پولت رو برای چه مدت کنار می‌ذاری؟', a: ['چند هفته', 'چند ماه', 'یک سال', 'چند سال'] },
        { q: 'دوست داری جایزه‌ت چی باشه؟', a: ['سکه‌ی طلا', 'اشتراک', 'مشاوره', 'آموزش'] },
      ],
    },
    { // tokens و gems جایزه‌ی بزرگ روز هفتمه و باید از همه‌ی مأموریت‌ها بیشتر باشه؛ day جایزه‌ی کوچیک هر روزه (توکن، جم یا هر دو)
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 300, gems: 300, day: { tokens: 5 }, until: '2027-01-20',
      title: 'هفت روز با اکوتراست', kind: 'هر روز',
      desc: 'هر روز یه سر به اکوتراست بزن و جایزه‌ت رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'gift', tokens: 200, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'ET-X7K2', share: 'با کد ET-X7K2 تو اکوتراست ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'pink', art: 'live', gems: 60, until: '2027-01-20',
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
    { id: 'gold', type: 'fly', player: 'gold', color: 'violet', title: 'شمش پرنده', desc: 'بپر و سکه جمع کن', hint: 'بزن روی صفحه تا شمش بپره.', board: [['سارا م.', 64], ['علی ر.', 51], ['نگار ک.', 47], ['امیر ح.', 38], ['مریم ص.', 33], ['رضا ت.', 26], ['الهام ج.', 19], ['پویا ن.', 14], ['زهرا ق.', 9], ['کیان ف.', 5]] },
    { id: 'coins', type: 'catch', drop: 'art/drop.webp', color: 'blue', title: 'باران سکه‌ی طلا', desc: 'سکه‌ها رو با سطل بگیر', board: [['مینا ش.', 72], ['پویا ن.', 63], ['سارا م.', 55], ['حسین ب.', 46], ['ترانه د.', 37], ['علی ر.', 29], ['آرش و.', 22], ['مریم ص.', 16], ['امیر ح.', 11], ['الهام ج.', 6]] },
    { id: 'tower', type: 'tower', block: 'gold', color: 'main', title: 'برج شمش', desc: 'شمش‌های طلا رو روی هم بچین', hint: 'بزن روی صفحه تا شمش بیفته روی برج.', board: [['نگار ک.', 42], ['کیان ف.', 36], ['آرش و.', 31], ['مینا ش.', 27], ['رضا ت.', 22], ['زهرا ق.', 18], ['سارا م.', 14], ['حسین ب.', 10], ['ترانه د.', 7], ['علی ر.', 3]] },
  ],
  // جایزه‌ی هفتگی جدول هر بازی، به ترتیب از نفر اول؛ هر کدوم توکن، جم یا هر دو. به تعداد همین لیست جایزه داده می‌شه. یه بازی می‌تونه prizes خودش رو داشته باشه
  gamePrizes: [{ tokens: 400, gems: 400 }, { tokens: 300, gems: 300 }, { tokens: 200, gems: 200 }, { tokens: 200 }, { gems: 150 }, { tokens: 150 }, { gems: 100 }, { tokens: 100 }, { gems: 50 }, { tokens: 50 }],

  paperTickets: true, // «بلیت‌های من» به شکل بلیت کاغذی؛ با برداشتن این خط، برمی‌گرده به کادرهای کوچیک
  prizeRows: true, // توی هر دو تب جوایز (قرعه‌کشی و فروشگاه جم) بنرها بالا و زیرش یه ردیف کارت لمسی. برای برگشتن به نسخه‌ی اول، این خط رو پاک کن
  // wide عکس افقی همون جایزه‌ست (۱۶ به ۹) که آیتمش کوچیک‌تره و دورش بازه؛ توی ردیف‌های لمسی میاد. اگه نباشه همون image میاد
  // banner عکس بنر بزرگ بالاست (۱۲۰۰×۷۱۰، آیتم بالا سمت چپ) و shade رنگ تیره‌ی زیر نوشته‌ش
  // people چند نفر شرکت کردن و wins چند نفر برنده می‌شن (نمونه)؛ هر دو توی صفحه‌ی قرعه‌کشی میان
  raffles: [
    { id: 'iphone', featured: true, title: 'آیفون ۱۷ پرومکس', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/iphone.webp', wide: 'media/prizes/wide/iphone.webp', banner: 'media/prizes/banner/iphone.webp', shade: '#2A2488', people: 12480, wins: 1, price: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'bahar', featured: true, title: 'سکه‌ی بهار آزادی', desc: 'یک سکه‌ی تمام طلا.', image: 'media/prizes/bahar.webp', wide: 'media/prizes/wide/bahar.webp', banner: 'media/prizes/banner/bahar.webp', shade: '#0B4636', people: 9340, wins: 1, price: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'contact' },
    { id: 'year', title: 'اشتراک یک‌ساله', desc: 'یک سال اشتراک کامل اکوتراست.', image: 'media/prizes/sub.webp', wide: 'media/prizes/wide/sub.webp', people: 4215, wins: 5, price: 50, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'code', prefix: 'ET1Y' },
    { id: 'gram', title: 'یک گرم طلا', desc: 'یک گرم طلای ۱۸ عیار.', image: 'media/prizes/gold.webp', wide: 'media/prizes/wide/gold.webp', people: 3870, wins: 3, price: 20, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
    // live: true یعنی همین الان در حال برگزاریه؛ liveImage تصویر صفحه‌ی لودینگه و stream تصویر پخش زنده (عکس یا mp4). people تعداد شرکت‌کننده‌ها و wins تعداد برنده‌هاست (نمونه). chat: false یعنی پخش زنده چت نداره؛ برای روشن شدنش همین رو بردار. عکس نمونه از Dylan Nolte، Unsplash
    { id: 'month', live: true, chat: false, title: 'یک ماه اشتراک', image: 'media/prizes/month.webp', wide: 'media/prizes/wide/month.webp', liveImage: 'media/live.svg', stream: 'media/live-photo.webp', people: 1248, wins: 5, price: 20, drawAt: '2026-12-29T20:00:00+03:30', delivery: 'code', prefix: 'ET1M' },
    // چهار نمونه‌ی تموم‌شده برای «نتایج قرعه‌کشی‌های من» توی تاریخچه: برنده شده، برنده نشده، منتظر نتیجه، شرکت نکرده. winners لیست [اسم کوتاه، کد]ه؛ تا وقتی نباشه یعنی نتیجه نیومده
    { id: 'past-won', title: 'یک ماه اتاق لایو', image: 'media/prizes/live.webp', wide: 'media/prizes/wide/live.webp', people: 2310, price: 20, drawAt: '2026-12-26T20:00:00+03:30', delivery: 'code', prefix: 'ETL', winners: [['مریم ص.', '8KC8D6'], ['پویا ن.', '4GGT8S'], ['تو', 'TBW5H6'], ['کیان ف.', 'B36M22'], ['ترانه د.', 'C2Y57M']] },
    { id: 'past-lost', title: 'یک گرم طلا', image: 'media/prizes/gold.webp', wide: 'media/prizes/wide/gold.webp', people: 1874, price: 20, drawAt: '2026-12-21T20:00:00+03:30', delivery: 'code', prefix: 'ETG', winners: [['نگار ک.', 'G8Z4Y7'], ['حسین ب.', 'G8D4MH'], ['الهام ج.', 'F2ZJ3Y'], ['آرش و.', 'GS9J7R'], ['زهرا ق.', 'H7YC9S']] },
    { id: 'past-wait', title: 'مشاوره‌ی اختصاصی', image: 'media/prizes/consult.webp', wide: 'media/prizes/wide/consult.webp', people: 965, wins: 5, price: 20, drawAt: '2026-12-28T20:00:00+03:30', delivery: 'code', prefix: 'ETM' },
    { id: 'past-none', title: 'سه ماه اشتراک', image: 'media/prizes/month.webp', wide: 'media/prizes/wide/month.webp', people: 1420, price: 20, drawAt: '2026-12-18T20:00:00+03:30', delivery: 'code', prefix: 'ET3', winners: [['سینا م.', 'K4M7XD'], ['لیلا ر.', 'P9WT3C'], ['حامد ی.', 'N6RB8Q'], ['شیوا گ.', 'V2HJ5E'], ['بهنام س.', 'Y7DK4L']] },
  ],
  // پیام‌های نمونه‌ی چت پخش زنده: اسم و متن. فقط با demo: true و وقتی چت روشنه نشون داده می‌شن
  liveChat: [['سارا م.', 'سلام به همه'], ['علی ر.', 'موفق باشید'], ['نگار ک.', 'کی اعلام می‌کنن؟'], ['امیر ح.', 'من ۴ تا بلیت دارم'], ['مریم ص.', 'یک ماه اشتراک خیلی خوبه'], ['رضا ت.', 'دفعه‌ی اولمه شرکت می‌کنم'], ['الهام ج.', 'خدا کنه کد من باشه'], ['پویا ن.', 'گوی‌ها دارن می‌چرخن'], ['زهرا ق.', 'من هر روز تحلیل‌های اکوتراست رو می‌خونم'], ['کیان ف.', 'استرس گرفتم'], ['مینا ش.', 'به امید برد'], ['حسین ب.', 'هرکی برد مبارکش باشه']],
  // فعلاً استفاده نمی‌شه: شرکت‌کننده‌های نمونه برای ردیف متحرک صفحه‌ی لودینگ (با reel: true توی قرعه‌کشی روشن می‌شه)
  liveUsers: [['سارا م.', 'Y4P9KB'], ['علی ر.', 'BQ648R'], ['نگار ک.', 'G8Z4Y7'], ['امیر ح.', 'SWP595'], ['مریم ص.', '8KC8D6'], ['رضا ت.', 'DX87PG'], ['الهام ج.', 'F2ZJ3Y'], ['پویا ن.', '4GGT8S'], ['زهرا ق.', 'H7YC9S'], ['کیان ف.', 'B36M22'], ['مینا ش.', 'MK38N2'], ['حسین ب.', 'G8D4MH'], ['ترانه د.', 'C2Y57M'], ['آرش و.', 'GS9J7R']],
  shop: [
    { id: 'course', title: 'دوره‌ی بازار طلا', desc: 'یک دوره‌ی آموزشی کوتاه درباره‌ی بازار طلا.', image: 'media/prizes/course.webp', wide: 'media/prizes/wide/course.webp', banner: 'media/prizes/banner/course.webp', shade: '#2F2798', price: 300, delivery: 'code', prefix: 'ETC' },
    { id: 'renew', title: '۳۰٪ تخفیف اشتراک', desc: 'برای خرید یا تمدید اشتراک اکوتراست.', image: 'media/prizes/sub.webp', wide: 'media/prizes/wide/sub.webp', banner: 'media/prizes/banner/sub.webp', shade: '#7A3D00', price: 900, delivery: 'promo', prefix: 'ET30' },
    { id: 'room', title: 'یک ماه اتاق لایو', desc: 'لایو تحلیل بازار با تحلیلگرها.', image: 'media/prizes/live.webp', wide: 'media/prizes/wide/live.webp', banner: 'media/prizes/banner/live.webp', shade: '#113E6E', price: 1200, delivery: 'code', prefix: 'ETL' },
    { id: 'consult', title: 'مشاوره‌ی اختصاصی', desc: 'یک جلسه‌ی مشاوره با کارشناس اکوتراست.', image: 'media/prizes/consult.webp', wide: 'media/prizes/wide/consult.webp', banner: 'media/prizes/banner/consult.webp', shade: '#77300F', price: 1500, delivery: 'contact', prefix: 'ETM' },
  ],
  codeDays: 30,

  startUser: {
    tokens: 240, gems: 320, chances: { month: ['5F96YZ', 'D83Z35'], 'past-won': ['F88Z75', 'TBW5H6'], 'past-lost': ['C79X9G', '5ST6WG', 'H852BM'], 'past-wait': ['7XGG5D'], gram: ['C79RHJ', 'X9K79B', 'KFB68T'], bahar: ['DMFC29'], iphone: ['B84N8G', 'FJSX49'] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'room', code: 'ETL-9K3T', active: false, daysAgo: 6 }, { id: 'renew', code: 'ET30-6WQP', active: false, daysAgo: 12 }],
    past: [{ title: '۲۰٪ تخفیف اشتراک', image: 'media/prizes/month.webp', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
