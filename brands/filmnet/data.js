// همه‌ی محتوای فیلم‌نت اینجاست. متن، جایزه، قیمت و ویدیو رو همین‌جا عوض کن؛ به بقیه‌ی فایل‌ها کاری نداشته باش.
// آدرس عکس و ویدیو از همین پوشه حساب می‌شه: media/... یعنی brands/filmnet/media/...
// رنگ‌ها: main (رنگ برند), wine, amber, sand, pink, blue. استیکرها: gloves, giraffe, pass, popcorn, calendar, seats
BRANDS.filmnet = {
  name: 'فیلم‌نت', club: 'باشگاه فیلم‌نت', logo: 'art/logo.svg', favicon: 'art/popcorn.png',
  art: { strip: 'tickets', win: 'coin' }, // استیکر نوار قرعه‌کشی و صفحه‌ی آفرین

  demo: true, // انتخاب جای منو، دکمه‌ی «ریست همه‌چیز» و ابزار نمایش ته صفحه‌ی «تاریخچه». برای نسخه‌ی واقعی false کن.

  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند. کل صفحه‌ها از همین سه تا رنگ می‌گیرن.
  theme: { main: '#D32A4C', deep: '#6B1230', soft: '#F4A3B5' },

  quests: [
    {
      id: 'fight', type: 'video', color: 'main', art: 'gloves', tokens: 40, gems: 40, until: '2027-01-20',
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
      id: 'zarafeh', type: 'video', color: 'blue', art: 'giraffe', tokens: 40, gems: 40, until: '2027-01-20',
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
    {
      id: 'profile', type: 'profile', color: 'amber', art: 'pass', tokens: 100, gems: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، فیلم‌های بهتری پیشنهاد می‌دیم.',
      pick: { label: 'سه ژانر محبوبت', options: ['کمدی', 'اکشن', 'عاشقانه', 'ترسناک', 'معمایی', 'خانوادگی', 'مستند', 'انیمیشن', 'تاریخی'] },
    },
    {
      id: 'taste', type: 'survey', color: 'wine', art: 'popcorn', tokens: 100, gems: 100, until: '2027-01-20',
      title: 'سلیقه‌ت توی فیلم چیه؟', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی چیزی که دوست داری ببینی.',
      questions: [
        { q: 'امشب دلت چی می‌خواد؟', a: ['کمدی', 'اکشن', 'عاشقانه', 'ترسناک'] },
        { q: 'بیشتر با کی فیلم می‌بینی؟', a: ['تنها', 'خانواده', 'رفیق‌ها', 'دونفره'] },
        { q: 'کدوم رو زودتر پلی می‌کنی؟', a: ['فیلم', 'سریال', 'مستند', 'انیمیشن'] },
      ],
    },
    {
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 10, gems: 10, until: '2027-01-20',
      title: 'هفت روز با فیلم‌نت', kind: 'هر روز',
      desc: 'هر روز یه سر به فیلم‌نت بزن و جایزه‌ی همون روز رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'seats', tokens: 200, gems: 100, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'FN-X7K2', share: 'با کد FN-X7K2 تو فیلم‌نت ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'main', art: 'tickets', tokens: 60, gems: 60, until: '2027-01-20',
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
  raffles: [
    { id: 'car', featured: true, title: 'ماشین صفر', desc: 'یک خودروی صفر کیلومتر، به اسم خودت.', image: 'media/prizes/car.svg', price: 100, cap: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'year', title: 'یک سال فیلم‌نت', desc: '۳۶۵ روز فیلم و سریال، بدون خرید اشتراک.', label: '۱ سال', price: 100, cap: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'code', prefix: 'FN365' },
    { id: 'phone', title: 'گوشی موبایل', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/phone.svg', price: 50, cap: 100, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'contact' },
    { id: 'console', title: 'کنسول بازی', desc: 'یک کنسول با دو تا دسته.', image: 'media/prizes/console.svg', price: 20, cap: 100, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
  ],

  // خرید مستقیم، با جم
  shop: [
    { id: 'week', title: 'یک هفته فیلم‌نت', label: '۷ روز', price: 300, delivery: 'code', prefix: 'FN7' },
    { id: 'month', title: 'یک ماه فیلم‌نت', label: '۳۰ روز', tone: 'deep', price: 900, delivery: 'code', prefix: 'FN30' },
    { id: 'cinema', title: '۲ بلیت سینما', image: 'media/prizes/cinema.svg', price: 1200, delivery: 'show', prefix: 'CN2' },
    { id: 'gift', title: 'کارت هدیه', image: 'media/prizes/giftcard.svg', price: 1500, delivery: 'show', prefix: 'GC' },
  ],
  codeDays: 30, // هر کد تا چند روز بعد از گرفتن کار می‌کنه

  // کاربر نمونه برای شروع
  startUser: {
    tokens: 240, gems: 320, chances: { console: [2210, 2211, 7304], year: [4096], car: [1187, 5530] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'week', code: 'FN7-9K3T', active: false, daysAgo: 6 }, { id: 'cinema', code: 'CN2-6WQP', active: false, daysAgo: 12 }, { id: 'gift', code: 'GC-M8RE', active: false, daysAgo: 19 }],
    past: [{ title: 'یک ماه فیلم‌نت', label: '۳۰ روز', tone: 'deep', note: 'قرعه‌کشی ۳۰ آذر، این بار برنده نشدی' }, { title: 'کارت هدیه', image: 'media/prizes/giftcard.svg', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
