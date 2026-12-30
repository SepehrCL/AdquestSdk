// همه‌ی محتوای فیلم‌نت اینجاست. متن، جایزه، قیمت و ویدیو رو همین‌جا عوض کن؛ به بقیه‌ی فایل‌ها کاری نداشته باش.
// آدرس عکس و ویدیو از همین پوشه حساب می‌شه: media/... یعنی brands/filmnet/media/...
// رنگ‌ها: main (رنگ برند), wine, amber, sand, pink, blue. استیکرها: gloves, giraffe, pass, popcorn, calendar, seats
BRANDS.filmnet = {
  name: 'فیلم‌نت', club: 'باشگاه فیلم‌نت', logo: 'art/logo.svg', favicon: 'art/popcorn.png',
  art: { strip: 'tickets', win: 'coin', prize: 'prize' }, // استیکر نوار قرعه‌کشی و صفحه‌ی آفرین

  demo: true, // انتخاب جای منو، دکمه‌ی «ریست همه‌چیز» و ابزارهای نمایش، همه توی دکمه‌ی کوچیک گوشه‌ی صفحه («پنل ادمین»). برای نسخه‌ی واقعی false کن.

  wide: true, // نسخه‌ی آیپد و دسکتاپ هم داره (js/wide.js). توی نسخه‌ی نمایشی از پنل ادمین انتخاب می‌شه؛ با demo: false خودش از پهنای صفحه می‌فهمه

  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند. کل صفحه‌ها از همین سه تا رنگ می‌گیرن.
  theme: { main: '#D32A4C', deep: '#6B1230', soft: '#F4A3B5' },

  quests: [
    {
      id: 'fight', type: 'video', color: 'main', art: 'gloves', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'وقت مبارزه‌ست!',
      desc: 'تیزر رئالیتی‌شوی جدید رو ببین و به سؤال‌هاش جواب بده.',
      video: { src: 'media/fight-time.mp4', poster: 'media/fight-time.jpg', seconds: 27 },
      quiz: [ // گزینه‌ی اول همیشه جواب درسته؛ موقع نمایش جابه‌جا می‌شن.
        { q: 'میزبان «وقت مبارزه» کیه؟', a: ['پوریا پورسرخ', 'علیرضا نیکو', 'اردلان مقدم', 'مهران احمدی'] },
        { q: 'گزارش مبارزه‌ها با کیه؟', a: ['علیرضا نیکو', 'پوریا پورسرخ', 'حمیدرضا حجازی', 'نیما شعبان‌نژاد'] },
        { q: 'قسمت‌های جدید کی پخش می‌شن؟', a: ['یکشنبه‌ها ساعت ۸ شب', 'چهارشنبه‌ها ساعت ۸ شب', 'جمعه‌ها ساعت ۱۰ شب', 'هر شب ساعت ۹'] },
        { q: '«وقت مبارزه» چه جور برنامه‌ایه؟', a: ['رئالیتی‌شو', 'سریال کمدی', 'مستند حیات‌وحش', 'انیمیشن'] },
      ],
    },
    {
      id: 'zarafeh', type: 'video', color: 'blue', art: 'giraffe', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'زرافه کیه؟',
      desc: 'سریال معمایی جدید فیلم‌نت رو قبل از بقیه بشناس.',
      video: { src: 'media/zarafeh.mp4', poster: 'media/zarafeh.jpg', seconds: 28 },
      quiz: [
        { q: 'کارگردان سریال «زرافه» کیه؟', a: ['سیدجمال سیدحاتمی', 'مهران احمدی', 'نیما شعبان‌نژاد', 'اردلان مقدم'] },
        { q: 'قسمت‌های جدید «زرافه» کی میان؟', a: ['چهارشنبه‌ها ساعت ۸ شب', 'یکشنبه‌ها ساعت ۸ شب', 'جمعه‌ها ساعت ۱۰ شب', 'هر شب ساعت ۹'] },
        { q: '«زرافه» چه ژانریه؟', a: ['معمایی و جنایی', 'کمدی خانوادگی', 'عاشقانه', 'علمی‌تخیلی'] },
        { q: 'کدوم جمله توی تیزر بود؟', a: ['من هیروشیمای بعد بمبم', 'هر رازی یه قیمتی داره', 'این شهر خواب نداره', 'قهرمان بودن آسونه'] },
      ],
    },
    { // کوییز: مثل سؤال‌های ویدیوئه ولی بدون ویدیو. گزینه‌ی اول همیشه جواب درسته
      id: 'quiz', type: 'quiz', color: 'violet', art: 'quiz', prize: { id: 'free-day', title: 'یک روز اشتراک رایگان', short: 'اشتراک رایگان', desc: 'هر چی دوست داری تماشا کن.', image: 'media/prizes/day.webp', delivery: 'code' }, until: '2027-01-20',
      title: 'سینما رو چقدر بلدی؟',
      desc: 'چهار تا سؤال درباره‌ی فیلم و سینما.',
      quiz: [
        { q: 'اولین اسکار سینمای ایران رو کدوم فیلم گرفت؟', a: ['جدایی نادر از سیمین', 'فروشنده', 'بچه‌های آسمان', 'طعم گیلاس'] },
        { q: 'کارگردان «طعم گیلاس» کیه؟', a: ['عباس کیارستمی', 'اصغر فرهادی', 'مجید مجیدی', 'داریوش مهرجویی'] },
        { q: 'کارگردان «بچه‌های آسمان» کیه؟', a: ['مجید مجیدی', 'عباس کیارستمی', 'بهرام بیضایی', 'اصغر فرهادی'] },
        { q: 'به سکانسی که بدون کات گرفته بشه چی می‌گن؟', a: ['پلان‌سکانس', 'فلاش‌بک', 'کلوزآپ', 'تیزر'] },
      ],
    },
    {
      id: 'profile', type: 'profile', color: 'amber', art: 'pass', tokens: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، فیلم‌های بهتری پیشنهاد می‌دیم.',
      pick: { label: 'سه ژانر محبوبت', options: ['کمدی', 'اکشن', 'عاشقانه', 'ترسناک', 'معمایی', 'خانوادگی', 'مستند', 'انیمیشن', 'تاریخی'] },
    },
    {
      id: 'taste', type: 'survey', color: 'wine', art: 'popcorn', gems: 100, until: '2027-01-20',
      title: 'سلیقه‌ت توی فیلم چیه؟', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی چیزی که دوست داری ببینی.',
      questions: [
        { q: 'امشب دلت چی می‌خواد؟', a: ['کمدی', 'اکشن', 'عاشقانه', 'ترسناک'] },
        { q: 'بیشتر با کی فیلم می‌بینی؟', a: ['تنها', 'خانواده', 'رفیق‌ها', 'دونفره'] },
        { q: 'کدوم رو زودتر پلی می‌کنی؟', a: ['فیلم', 'سریال', 'مستند', 'انیمیشن'] },
      ],
    },
    { // tokens و gems جایزه‌ی بزرگ روز هفتمه و باید از همه‌ی مأموریت‌ها بیشتر باشه؛ day جایزه‌ی کوچیک هر روزه (توکن، جم یا هر دو)
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 300, gems: 300, day: { tokens: 5 }, until: '2027-01-20',
      title: 'هفت روز با فیلم‌نت', kind: 'هر روز',
      desc: 'هر روز یه سر به فیلم‌نت بزن و جایزه‌ت رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'seats', tokens: 200, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'FN-X7K2', share: 'با کد FN-X7K2 تو فیلم‌نت ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'main', art: 'tickets', gems: 60, until: '2027-01-20',
      title: 'باشگاه رو بهتر کنیم', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی خود باشگاه.',
      questions: [
        { q: 'کدوم بخش باشگاه رو بیشتر دوست داری؟', a: ['مأموریت‌ها', 'قرعه‌کشی', 'فروشگاه جم', 'ویدیوها'] },
        { q: 'چند وقت یه بار سر می‌زنی؟', a: ['هر روز', 'چند بار در هفته', 'هفته‌ای یه بار', 'هر وقت یادم بیفته'] },
        { q: 'دوست داری چی بیشتر بشه؟', a: ['جایزه', 'مأموریت', 'قرعه‌کشی', 'ویدیو'] },
      ],
    },
  ],

  // جایزه‌ها. هر جایزه یکی از این دو تا رو داره:
  //   image: عکس، گیف یا ویدیوی کوتاه (jpg, png, webp, svg, gif, mp4)، نسبت ۴:۳، جایزه وسط کادر
  //   label: اگه عکس نداره، یه متن کوتاه مثل '۷ روز' روی رنگ برند. (tone: main, deep, soft)
  // delivery: code = کد فعال‌سازی، show = کد رو نشون می‌ده، contact = برای تحویل تماس می‌گیریم

  // قرعه‌کشی‌ها، با توکن. اونی که featured داره بزرگ نشون داده می‌شه.
  // مینی‌گیم‌ها، زیر لیست مأموریت‌ها. type نوع بازیه: fly (بزن تا بپره؛ player شکل بازیکنه: car، rocket، gold یا plane)،
  // catch (سطل رو بکش زیر سکه‌ها؛ drop عکس سکه‌ست) یا tower (بلوک‌ها رو روی هم بنداز؛ block شکل بلوکه: film، box، chain، gold یا hotel).
  // color رنگ کارت، جدول و آسمون بازیه؛ اگه آسمونش باید رنگ دیگه‌ای باشه sky بذار. hint متن راهنمای صفحه‌ی شروعه. board بازیکن‌های نمونه‌ی جدول امتیازهاست: اسم کوتاه و امتیاز
  games: [
    { id: 'car', type: 'fly', player: 'car', color: 'blue', title: 'ماشین پرنده', desc: 'بپر و سکه جمع کن', hint: 'بزن روی صفحه تا ماشین بپره.', board: [['سارا م.', 64], ['علی ر.', 51], ['نگار ک.', 47], ['امیر ح.', 38], ['مریم ص.', 33], ['رضا ت.', 26], ['الهام ج.', 19], ['پویا ن.', 14], ['زهرا ق.', 9], ['کیان ف.', 5]] },
    { id: 'coins', type: 'catch', color: 'violet', title: 'باران سکه', desc: 'سکه‌ها رو با سطل بگیر', board: [['مینا ش.', 72], ['پویا ن.', 63], ['سارا م.', 55], ['حسین ب.', 46], ['ترانه د.', 37], ['علی ر.', 29], ['آرش و.', 22], ['مریم ص.', 16], ['امیر ح.', 11], ['الهام ج.', 6]] },
    { id: 'tower', type: 'tower', block: 'film', color: 'main', title: 'برج فیلم', desc: 'نوارهای فیلم رو روی هم بچین', hint: 'بزن روی صفحه تا نوار فیلم بیفته روی برج.', board: [['نگار ک.', 42], ['کیان ف.', 36], ['آرش و.', 31], ['مینا ش.', 27], ['رضا ت.', 22], ['زهرا ق.', 18], ['سارا م.', 14], ['حسین ب.', 10], ['ترانه د.', 7], ['علی ر.', 3]] },
  ],
  // جایزه‌ی هفتگی جدول هر بازی، به ترتیب از نفر اول؛ هر کدوم توکن، جم یا هر دو. به تعداد همین لیست جایزه داده می‌شه. یه بازی می‌تونه prizes خودش رو داشته باشه
  gamePrizes: [{ tokens: 400, gems: 400 }, { tokens: 300, gems: 300 }, { tokens: 200, gems: 200 }, { tokens: 200 }, { gems: 150 }, { tokens: 150 }, { gems: 100 }, { tokens: 100 }, { gems: 50 }, { tokens: 50 }],

  paperTickets: true, // «بلیت‌های من» به شکل بلیت کاغذی؛ با برداشتن این خط، برمی‌گرده به کادرهای کوچیک
  prizeRows: true, // توی هر دو تب جوایز (قرعه‌کشی و فروشگاه جم) بنرها بالا و زیرش یه ردیف کارت لمسی. برای برگشتن به نسخه‌ی اول، این خط رو پاک کن
  // wide عکس افقی همون جایزه‌ست (۱۶ به ۹) که آیتمش کوچیک‌تره و دورش بازه؛ توی ردیف‌های لمسی میاد. اگه نباشه همون image میاد
  // people چند نفر شرکت کردن و wins چند نفر برنده می‌شن (نمونه)؛ هر دو توی صفحه‌ی قرعه‌کشی میان
  raffles: [
    { id: 'car', featured: true, title: 'ماشین صفر', desc: 'یک خودروی صفر کیلومتر، به اسم خودت.', image: 'media/prizes/car.svg', wide: 'media/prizes/wide/car.svg', banner: 'media/prizes/banner/car.webp', shade: '#6B2E06', people: 12480, wins: 1, price: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'year', title: 'یک سال فیلم‌نت', desc: '۳۶۵ روز فیلم و سریال، بدون خرید اشتراک.', image: 'media/prizes/year.webp', wide: 'media/prizes/wide/year.webp', people: 6340, wins: 10, price: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'code', prefix: 'FN365' },
    { id: 'phone', featured: true, title: 'گوشی موبایل', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/phone.svg', wide: 'media/prizes/wide/phone.svg', people: 4215, wins: 3, price: 50, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'contact' },
    { id: 'console', title: 'کنسول بازی', desc: 'یک کنسول با دو تا دسته.', image: 'media/prizes/console.svg', wide: 'media/prizes/wide/console.svg', people: 3870, wins: 2, price: 20, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
    // live: true یعنی همین الان در حال برگزاریه؛ liveImage تصویر صفحه‌ی لودینگه و stream تصویر پخش زنده (عکس یا mp4). people تعداد شرکت‌کننده‌ها و wins تعداد برنده‌هاست (نمونه). chat: false یعنی پخش زنده چت نداره؛ برای روشن شدنش همین رو بردار. عکس نمونه از Dylan Nolte، Unsplash
    { id: 'months', live: true, chat: false, title: '۳ ماه فیلم‌نت', image: 'media/prizes/months-3.webp', wide: 'media/prizes/wide/months-3.webp', liveImage: 'media/live.svg', stream: 'media/live-photo.webp', people: 1248, wins: 5, price: 20, drawAt: '2026-12-29T20:00:00+03:30', delivery: 'code', prefix: 'FN90' },
    // چهار نمونه‌ی تموم‌شده برای «نتایج قرعه‌کشی‌های من» توی تاریخچه: برنده شده، برنده نشده، منتظر نتیجه، شرکت نکرده. winners لیست [اسم کوتاه، کد]ه؛ تا وقتی نباشه یعنی نتیجه نیومده
    { id: 'past-won', title: '۶ ماه فیلم‌نت', image: 'media/prizes/months-6.webp', wide: 'media/prizes/wide/months-6.webp', people: 2310, price: 20, drawAt: '2026-12-26T20:00:00+03:30', delivery: 'code', prefix: 'FN180', winners: [['مریم ص.', '8KC8D6'], ['پویا ن.', '4GGT8S'], ['تو', 'TBW5H6'], ['کیان ف.', 'B36M22'], ['ترانه د.', 'C2Y57M']] },
    { id: 'past-lost', title: 'کارت هدیه', image: 'media/prizes/giftcard.svg', wide: 'media/prizes/wide/giftcard.svg', people: 1874, price: 20, drawAt: '2026-12-21T20:00:00+03:30', delivery: 'code', prefix: 'GC', winners: [['نگار ک.', 'G8Z4Y7'], ['حسین ب.', 'G8D4MH'], ['الهام ج.', 'F2ZJ3Y'], ['آرش و.', 'GS9J7R'], ['زهرا ق.', 'H7YC9S']] },
    { id: 'past-wait', title: 'یک ماه فیلم‌نت', image: 'media/prizes/month.webp', wide: 'media/prizes/wide/month.webp', people: 965, wins: 5, price: 20, drawAt: '2026-12-28T20:00:00+03:30', delivery: 'code', prefix: 'FN30' },
    { id: 'past-none', title: '۲ بلیت سینما', image: 'media/prizes/cinema.svg', wide: 'media/prizes/wide/cinema.svg', people: 1420, price: 20, drawAt: '2026-12-18T20:00:00+03:30', delivery: 'code', prefix: 'CN', winners: [['سینا م.', 'K4M7XD'], ['لیلا ر.', 'P9WT3C'], ['حامد ی.', 'N6RB8Q'], ['شیوا گ.', 'V2HJ5E'], ['بهنام س.', 'Y7DK4L']] },
  ],
  // پیام‌های نمونه‌ی چت پخش زنده: اسم و متن. فقط با demo: true نشون داده می‌شن
  liveChat: [['سارا م.', 'سلام به همه'], ['علی ر.', 'موفق باشید'], ['نگار ک.', 'کی اعلام می‌کنن؟'], ['امیر ح.', 'من ۴ تا بلیت دارم'], ['مریم ص.', '۳ ماه خیلی خوبه'], ['رضا ت.', 'دفعه‌ی اولمه شرکت می‌کنم'], ['الهام ج.', 'خدا کنه کد من باشه'], ['پویا ن.', 'گوی‌ها دارن می‌چرخن'], ['زهرا ق.', 'من هر شب فیلم می‌بینم'], ['کیان ف.', 'استرس گرفتم'], ['مینا ش.', 'به امید برد'], ['حسین ب.', 'هرکی برد مبارکش باشه']],
  // فعلاً استفاده نمی‌شه: شرکت‌کننده‌های نمونه برای ردیف متحرک صفحه‌ی لودینگ (با reel: true توی قرعه‌کشی روشن می‌شه): اسم کوتاه‌شده و کد قرعه‌کشی. نسخه‌ی واقعی از سرور میاد
  liveUsers: [['سارا م.', 'Y4P9KB'], ['علی ر.', 'BQ648R'], ['نگار ک.', 'G8Z4Y7'], ['امیر ح.', 'SWP595'], ['مریم ص.', '8KC8D6'], ['رضا ت.', 'DX87PG'], ['الهام ج.', 'F2ZJ3Y'], ['پویا ن.', '4GGT8S'], ['زهرا ق.', 'H7YC9S'], ['کیان ف.', 'B36M22'], ['مینا ش.', 'MK38N2'], ['حسین ب.', 'G8D4MH'], ['ترانه د.', 'C2Y57M'], ['آرش و.', 'GS9J7R']],

  // خرید مستقیم، با جم
  shop: [
    { id: 'week', title: 'یک هفته فیلم‌نت', image: 'media/prizes/week.webp', wide: 'media/prizes/wide/week.webp', banner: 'media/prizes/banner/week.webp', shade: '#7A1744', price: 300, delivery: 'code', prefix: 'FN7' },
    { id: 'month', title: 'یک ماه فیلم‌نت', image: 'media/prizes/month.webp', wide: 'media/prizes/wide/month.webp', banner: 'media/prizes/banner/month.webp', shade: '#33217A', price: 900, delivery: 'code', prefix: 'FN30' },
    { id: 'cinema', title: '۲ بلیت سینما', image: 'media/prizes/cinema.svg', wide: 'media/prizes/wide/cinema.svg', banner: 'media/prizes/banner/cinema.webp', shade: '#5E1531', price: 1200, delivery: 'show', prefix: 'CN2' },
    { id: 'gift', title: 'کارت هدیه', image: 'media/prizes/giftcard.svg', wide: 'media/prizes/wide/giftcard.svg', banner: 'media/prizes/banner/gift.webp', shade: '#0B4A3A', price: 1500, delivery: 'show', prefix: 'GC' },
  ],
  codeDays: 30, // هر کد تا چند روز بعد از گرفتن کار می‌کنه

  // کاربر نمونه برای شروع
  startUser: {
    tokens: 240, gems: 320, chances: { months: ['5F96YZ', 'D83Z35'], 'past-won': ['F88Z75', 'TBW5H6'], 'past-lost': ['C79X9G', '5ST6WG', 'H852BM'], 'past-wait': ['7XGG5D'], console: ['C79RHJ', 'X9K79B', 'KFB68T'], year: ['DMFC29'], car: ['B84N8G', 'FJSX49'] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'month', code: 'FN30-9K3T', active: false, daysAgo: 6 }, { id: 'cinema', code: 'CN2-6WQP', active: false, daysAgo: 12 }],
    past: [{ title: 'یک بلیت سینما', image: 'media/prizes/cinema.svg', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
