// همه‌ی محتوای سه‌کلیک اینجاست. قالب صفحه‌ها همون قالب بقیه‌ی برندهاست؛ فقط متن، رنگ، آیکون، ویدیو و جایزه‌ها فرق داره.
// رنگ‌ها و لوگو همون‌هاییه که توی 3click.com و ریلزهای سه‌کلیک استفاده شده
// رنگ کارت‌ها: main (صورتی), violet و wine (سرمه‌ای), blue (آبی), amber (زرد), sand و pink (صورتی روشن). آیکون‌ها: پوشه‌ی art
BRANDS['3click'] = {
  name: 'سه‌کلیک', club: 'باشگاه سه‌کلیک', logo: 'art/logo.svg', logoOnMain: 'art/logo-white.svg', favicon: 'art/icon.svg',
  art: { strip: 'ticket', win: 'coin', prize: 'prize' }, artType: 'webp', artStyle: '3d', questIcon: 'plane',

  demo: true, // انتخاب برند و جای منو، دکمه‌ی «ریست همه‌چیز» و ابزارهای نمایش، همه توی دکمه‌ی کوچیک گوشه‌ی صفحه («پنل ادمین»). برای نسخه‌ی واقعی false کن.

  wide: true, // نسخه‌ی آیپد و دسکتاپ هم داره (js/wide.js). توی نسخه‌ی نمایشی از پنل ادمین انتخاب می‌شه؛ با demo: false خودش از پهنای صفحه می‌فهمه
  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند: صورتی #FC4174، سرمه‌ای #304372، آبی #2691F3، زرد #FFC93C
  theme: { main: '#FC4174', deep: '#304372', soft: '#FFC4D4' },
  tone: 'light',
  look: {
    night: '#FFFFFF', surf: '#FFFFFF', flat: '#F6F8FB', line: '#E1E6EF', ink: '#1D2A4D', mute: '#566180', dark: '#1D2A4D',
    amber: '#FFC247', cream: '#FFFFFF', sand: '#FFE3EB', blue: '#1A74CB', violet: '#304372', good: '#7FDDA3',
    'out-bg': '#E3E8F1', frame: '#FFFFFF', bar: '#FFFFFF', s1: '#F6F8FB', s2: '#EFF2F7', s3: '#EFF2F7', s35: '#EFF2F7', s4: '#E2E7EF', s5: '#C6CFDE', s6: '#A9B4C9', off: '#6C7792',
    glass: 'rgba(255,255,255,.94)', glass2: 'rgba(255,255,255,.94)', have: 'rgba(255,255,255,.95)', scrim: 'rgba(20,29,58,.45)', ink2: '#566180', drop: 'rgba(29,42,77,.22)', sep: '#E1E6EF', track: '#E2E7EF', focus: '#1D2A4D', slot: '#1D2A4D', veil: 'rgba(20,29,58,.7)',
    card: '#F3F5F9', 'card-b': '#DEE4ED', // کارت‌هایی که می‌شه روشون زد: زمینه، خط دور
    'on-dark': '#FFFFFF', 'on-glass': '#1D2A4D', hi: '#C81E52', 'have-t': '#C81E52', link: '#C81E52', bad: '#C62F22', cost: '#C62F22', wait: '#9E6500', 'bad-bg': '#FCE4E1', 'good-t': '#177A3E', tick: '#DCF5E5',
    tint: '#FFE8EF', pick: '#FC4174', 'pick-bg': '#FFF1F5', 'tile-pick': '#FC4174', toast: '#1D2A4D', 'toast-t': '#FFFFFF',
    'main-bg': 'linear-gradient(165deg, #FF6C94 0%, #FC4174 32%, #D3225A 100%)', btn: 'linear-gradient(180deg, #E93365, #CF1F55)',
    // نقش پشت بنرها؛ جای نور پروژکتور فیلم‌نت
    beam: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23fff' opacity='.17'%3E%3Cpath d='M22 84a19 19 0 0 1 19-19 27 27 0 0 1 50-6 22 22 0 0 1 29 25z'/%3E%3Cpath d='M252 56a15 15 0 0 1 15-15 22 22 0 0 1 41-5 17 17 0 0 1 23 20z'/%3E%3Cpath d='M232 262a21 21 0 0 1 21-21 30 30 0 0 1 56-7 24 24 0 0 1 32 28z'/%3E%3C/g%3E%3Cpath d='M-10 236C60 176 100 270 170 232S280 100 372 156' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-dasharray='.5 11' opacity='.45'/%3E%3C/svg%3E") center / cover no-repeat`,
    beam2: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23FC4174' opacity='.17'%3E%3Cpath d='M22 84a19 19 0 0 1 19-19 27 27 0 0 1 50-6 22 22 0 0 1 29 25z'/%3E%3Cpath d='M252 56a15 15 0 0 1 15-15 22 22 0 0 1 41-5 17 17 0 0 1 23 20z'/%3E%3Cpath d='M232 262a21 21 0 0 1 21-21 30 30 0 0 1 56-7 24 24 0 0 1 32 28z'/%3E%3C/g%3E%3Cpath d='M-10 236C60 176 100 270 170 232S280 100 372 156' fill='none' stroke='%23FC4174' stroke-width='3' stroke-linecap='round' stroke-dasharray='.5 11' opacity='.45'/%3E%3C/svg%3E") center / cover no-repeat`,
    'beam-clip': 'none', 'beam-inset': '-14%', 'stub-line': '#FC4174',
    title: 'VazirBlack, Vazir, Tahoma, sans-serif',
  },

  quests: [
    {
      id: 'flight', type: 'video', color: 'main', art: 'plane', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'از پرواز جا نمونی!',
      desc: 'ویدیوی کوتاهش رو ببین و به سؤال‌هاش جواب بده.',
      video: { src: 'media/flight.mp4', poster: 'media/flight.jpg', seconds: 33 },
      quiz: [ // گزینه‌ی اول همیشه جواب درسته؛ موقع نمایش جابه‌جا می‌شن.
        { q: 'برای پرواز داخلی کی باید فرودگاه باشی؟', a: ['۲ ساعت قبل', '۲۰ دقیقه قبل', '۶ ساعت قبل', 'شب قبل'] },
        { q: 'برای پرواز خارجی چی؟', a: ['۴ ساعت قبل', '۱ ساعت قبل', '۳۰ دقیقه قبل', '۱۰ ساعت قبل'] },
        { q: 'بین دو پرواز داخلی حداقل چقدر فاصله بذاری؟', a: ['۳ ساعت', '۳۰ دقیقه', '۱ ساعت', '۱۲ ساعت'] },
        { q: 'خبر تأخیر پرواز کجا میاد؟', a: ['شماره‌ای که موقع رزرو دادی', 'تلویزیون', 'روزنامه', 'هیچ‌جا'] },
      ],
    },
    {
      id: 'passport', type: 'video', color: 'blue', art: 'passport', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'پاسپورتت اعتبار داره؟',
      desc: 'قبل از سفر خارجی این ویدیو رو ببین.',
      video: { src: 'media/passport.mp4', poster: 'media/passport.jpg', seconds: 28 },
      quiz: [
        { q: 'خیلی از مقصدها حداقل چقدر اعتبار پاسپورت می‌خوان؟', a: ['۶ ماه', '۱ هفته', '۳ سال', '۱۰ روز'] },
        { q: 'برای تمدید پاسپورت باید کجا بری؟', a: ['پلیس +۱۰', 'فرودگاه', 'بانک', 'آژانس مسافرتی'] },
        { q: 'پاسپورت جدید معمولاً کی می‌رسه؟', a: ['۷ تا ۱۰ روز کاری بعد', 'همون روز', '۳ ماه بعد', 'یک سال بعد'] },
      ],
    },
    { // کوییز: مثل سؤال‌های ویدیوئه ولی بدون ویدیو. گزینه‌ی اول همیشه جواب درسته
      id: 'quiz', type: 'quiz', color: 'amber', art: 'quiz', prize: { id: 'free-credit', title: '۱۰۰ هزار تومان اعتبار', short: '۱۰۰ هزار تومان', desc: 'برای پرواز، هتل یا تور بعدیت.', image: 'media/prizes/credit.webp', delivery: 'auto' }, until: '2027-01-20',
      title: 'دنیا رو چقدر بلدی؟',
      desc: 'چهار تا سؤال درباره‌ی سفر.',
      quiz: [
        { q: 'بلندترین برج دنیا توی کدوم شهره؟', a: ['دبی', 'پاریس', 'نیویورک', 'استانبول'] },
        { q: 'شفق قطبی رو کجا می‌شه دید؟', a: ['شمال اروپا', 'جنوب ایران', 'مصر', 'برزیل'] },
        { q: 'پایتخت ترکیه کدوم شهره؟', a: ['آنکارا', 'استانبول', 'آنتالیا', 'ازمیر'] },
        { q: 'مالدیو توی کدوم اقیانوسه؟', a: ['هند', 'آرام', 'اطلس', 'منجمد شمالی'] },
      ],
    },
    {
      id: 'profile', type: 'profile', color: 'violet', art: 'suitcase', tokens: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، پیشنهادهای بهتری برات میاریم.',
      pick: { label: 'سه مقصد محبوبت', options: ['کیش', 'مشهد', 'شیراز', 'استانبول', 'آنتالیا', 'دبی', 'تفلیس', 'مالدیو', 'پاریس'] },
    },
    {
      id: 'taste', type: 'survey', color: 'wine', art: 'pin', gems: 100, until: '2027-01-20',
      title: 'چه‌جور مسافری هستی؟', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی سفرهات.',
      questions: [
        { q: 'بیشتر کدوم سفر رو دوست داری؟', a: ['دریا', 'طبیعت', 'شهر و خرید', 'جاهای تاریخی'] },
        { q: 'بیشتر با کی سفر می‌ری؟', a: ['خانواده', 'دوست‌هام', 'تنها', 'همکارهام'] },
        { q: 'دوست داری جایزه‌ت چی باشه؟', a: ['پرواز', 'هتل', 'تور', 'اعتبار سفر'] },
      ],
    },
    { // tokens و gems جایزه‌ی بزرگ روز هفتمه و باید از همه‌ی مأموریت‌ها بیشتر باشه؛ day جایزه‌ی کوچیک هر روزه (توکن، جم یا هر دو)
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 300, gems: 300, day: { tokens: 5 }, until: '2027-01-20',
      title: 'هفت روز با سه‌کلیک', kind: 'هر روز',
      desc: 'هر روز یه سر به سه‌کلیک بزن و جایزه‌ت رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'gift', tokens: 200, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'TC-X7K2', share: 'با کد TC-X7K2 تو سه‌کلیک ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'pink', art: 'hotel', gems: 60, until: '2027-01-20',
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
    { id: 'plane', type: 'fly', player: 'plane', color: 'blue', title: 'هواپیمای پرنده', desc: 'بپر و سکه جمع کن', hint: 'بزن روی صفحه تا هواپیما بپره.', board: [['سارا م.', 64], ['علی ر.', 51], ['نگار ک.', 47], ['امیر ح.', 38], ['مریم ص.', 33], ['رضا ت.', 26], ['الهام ج.', 19], ['پویا ن.', 14], ['زهرا ق.', 9], ['کیان ف.', 5]] },
    { id: 'coins', type: 'catch', color: 'main', title: 'باران سکه', desc: 'سکه‌ها رو با سطل بگیر', board: [['مینا ش.', 72], ['پویا ن.', 63], ['سارا م.', 55], ['حسین ب.', 46], ['ترانه د.', 37], ['علی ر.', 29], ['آرش و.', 22], ['مریم ص.', 16], ['امیر ح.', 11], ['الهام ج.', 6]] },
    { id: 'tower', type: 'tower', block: 'hotel', color: 'violet', sky: '#FFA53D', title: 'برج هتل', desc: 'طبقه‌های هتل رو روی هم بچین', hint: 'بزن روی صفحه تا طبقه بیفته روی هتل.', board: [['نگار ک.', 42], ['کیان ف.', 36], ['آرش و.', 31], ['مینا ش.', 27], ['رضا ت.', 22], ['زهرا ق.', 18], ['سارا م.', 14], ['حسین ب.', 10], ['ترانه د.', 7], ['علی ر.', 3]] },
  ],
  // جایزه‌ی هفتگی جدول هر بازی، به ترتیب از نفر اول؛ هر کدوم توکن، جم یا هر دو. به تعداد همین لیست جایزه داده می‌شه. یه بازی می‌تونه prizes خودش رو داشته باشه
  gamePrizes: [{ tokens: 400, gems: 400 }, { tokens: 300, gems: 300 }, { tokens: 200, gems: 200 }, { tokens: 200 }, { gems: 150 }, { tokens: 150 }, { gems: 100 }, { tokens: 100 }, { gems: 50 }, { tokens: 50 }],

  paperTickets: true, // «بلیت‌های من» به شکل بلیت کاغذی؛ با برداشتن این خط، برمی‌گرده به کادرهای کوچیک
  prizeRows: true, // توی هر دو تب جوایز (قرعه‌کشی و فروشگاه جم) بنرها بالا و زیرش یه ردیف کارت لمسی. برای برگشتن به نسخه‌ی اول، این خط رو پاک کن
  // wide عکس افقی همون جایزه‌ست (۱۶ به ۹) که آیتمش کوچیک‌تره و دورش بازه؛ توی ردیف‌های لمسی میاد. اگه نباشه همون image میاد
  // banner عکس بنر بزرگ بالاست (۱۲۰۰×۷۱۰، آیتم بالا سمت چپ) و shade رنگ تیره‌ی زیر نوشته‌ش
  // people چند نفر شرکت کردن و wins چند نفر برنده می‌شن (نمونه)؛ هر دو توی صفحه‌ی قرعه‌کشی میان
  raffles: [
    { id: 'iphone', featured: true, title: 'آیفون ۱۷ پرومکس', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/iphone.webp', wide: 'media/prizes/wide/iphone.webp', banner: 'media/prizes/banner/iphone.webp', shade: '#8E1440', people: 12480, wins: 1, price: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'antalya', featured: true, title: 'تور دونفره‌ی آنتالیا', desc: 'پرواز و هتل برای دو نفر.', image: 'media/prizes/antalya.webp', wide: 'media/prizes/wide/antalya.webp', banner: 'media/prizes/banner/antalya.webp', shade: '#0B478C', people: 9340, wins: 1, price: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'contact' },
    { id: 'kish', title: 'تور دونفره‌ی کیش', desc: 'پرواز و هتل برای دو نفر.', image: 'media/prizes/kish.webp', wide: 'media/prizes/wide/kish.webp', people: 4215, wins: 1, price: 50, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'contact' },
    { id: 'hotel', title: 'دو شب هتل', desc: 'دو شب اقامت توی هتل پنج‌ستاره.', image: 'media/prizes/hotel.webp', wide: 'media/prizes/wide/hotel.webp', people: 3870, wins: 3, price: 20, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
    // live: true یعنی همین الان در حال برگزاریه؛ liveImage تصویر صفحه‌ی لودینگه و stream تصویر پخش زنده (عکس یا mp4). people تعداد شرکت‌کننده‌ها و wins تعداد برنده‌هاست (نمونه). chat: false یعنی پخش زنده چت نداره؛ برای روشن شدنش همین رو بردار. عکس نمونه از Dylan Nolte، Unsplash
    { id: 'flight-gift', live: true, chat: false, title: 'پرواز رایگان', image: 'media/prizes/flight.webp', wide: 'media/prizes/wide/flight.webp', liveImage: 'media/live.svg', stream: 'media/live-photo.webp', people: 1248, wins: 5, price: 20, drawAt: '2026-12-29T20:00:00+03:30', delivery: 'code', prefix: 'TCF' },
    // چهار نمونه‌ی تموم‌شده برای «نتایج قرعه‌کشی‌های من» توی تاریخچه: برنده شده، برنده نشده، منتظر نتیجه، شرکت نکرده. winners لیست [اسم کوتاه، کد]ه؛ تا وقتی نباشه یعنی نتیجه نیومده
    { id: 'past-won', title: '۵۰۰ هزار تومان اعتبار', image: 'media/prizes/credit.webp', wide: 'media/prizes/wide/credit.webp', people: 2310, price: 20, drawAt: '2026-12-26T20:00:00+03:30', delivery: 'code', prefix: 'TC5', winners: [['مریم ص.', '8KC8D6'], ['پویا ن.', '4GGT8S'], ['تو', 'TBW5H6'], ['کیان ف.', 'B36M22'], ['ترانه د.', 'C2Y57M']] },
    { id: 'past-lost', title: 'پرواز رایگان', image: 'media/prizes/flight.webp', wide: 'media/prizes/wide/flight.webp', people: 1874, price: 20, drawAt: '2026-12-21T20:00:00+03:30', delivery: 'code', prefix: 'TCP', winners: [['نگار ک.', 'G8Z4Y7'], ['حسین ب.', 'G8D4MH'], ['الهام ج.', 'F2ZJ3Y'], ['آرش و.', 'GS9J7R'], ['زهرا ق.', 'H7YC9S']] },
    { id: 'past-wait', title: 'تشریفات فرودگاه', image: 'media/prizes/cip.webp', wide: 'media/prizes/wide/cip.webp', people: 965, wins: 5, price: 20, drawAt: '2026-12-28T20:00:00+03:30', delivery: 'code', prefix: 'TCI' },
    { id: 'past-none', title: 'بیمه‌ی مسافرتی', image: 'media/prizes/insurance.webp', wide: 'media/prizes/wide/insurance.webp', people: 1420, price: 20, drawAt: '2026-12-18T20:00:00+03:30', delivery: 'code', prefix: 'TCB', winners: [['سینا م.', 'K4M7XD'], ['لیلا ر.', 'P9WT3C'], ['حامد ی.', 'N6RB8Q'], ['شیوا گ.', 'V2HJ5E'], ['بهنام س.', 'Y7DK4L']] },
  ],
  // پیام‌های نمونه‌ی چت پخش زنده: اسم و متن. فقط با demo: true و وقتی چت روشنه نشون داده می‌شن
  liveChat: [['سارا م.', 'سلام به همه'], ['علی ر.', 'موفق باشید'], ['نگار ک.', 'کی اعلام می‌کنن؟'], ['امیر ح.', 'من ۴ تا بلیت دارم'], ['مریم ص.', 'پرواز رایگان خیلی خوبه'], ['رضا ت.', 'دفعه‌ی اولمه شرکت می‌کنم'], ['الهام ج.', 'خدا کنه کد من باشه'], ['پویا ن.', 'گوی‌ها دارن می‌چرخن'], ['زهرا ق.', 'من همیشه از سه‌کلیک می‌خرم'], ['کیان ف.', 'استرس گرفتم'], ['مینا ش.', 'به امید برد'], ['حسین ب.', 'هرکی برد مبارکش باشه']],
  // فعلاً استفاده نمی‌شه: شرکت‌کننده‌های نمونه برای ردیف متحرک صفحه‌ی لودینگ (با reel: true توی قرعه‌کشی روشن می‌شه)
  liveUsers: [['سارا م.', 'Y4P9KB'], ['علی ر.', 'BQ648R'], ['نگار ک.', 'G8Z4Y7'], ['امیر ح.', 'SWP595'], ['مریم ص.', '8KC8D6'], ['رضا ت.', 'DX87PG'], ['الهام ج.', 'F2ZJ3Y'], ['پویا ن.', '4GGT8S'], ['زهرا ق.', 'H7YC9S'], ['کیان ف.', 'B36M22'], ['مینا ش.', 'MK38N2'], ['حسین ب.', 'G8D4MH'], ['ترانه د.', 'C2Y57M'], ['آرش و.', 'GS9J7R']],
  shop: [
    { id: 'insurance', title: 'بیمه‌ی مسافرتی', desc: 'برای سفر بعدیت، تا ۱۰ روز.', image: 'media/prizes/insurance.webp', wide: 'media/prizes/wide/insurance.webp', banner: 'media/prizes/banner/insurance.webp', shade: '#253459', price: 300, delivery: 'code', prefix: 'TCB' },
    { id: 'stay', title: '۲۰٪ تخفیف هتل', desc: 'برای رزرو بعدی هتل توی سه‌کلیک.', image: 'media/prizes/hotel.webp', wide: 'media/prizes/wide/hotel.webp', banner: 'media/prizes/banner/hotel.webp', shade: '#7A3D00', price: 900, delivery: 'promo', prefix: 'TH20' },
    { id: 'credit', title: '۵۰۰ هزار تومان اعتبار', desc: 'برای پرواز، هتل یا تور بعدیت.', image: 'media/prizes/credit.webp', wide: 'media/prizes/wide/credit.webp', banner: 'media/prizes/banner/credit.webp', shade: '#12497C', price: 1200, delivery: 'code', prefix: 'TC5' },
    { id: 'cip', title: 'تشریفات فرودگاه', desc: 'ورود یک نفر به سالن تشریفات فرودگاه.', image: 'media/prizes/cip.webp', wide: 'media/prizes/wide/cip.webp', banner: 'media/prizes/banner/cip.webp', shade: '#35246B', price: 1500, delivery: 'code', prefix: 'TCI' },
  ],
  codeDays: 30,

  startUser: {
    tokens: 240, gems: 320, chances: { 'flight-gift': ['5F96YZ', 'D83Z35'], 'past-won': ['F88Z75', 'TBW5H6'], 'past-lost': ['C79X9G', '5ST6WG', 'H852BM'], 'past-wait': ['7XGG5D'], hotel: ['C79RHJ', 'X9K79B', 'KFB68T'], antalya: ['DMFC29'], iphone: ['B84N8G', 'FJSX49'] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'credit', code: 'TC5-9K3T', active: false, daysAgo: 6 }, { id: 'stay', code: 'TH20-6WQP', active: false, daysAgo: 12 }],
    past: [{ title: '۱۰٪ تخفیف پرواز', image: 'media/prizes/flight.webp', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
