// همه‌ی محتوای تپسی اینجاست. قالب صفحه‌ها همون قالب فیلم‌نته؛ فقط متن، رنگ، آیکون، ویدیو و جایزه‌ها فرق داره.
// رنگ‌ها و لوگو از کتاب برند رسمی تپسی: https://tapsi.ir/brandbook
// رنگ کارت‌ها: main (نارنجی), blue (فیروزه‌ای), amber (کهربایی), wine و violet (سرمه‌ای), sand (شنی), pink (هلویی). آیکون‌ها: پوشه‌ی art
BRANDS.tapsi = {
  name: 'تپسی', club: 'باشگاه تپسی', logo: 'art/logo.svg', logoOnMain: 'art/logo-white.svg', favicon: 'art/icon.svg',
  art: { strip: 'ticket', win: 'coin', prize: 'prize' }, artType: 'webp', artStyle: '3d', questIcon: 'route',

  demo: true, // انتخاب برند و جای منو، دکمه‌ی «ریست همه‌چیز» و ابزارهای نمایش، همه توی دکمه‌ی کوچیک گوشه‌ی صفحه («پنل ادمین»). برای نسخه‌ی واقعی false کن.

  wide: true, // نسخه‌ی آیپد و دسکتاپ هم داره (js/wide.js). توی نسخه‌ی نمایشی از پنل ادمین انتخاب می‌شه؛ با demo: false خودش از پهنای صفحه می‌فهمه
  menu: 'bottom', // جای منو: bottom (پایین صفحه) یا top (بالا، زیر لوگو)

  // رنگ برند: نارنجی روشن #F15623، سرمه‌ای تیره #172549، کهربایی #FFC247، فیروزه‌ای #18B7A6، طلایی شنی #DBD3A9
  theme: { main: '#F15623', deep: '#172549', soft: '#FFC4AD' },
  // تپسی اپ روشنیه: صفحه‌ی سفید، کارت خاکستری خنثی با لبه‌ی ظریف، نوشته‌ی سرمه‌ای. دارک نکنش.
  tone: 'light',
  look: {
    night: '#FFFFFF', surf: '#FFFFFF', flat: '#F7F8F8', line: '#E4E6E8', ink: '#172549', mute: '#525E78', dark: '#172549',
    amber: '#FFC247', cream: '#FFFFFF', sand: '#DBD3A9', blue: '#0E8F84', violet: '#172549', good: '#7FDDA3',
    'out-bg': '#E3E7ED', frame: '#FFFFFF', bar: '#FFFFFF', s1: '#F7F8FA', s2: '#EFF0F1', s3: '#EFF0F1', s35: '#EFF0F1', s4: '#E5E7E9', s5: '#C9D0DC', s6: '#AEB7C7', off: '#737D92',
    glass: 'rgba(255,255,255,.94)', glass2: 'rgba(255,255,255,.94)', have: 'rgba(255,255,255,.95)', scrim: 'rgba(16,26,54,.45)', ink2: '#525E78', drop: 'rgba(23,37,73,.22)', sep: '#E4E6E8', track: '#DFE2E4', focus: '#2A4187', slot: '#172549', veil: 'rgba(16,26,54,.7)',
    card: '#F3F4F4', 'card-b': '#E0E2E3', // کارت‌هایی که می‌شه روشون زد: زمینه، خط دور
    'on-dark': '#FFFFFF', 'on-glass': '#172549', hi: '#C23C0C', 'have-t': '#C23C0C', link: '#C23C0C', bad: '#C62F22', cost: '#C62F22', wait: '#9E6500', 'bad-bg': '#FCE4E1', 'good-t': '#177A3E', tick: '#DCF5E5',
    tint: '#FFE6DB', pick: '#F15623', 'pick-bg': '#FFF1EA', 'tile-pick': '#F15623', toast: '#172549', 'toast-t': '#FFFFFF',
    'main-bg': 'linear-gradient(165deg, #F8703C 0%, #F15623 30%, #D92D0B 100%)', btn: 'linear-gradient(180deg, #F05320, #DB3B0B)',
    // به‌جای نور پروژکتور سینما، خط‌های مورب حرکت
    beam: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23fff'%3E%3Cpath opacity='.13' d='M-40 262C90 190 230 96 420 26 412 78 372 112 300 128Z'/%3E%3Cpath opacity='.09' d='M-60 150C30 92 130 30 250-22 240 26 204 48 150 62Z'/%3E%3Cpath opacity='.08' d='M90 344C190 276 300 220 440 176 428 226 392 250 330 264Z'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    beam2: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 360 300' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='%23F15623'%3E%3Cpath opacity='.13' d='M-40 262C90 190 230 96 420 26 412 78 372 112 300 128Z'/%3E%3Cpath opacity='.09' d='M-60 150C30 92 130 30 250-22 240 26 204 48 150 62Z'/%3E%3Cpath opacity='.08' d='M90 344C190 276 300 220 440 176 428 226 392 250 330 264Z'/%3E%3C/g%3E%3C/svg%3E") center / cover no-repeat`,
    'beam-clip': 'none', 'beam-inset': '-14%',
    // نوار «هفت روز» به‌جای فیلم، خط‌کشی خیابونه
    'stub-line': '#F15623',
    title: 'VazirBlack, Vazir, Tahoma, sans-serif',
  },

  quests: [
    {
      id: 'new', type: 'video', color: 'main', art: 'car', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'تپسی جدید رو دیدی؟',
      desc: 'ویدیوی کوتاهش رو ببین و به سؤال‌هاش جواب بده.',
      video: { src: 'media/tapsi-new.mp4', poster: 'media/tapsi-new.jpg', seconds: 21 },
      quiz: [ // گزینه‌ی اول همیشه جواب درسته؛ موقع نمایش جابه‌جا می‌شن.
        { q: 'شعار جدید تپسی کدومه؟', a: ['سریع‌تر، هوشمندتر، تپسی‌تر', 'شهر به فرمان تو', 'همیشه یه قدم جلوتر', 'مقصد با ما'] },
        { q: 'نشانه‌ی جدید تپسی از کجا اومده؟', a: ['خط‌کشی خیابون‌ها', 'موج دریا', 'بال پرنده', 'چراغ راهنما'] },
        { q: 'دو رنگ اصلی تپسی کدومه؟', a: ['نارنجی و سرمه‌ای', 'زرد و مشکی', 'سبز و سفید', 'قرمز و طلایی'] },
        { q: 'با کدوم سرویس غذا سفارش می‌دی؟', a: ['تپسی‌فود', 'تپسی‌باکس', 'تپسی‌گاراژ', 'تپسی‌دکتر'] },
      ],
    },
    {
      id: 'intercity', type: 'video', color: 'blue', art: 'intercity', tokens: 150, gems: 150, until: '2027-01-20',
      title: 'سفر بین‌شهری چیه؟',
      desc: 'ببین چطوری با تپسی می‌تونی بری یه شهر دیگه.',
      video: { src: 'media/intercity.mp4', poster: 'media/intercity.jpg', seconds: 19 },
      quiz: [
        { q: 'برای سفر به یه شهر دیگه، کدوم بخش رو می‌زنی؟', a: ['بین شهری', 'ارسال بسته', 'گاراژ', 'سوپرمارکت'] },
        { q: 'با تپسی بین‌شهری تا چند کیلومتر می‌شه رفت؟', a: ['تا ۵۰۰ کیلومتر', 'تا ۵۰ کیلومتر', 'تا ۱۵۰ کیلومتر', 'تا ۲۰۰۰ کیلومتر'] },
        { q: 'قبل از سفر، هویت کی چک می‌شه؟', a: ['راننده و مسافر', 'فقط راننده', 'فقط مسافر', 'هیچ‌کدوم'] },
      ],
    },
    { // کوییز: مثل سؤال‌های ویدیوئه ولی بدون ویدیو. گزینه‌ی اول همیشه جواب درسته
      id: 'quiz', type: 'quiz', color: 'wine', art: 'quiz', prize: { id: 'free-ride', title: 'یک سفر رایگان', short: '۱ سفر رایگان', desc: 'سفر بعدیت با تپسی رایگانه.', image: 'media/prizes/trip.webp', delivery: 'auto' }, until: '2027-01-20',
      title: 'تهران رو چقدر بلدی؟',
      desc: 'چهار تا سؤال درباره‌ی جاهای معروف تهران.',
      quiz: [
        { q: 'بلندترین برج تهران کدومه؟', a: ['برج میلاد', 'برج آزادی', 'برج طغرل', 'برج سفید'] },
        { q: 'اسم قبلی برج آزادی چی بود؟', a: ['شهیاد', 'میلاد', 'تهران', 'البرز'] },
        { q: 'طولانی‌ترین خیابون تهران کدومه؟', a: ['ولیعصر', 'انقلاب', 'شریعتی', 'فردوسی'] },
        { q: 'پل طبیعت پارک طالقانی رو به کجا وصل می‌کنه؟', a: ['پارک آب‌وآتش', 'پارک ملت', 'پارک لاله', 'پارک چیتگر'] },
      ],
    },
    {
      id: 'profile', type: 'profile', color: 'amber', art: 'shield', tokens: 100, until: '2027-01-20',
      title: 'پروفایلت رو کامل کن', kind: 'پروفایل',
      desc: 'وقتی بشناسیمت، پیشنهادهای بهتری برات میاریم.',
      pick: { label: 'سه سرویس محبوبت', options: ['سفر شهری', 'بین‌شهری', 'تپسی‌فود', 'تپسی‌مارکت', 'تپسی‌شاپ', 'ارسال بسته', 'پزشک و دارو', 'گاراژ', 'خرید طلا'] },
    },
    {
      id: 'taste', type: 'survey', color: 'violet', art: 'chat', gems: 100, until: '2027-01-20',
      title: 'با تپسی چیکار می‌کنی؟', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی روزمره‌ت با تپسی.',
      questions: [
        { q: 'بیشتر سراغ کدوم سرویس می‌ری؟', a: ['سفر', 'غذا', 'سوپرمارکت', 'فروشگاه'] },
        { q: 'بیشتر کی سوار تپسی می‌شی؟', a: ['صبح زود', 'وسط روز', 'عصر', 'آخر شب'] },
        { q: 'دوست داری جایزه‌ت چی باشه؟', a: ['سفر رایگان', 'تخفیف غذا', 'اعتبار', 'خرید رایگان'] },
      ],
    },
    { // tokens و gems جایزه‌ی بزرگ روز هفتمه و باید از همه‌ی مأموریت‌ها بیشتر باشه؛ day جایزه‌ی کوچیک هر روزه (توکن، جم یا هر دو)
      id: 'daily', type: 'daily', color: 'sand', art: 'calendar', tokens: 300, gems: 300, day: { tokens: 5 }, until: '2027-01-20',
      title: 'هفت روز با تپسی', kind: 'هر روز',
      desc: 'هر روز یه سر به تپسی بزن و جایزه‌ت رو بگیر.',
    },
    {
      id: 'invite', type: 'invite', color: 'pink', art: 'gift', tokens: 200, until: '2027-01-20',
      title: 'رفیقت رو بیار', kind: 'دعوت از دوستان',
      desc: 'هر دوستی که با کد تو ثبت‌نام کنه، برات جایزه میاره.',
      code: 'TP-X7K2', share: 'با کد TP-X7K2 تو تپسی ثبت‌نام کن تا هر دومون جایزه بگیریم.',
    },
    {
      id: 'club', type: 'survey', color: 'pink', art: 'scooter', gems: 60, until: '2027-01-20',
      title: 'باشگاه رو بهتر کنیم', kind: 'نظرسنجی',
      desc: 'سه تا سؤال کوتاه درباره‌ی خود باشگاه.',
      questions: [
        { q: 'کدوم بخش باشگاه رو بیشتر دوست داری؟', a: ['مأموریت‌ها', 'قرعه‌کشی', 'فروشگاه جم', 'ویدیوها'] },
        { q: 'چند وقت یه بار سر می‌زنی؟', a: ['هر روز', 'چند بار در هفته', 'هفته‌ای یه بار', 'هر وقت یادم بیفته'] },
        { q: 'دوست داری چی بیشتر بشه؟', a: ['جایزه', 'مأموریت', 'قرعه‌کشی', 'ویدیو'] },
      ],
    },
  ],

  // جایزه‌ها، قیمت‌ها و سقف تخفیف‌ها نمونه‌ان. توضیح گزینه‌ها توی راهنما هست.
  // delivery: code = کد فعال‌سازی، promo = کد تخفیف موقع سفارش، contact = برای تحویل تماس می‌گیریم
  // مینی‌گیم‌ها، زیر لیست مأموریت‌ها. type نوع بازیه: fly (بزن تا بپره؛ player شکل بازیکنه: car، rocket، gold یا plane)،
  // catch (سطل رو بکش زیر سکه‌ها؛ drop عکس سکه‌ست) یا tower (بلوک‌ها رو روی هم بنداز؛ block شکل بلوکه: film، box، chain، gold یا hotel).
  // color رنگ کارت، جدول و آسمون بازیه؛ اگه آسمونش باید رنگ دیگه‌ای باشه sky بذار. hint متن راهنمای صفحه‌ی شروعه. board بازیکن‌های نمونه‌ی جدول امتیازهاست: اسم کوتاه و امتیاز
  games: [
    { id: 'car', type: 'fly', player: 'car', color: 'blue', title: 'ماشین پرنده', desc: 'بپر و سکه جمع کن', hint: 'بزن روی صفحه تا ماشین بپره.', board: [['سارا م.', 64], ['علی ر.', 51], ['نگار ک.', 47], ['امیر ح.', 38], ['مریم ص.', 33], ['رضا ت.', 26], ['الهام ج.', 19], ['پویا ن.', 14], ['زهرا ق.', 9], ['کیان ف.', 5]] },
    { id: 'coins', type: 'catch', color: 'violet', sky: '#3557B8', title: 'باران سکه', desc: 'سکه‌ها رو با سطل بگیر', board: [['مینا ش.', 72], ['پویا ن.', 63], ['سارا م.', 55], ['حسین ب.', 46], ['ترانه د.', 37], ['علی ر.', 29], ['آرش و.', 22], ['مریم ص.', 16], ['امیر ح.', 11], ['الهام ج.', 6]] },
    { id: 'tower', type: 'tower', block: 'box', color: 'blue', title: 'برج بسته‌ها', desc: 'بسته‌ها رو روی هم بچین', hint: 'بزن روی صفحه تا بسته بیفته روی برج.', board: [['نگار ک.', 42], ['کیان ف.', 36], ['آرش و.', 31], ['مینا ش.', 27], ['رضا ت.', 22], ['زهرا ق.', 18], ['سارا م.', 14], ['حسین ب.', 10], ['ترانه د.', 7], ['علی ر.', 3]] },
  ],
  // جایزه‌ی هفتگی جدول هر بازی، به ترتیب از نفر اول؛ هر کدوم توکن، جم یا هر دو. به تعداد همین لیست جایزه داده می‌شه. یه بازی می‌تونه prizes خودش رو داشته باشه
  gamePrizes: [{ tokens: 400, gems: 400 }, { tokens: 300, gems: 300 }, { tokens: 200, gems: 200 }, { tokens: 200 }, { gems: 150 }, { tokens: 150 }, { gems: 100 }, { tokens: 100 }, { gems: 50 }, { tokens: 50 }],

  paperTickets: true, // «بلیت‌های من» به شکل بلیت کاغذی؛ با برداشتن این خط، برمی‌گرده به کادرهای کوچیک
  prizeRows: true, // توی هر دو تب جوایز (قرعه‌کشی و فروشگاه جم) بنرها بالا و زیرش یه ردیف کارت لمسی. برای برگشتن به نسخه‌ی اول، این خط رو پاک کن
  // wide عکس افقی همون جایزه‌ست (۱۶ به ۹) که آیتمش کوچیک‌تره و دورش بازه؛ توی ردیف‌های لمسی میاد. اگه نباشه همون image میاد
  // banner عکس بنر بزرگ بالاست (۱۲۰۰×۷۱۰، آیتم بالا سمت چپ) و shade رنگ تیره‌ی زیر نوشته‌ش
  // people چند نفر شرکت کردن و wins چند نفر برنده می‌شن (نمونه)؛ هر دو توی صفحه‌ی قرعه‌کشی میان
  raffles: [
    { id: 'iphone', featured: true, title: 'آیفون ۱۷ پرومکس', desc: 'یک گوشی نو با گارانتی.', image: 'media/prizes/iphone.webp', wide: 'media/prizes/wide/iphone.webp', banner: 'media/prizes/banner/iphone.webp', shade: '#8A2F0E', people: 12480, wins: 1, price: 100, drawAt: '2027-03-18T20:00:00+03:30', delivery: 'contact' },
    { id: 'ride', featured: true, title: 'یک ماه سفر رایگان', desc: 'سی روز سفر شهری با تپسی، مهمون ما.', image: 'media/prizes/ride.webp', wide: 'media/prizes/wide/ride.webp', banner: 'media/prizes/banner/ride.webp', shade: '#172549', people: 6340, wins: 3, price: 100, drawAt: '2027-01-20T17:10:00+03:30', delivery: 'code', prefix: 'TP30' },
    { id: 'credit', title: '۵ میلیون اعتبار', desc: '۵ میلیون تومان اعتبار کیف پول تپسی، برای هر سرویسی که بخوای.', image: 'media/prizes/credit.webp', wide: 'media/prizes/wide/credit.webp', people: 4215, wins: 2, price: 50, drawAt: '2027-02-04T20:00:00+03:30', delivery: 'code', prefix: 'TP5M' },
    { id: 'gold', title: 'یک گرم طلا', desc: 'یک گرم طلای ۱۸ عیار.', image: 'media/prizes/gold.webp', wide: 'media/prizes/wide/gold.webp', people: 3870, wins: 5, price: 20, drawAt: '2027-01-08T20:00:00+03:30', delivery: 'contact' },
    // live: true یعنی همین الان در حال برگزاریه؛ liveImage تصویر صفحه‌ی لودینگه و stream تصویر پخش زنده (عکس یا mp4). people تعداد شرکت‌کننده‌ها و wins تعداد برنده‌هاست (نمونه). chat: false یعنی پخش زنده چت نداره؛ برای روشن شدنش همین رو بردار. عکس نمونه از Dylan Nolte، Unsplash
    { id: 'trips', live: true, chat: false, title: '۱۰ سفر رایگان', image: 'media/prizes/trip.webp', wide: 'media/prizes/wide/trip.webp', liveImage: 'media/live.svg', stream: 'media/live-photo.webp', people: 1248, wins: 5, price: 20, drawAt: '2026-12-29T20:00:00+03:30', delivery: 'code', prefix: 'TP10' },
    // چهار نمونه‌ی تموم‌شده برای «نتایج قرعه‌کشی‌های من» توی تاریخچه: برنده شده، برنده نشده، منتظر نتیجه، شرکت نکرده. winners لیست [اسم کوتاه، کد]ه؛ تا وقتی نباشه یعنی نتیجه نیومده
    { id: 'past-won', title: 'یک میلیون اعتبار', image: 'media/prizes/credit.webp', wide: 'media/prizes/wide/credit.webp', people: 2310, price: 20, drawAt: '2026-12-26T20:00:00+03:30', delivery: 'code', prefix: 'TP1M', winners: [['مریم ص.', '8KC8D6'], ['پویا ن.', '4GGT8S'], ['تو', 'TBW5H6'], ['کیان ف.', 'B36M22'], ['ترانه د.', 'C2Y57M']] },
    { id: 'past-lost', title: '۵ سفر رایگان', image: 'media/prizes/trip.webp', wide: 'media/prizes/wide/trip.webp', people: 1874, price: 20, drawAt: '2026-12-21T20:00:00+03:30', delivery: 'code', prefix: 'TP05', winners: [['نگار ک.', 'G8Z4Y7'], ['حسین ب.', 'G8D4MH'], ['الهام ج.', 'F2ZJ3Y'], ['آرش و.', 'GS9J7R'], ['زهرا ق.', 'H7YC9S']] },
    { id: 'past-wait', title: 'سبد خرید رایگان', image: 'media/prizes/market.webp', wide: 'media/prizes/wide/market.webp', people: 965, wins: 5, price: 20, drawAt: '2026-12-28T20:00:00+03:30', delivery: 'code', prefix: 'TPM' },
    { id: 'past-none', title: '۵۰٪ تخفیف غذا', image: 'media/prizes/food.webp', wide: 'media/prizes/wide/food.webp', people: 1420, price: 20, drawAt: '2026-12-18T20:00:00+03:30', delivery: 'code', prefix: 'TF', winners: [['سینا م.', 'K4M7XD'], ['لیلا ر.', 'P9WT3C'], ['حامد ی.', 'N6RB8Q'], ['شیوا گ.', 'V2HJ5E'], ['بهنام س.', 'Y7DK4L']] },
  ],
  // پیام‌های نمونه‌ی چت پخش زنده: اسم و متن. فقط با demo: true نشون داده می‌شن
  liveChat: [['سارا م.', 'سلام به همه'], ['علی ر.', 'موفق باشید'], ['نگار ک.', 'کی اعلام می‌کنن؟'], ['امیر ح.', 'من ۴ تا بلیت دارم'], ['مریم ص.', '۱۰ تا سفر خیلی خوبه'], ['رضا ت.', 'دفعه‌ی اولمه شرکت می‌کنم'], ['الهام ج.', 'خدا کنه کد من باشه'], ['پویا ن.', 'گوی‌ها دارن می‌چرخن'], ['زهرا ق.', 'من هر روز با تپسی می‌رم سر کار'], ['کیان ف.', 'استرس گرفتم'], ['مینا ش.', 'به امید برد'], ['حسین ب.', 'هرکی برد مبارکش باشه']],
  // فعلاً استفاده نمی‌شه: شرکت‌کننده‌های نمونه برای ردیف متحرک صفحه‌ی لودینگ (با reel: true توی قرعه‌کشی روشن می‌شه): اسم کوتاه‌شده و کد قرعه‌کشی. نسخه‌ی واقعی از سرور میاد
  liveUsers: [['سارا م.', 'Y4P9KB'], ['علی ر.', 'BQ648R'], ['نگار ک.', 'G8Z4Y7'], ['امیر ح.', 'SWP595'], ['مریم ص.', '8KC8D6'], ['رضا ت.', 'DX87PG'], ['الهام ج.', 'F2ZJ3Y'], ['پویا ن.', '4GGT8S'], ['زهرا ق.', 'H7YC9S'], ['کیان ف.', 'B36M22'], ['مینا ش.', 'MK38N2'], ['حسین ب.', 'G8D4MH'], ['ترانه د.', 'C2Y57M'], ['آرش و.', 'GS9J7R']],
  shop: [
    { id: 'ship', title: 'ارسال رایگان', desc: 'برای ۲ سفارش بعدیت از تپسی‌شاپ.', image: 'media/prizes/ship.webp', wide: 'media/prizes/wide/ship.webp', banner: 'media/prizes/banner/ship.webp', shade: '#4C2468', price: 300, delivery: 'promo', prefix: 'TS0' },
    { id: 'food', title: '۴۰٪ تخفیف غذا', desc: 'توی تپسی‌فود، تا سقف ۱۰۰ هزار تومان، برای ۲ سفارش.', image: 'media/prizes/food.webp', wide: 'media/prizes/wide/food.webp', banner: 'media/prizes/banner/food.webp', shade: '#0C4A2B', price: 900, delivery: 'promo', prefix: 'TF40' },
    { id: 'trip', title: '۳۰٪ تخفیف سفر', desc: 'سفر شهری، تا سقف ۶۰ هزار تومان، برای ۳ سفر.', image: 'media/prizes/trip.webp', wide: 'media/prizes/wide/trip.webp', banner: 'media/prizes/banner/trip.webp', shade: '#0A464C', price: 1200, delivery: 'code', prefix: 'TR30' },
    { id: 'market', title: 'اعتبار تپسی‌مارکت', desc: '۵۰ هزار تومان، برای خرید بالای ۳۰۰ هزار تومان.', image: 'media/prizes/market.webp', wide: 'media/prizes/wide/market.webp', banner: 'media/prizes/banner/market.webp', shade: '#7A2A10', price: 1500, delivery: 'promo', prefix: 'TM50' },
  ],
  codeDays: 30,

  startUser: {
    tokens: 240, gems: 320, chances: { trips: ['5F96YZ', 'D83Z35'], 'past-won': ['F88Z75', 'TBW5H6'], 'past-lost': ['C79X9G', '5ST6WG', 'H852BM'], 'past-wait': ['7XGG5D'], gold: ['C79RHJ', 'X9K79B', 'KFB68T'], ride: ['DMFC29'], iphone: ['B84N8G', 'FJSX49'] }, dailyCount: 2, friends: 2, photo: true,
    owned: [{ id: 'trip', code: 'TR30-9K3T', active: false, daysAgo: 6 }, { id: 'food', code: 'TF40-6WQP', active: false, daysAgo: 12 }],
    past: [{ title: '۲۰٪ تخفیف غذا', image: 'media/prizes/food.webp', note: '۱۵ آذر منقضی شد' }],
    done: { club: 4 }, survey: { club: { a: [1, 0, 0] } }, // مأموریت‌هایی که قبلاً تموم شده: چند روز پیش، و جواب‌هاش
  },
};
