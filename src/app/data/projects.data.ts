/** The nine project cards: card copy (en/ar) plus the details dialog copy. Ported 1:1 from index.html and main.js. */
export interface ProjectDetail {
  stack: string[];
  en: { t: string; d: string; w: string[] };
  ar: { t: string; d: string; w: string[] };
  img: string;
  demo: string;
  code?: string;
}

export interface Project {
  key: string;
  url: string;
  code?: string;
  img: string;
  preview: string;
  priority: boolean;
  alt: string;
  altAr: string;
  ariaLabel: string;
  ariaLabelAr: string;
  tags: string[];
  title: string;
  blurb: string;
  blurbAr: string;
  detail: ProjectDetail;
}

export const PROJECTS: Project[] = [
  {
    key: 'novadash',
    url: 'https://novadash-ahmed.vercel.app/',
    img: 'assets/img/projects/novadash.webp',
    preview: 'assets/img/projects/scroll/novadash.webp',
    priority: true,
    alt: 'Screenshot of the NovaDash analytics dashboard',
    altAr: 'لقطة شاشة من لوحة تحليلات NovaDash',
    ariaLabel: 'Open NovaDash live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع NovaDash',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
    title: 'NovaDash',
    blurb:
      'An analytics dashboard built with Angular: users, posts, audience and catalog views with charts, plus reports and settings pages, all reading from a REST API.',
    blurbAr:
      'لوحة تحليلات بـ Angular: المستخدمين والمنشورات والجمهور والكتالوج برسوم بيانية، وصفحات تقارير وإعدادات، ببيانات من REST API.',
    detail: {
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
      en: {
        t: 'NovaDash',
        d: 'An analytics dashboard built with Angular, backed by a REST API.',
        w: [
          'Users, posts, audience and catalog views',
          'Charts',
          'Reports and settings pages',
          'Data loaded from a REST API',
        ],
      },
      ar: {
        t: 'NovaDash',
        d: 'لوحة تحليلات بـ Angular مدعومة بـ REST API.',
        w: [
          'المستخدمين والمنشورات والجمهور والكتالوج',
          'رسوم بيانية',
          'صفحات تقارير وإعدادات',
          'بيانات محمّلة من REST API',
        ],
      },
      img: 'novadash',
      demo: 'https://novadash-ahmed.vercel.app/',
    },
  },
  {
    key: 'dreamhome',
    url: 'https://dreamhome-ahmed.vercel.app/',
    img: 'assets/img/projects/dreamhome.webp',
    preview: 'assets/img/projects/scroll/dreamhome.webp',
    priority: false,
    alt: 'Screenshot of the DreamHome property search page',
    altAr: 'لقطة شاشة من صفحة البحث في DreamHome',
    ariaLabel: 'Open DreamHome live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع DreamHome',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
    title: 'DreamHome',
    blurb:
      'A real estate app built with Angular: buy and rent search with city, area and price filters, property details, a saved list and a side-by-side compare.',
    blurbAr:
      'تطبيق عقارات بـ Angular: بحث بيع وإيجار بفلاتر المدينة والمساحة والسعر، وتفاصيل كل عقار، وقائمة محفوظة ومقارنة جنب لجنب.',
    detail: {
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
      en: {
        t: 'DreamHome',
        d: 'A real estate app built with Angular, backed by a REST API.',
        w: [
          'Buy and rent search with city, area and price filters',
          'Property details',
          'Saved list',
          'Side-by-side compare',
        ],
      },
      ar: {
        t: 'DreamHome',
        d: 'تطبيق عقارات بـ Angular مدعوم بـ REST API.',
        w: [
          'بحث بيع وإيجار بفلاتر المدينة والمساحة والسعر',
          'تفاصيل العقار',
          'قائمة محفوظة',
          'مقارنة جنب لجنب',
        ],
      },
      img: 'dreamhome',
      demo: 'https://dreamhome-ahmed.vercel.app/',
    },
  },
  {
    key: 'luxurystay',
    url: 'https://luxurystay-ahmed.vercel.app/',
    img: 'assets/img/projects/luxurystay.webp',
    preview: 'assets/img/projects/scroll/luxurystay.webp',
    priority: false,
    alt: 'Screenshot of the LuxuryStay hotel booking page',
    altAr: 'لقطة شاشة من صفحة حجز LuxuryStay',
    ariaLabel: 'Open LuxuryStay live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع LuxuryStay',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
    title: 'LuxuryStay',
    blurb:
      'A hotel booking app built with Angular: destination, dates, guests and rooms search, hotel listings and details, offers and saved trips.',
    blurbAr:
      'تطبيق حجز فنادق بـ Angular: بحث بالوجهة والتواريخ والضيوف والغرف، وقوائم فنادق وتفاصيلها، وعروض ورحلات محفوظة.',
    detail: {
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
      en: {
        t: 'LuxuryStay',
        d: 'A hotel booking app built with Angular, backed by a REST API.',
        w: [
          'Search by destination, dates, guests and rooms',
          'Hotel listings and details',
          'Offers',
          'Saved trips',
        ],
      },
      ar: {
        t: 'LuxuryStay',
        d: 'تطبيق حجز فنادق بـ Angular مدعوم بـ REST API.',
        w: [
          'بحث بالوجهة والتواريخ والضيوف والغرف',
          'قوائم فنادق وتفاصيلها',
          'عروض',
          'رحلات محفوظة',
        ],
      },
      img: 'luxurystay',
      demo: 'https://luxurystay-ahmed.vercel.app/',
    },
  },
  {
    key: 'taskpro',
    url: 'https://taskpro-ahmed.vercel.app/',
    img: 'assets/img/projects/taskpro.webp',
    preview: 'assets/img/projects/scroll/taskpro.webp',
    priority: false,
    alt: 'Screenshot of the TaskPro project dashboard',
    altAr: 'لقطة شاشة من لوحة مشاريع TaskPro',
    ariaLabel: 'Open TaskPro live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع TaskPro',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
    title: 'TaskPro',
    blurb:
      'A project management app built with Angular: a dashboard with live counts, a task board, and projects, team and calendar views on a REST API.',
    blurbAr:
      'تطبيق إدارة مهام بـ Angular: لوحة بأرقام حيّة، وبورد مهام، ومشاريع، وفريق، وتقويم، ببيانات من REST API.',
    detail: {
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
      en: {
        t: 'TaskPro',
        d: 'A project management app built with Angular, backed by a REST API.',
        w: [
          'Dashboard with live counts',
          'Task board',
          'Projects, team and calendar views',
          'Data loaded from a REST API',
        ],
      },
      ar: {
        t: 'TaskPro',
        d: 'تطبيق إدارة مهام بـ Angular مدعوم بـ REST API.',
        w: ['لوحة بأرقام حيّة', 'بورد مهام', 'مشاريع وفريق وتقويم', 'بيانات محمّلة من REST API'],
      },
      img: 'taskpro',
      demo: 'https://taskpro-ahmed.vercel.app/',
    },
  },
  {
    key: 'freshcart',
    url: 'https://freshcart-ahmed.vercel.app/',
    img: 'assets/img/projects/freshcart.webp',
    preview: 'assets/img/projects/scroll/freshcart.webp',
    priority: true,
    alt: 'Screenshot of the FreshCart products page',
    altAr: 'لقطة شاشة من صفحة منتجات FreshCart',
    ariaLabel: 'Open FreshCart live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع FreshCart',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
    title: 'FreshCart',
    blurb:
      'An e-commerce app built with Angular: login and registration, product browsing and a cart with add, update quantity, remove and clear, backed by a REST API.',
    blurbAr:
      'تطبيق متجر إلكتروني بـ Angular: تسجيل دخول وإنشاء حساب وتصفّح المنتجات وسلة (إضافة وتعديل الكمية وحذف وتفريغ) مدعومة بـ REST API.',
    detail: {
      stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
      en: {
        t: 'FreshCart',
        d: 'An e-commerce app built with Angular, backed by a REST API.',
        w: [
          'Login and registration',
          'Product browsing',
          'Cart: add, update quantity, remove and clear',
          'Data loaded from a REST API',
        ],
      },
      ar: {
        t: 'FreshCart',
        d: 'تطبيق متجر إلكتروني بـ Angular مدعوم بـ REST API.',
        w: [
          'تسجيل الدخول وإنشاء حساب',
          'تصفّح المنتجات',
          'السلة: إضافة وتعديل الكمية وحذف وتفريغ',
          'بيانات محمّلة من REST API',
        ],
      },
      img: 'freshcart',
      demo: 'https://freshcart-ahmed.vercel.app/',
    },
  },
  {
    key: 'gameverse',
    url: 'https://a7medmano.github.io/GameVerse/',
    code: 'https://github.com/a7medmano/GameVerse',
    img: 'assets/img/projects/gameverse.webp',
    preview: 'assets/img/projects/scroll/gameverse.webp',
    priority: true,
    alt: 'Screenshot of the GameVerse game listing',
    altAr: 'لقطة شاشة من قائمة ألعاب GameVerse',
    ariaLabel: 'Open GameVerse live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع GameVerse',
    tags: ['JavaScript', 'OOP', 'Bootstrap', 'REST API'],
    title: 'GameVerse',
    blurb:
      'A game discovery and reviews app in vanilla JavaScript with an OOP architecture, live data from a REST API and loading and error states.',
    blurbAr:
      'تطبيق لاكتشاف الألعاب وتقييماتها بـ JavaScript خالصة وبنية كائنية، ببيانات حيّة من REST API وحالات تحميل وخطأ.',
    detail: {
      stack: ['JavaScript', 'OOP', 'Bootstrap', 'REST API'],
      en: {
        t: 'GameVerse',
        d: 'A game discovery and reviews app in vanilla JavaScript.',
        w: [
          'Game discovery and reviews',
          'OOP architecture',
          'Live data from a REST API',
          'Loading and error states',
        ],
      },
      ar: {
        t: 'GameVerse',
        d: 'تطبيق لاكتشاف الألعاب وتقييماتها بـ JavaScript خالصة.',
        w: [
          'اكتشاف الألعاب وتقييماتها',
          'بنية كائنية (OOP)',
          'بيانات حيّة من REST API',
          'حالات تحميل وخطأ',
        ],
      },
      img: 'gameverse',
      demo: 'https://a7medmano.github.io/GameVerse/',
      code: 'https://github.com/a7medmano/GameVerse',
    },
  },
  {
    key: 'weather',
    url: 'https://a7medmano.github.io/Weather-APP/',
    code: 'https://github.com/a7medmano/Weather-APP',
    img: 'assets/img/projects/weather.webp',
    preview: 'assets/img/projects/scroll/weatherapp.webp',
    priority: false,
    alt: 'Screenshot of the WeatherApp search page',
    altAr: 'لقطة شاشة من صفحة بحث WeatherApp',
    ariaLabel: 'Open WeatherApp live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع WeatherApp',
    tags: ['JavaScript', 'OpenWeather API', 'CSS'],
    title: 'WeatherApp',
    blurb:
      'A weather app that pulls live conditions from the OpenWeather API. Search updates the view and failed requests show a clear message.',
    blurbAr:
      'تطبيق طقس يجلب الحالة الحالية من OpenWeather API. البحث يحدّث العرض، والطلبات الفاشلة تُظهر رسالة واضحة.',
    detail: {
      stack: ['JavaScript', 'OpenWeather API', 'CSS'],
      en: {
        t: 'WeatherApp',
        d: 'A weather app that pulls live conditions from the OpenWeather API.',
        w: [
          'Live conditions from the OpenWeather API',
          'Search updates the view',
          'Failed requests show a clear message',
        ],
      },
      ar: {
        t: 'WeatherApp',
        d: 'تطبيق طقس يجلب الحالة الحالية من OpenWeather API.',
        w: [
          'حالة الطقس الحالية من OpenWeather API',
          'البحث يحدّث العرض',
          'الطلبات الفاشلة تُظهر رسالة واضحة',
        ],
      },
      img: 'weather',
      demo: 'https://a7medmano.github.io/Weather-APP/',
      code: 'https://github.com/a7medmano/Weather-APP',
    },
  },
  {
    key: 'mealify',
    url: 'https://a7medmano.github.io/Mealify-Website/',
    code: 'https://github.com/a7medmano/Mealify-Website',
    img: 'assets/img/projects/mealify.webp',
    preview: 'assets/img/projects/scroll/mealify.webp',
    priority: false,
    alt: 'Screenshot of the Mealify restaurant landing page',
    altAr: 'لقطة شاشة من الصفحة الرئيسية لـ Mealify',
    ariaLabel: 'Open Mealify live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع Mealify',
    tags: ['HTML', 'CSS', 'JavaScript'],
    title: 'Mealify',
    blurb:
      'A responsive restaurant landing page with a light and dark theme that remembers your choice, a loading screen and validated front-end forms.',
    blurbAr:
      'صفحة هبوط متجاوبة لمطعم بثيم فاتح وداكن يتذكّر اختيارك، وشاشة تحميل ونماذج مع تحقق من المدخلات.',
    detail: {
      stack: ['HTML', 'CSS', 'JavaScript'],
      en: {
        t: 'Mealify',
        d: 'A responsive restaurant landing page.',
        w: [
          'Light and dark theme that remembers your choice',
          'Loading screen',
          'Validated front-end forms',
          'Responsive layout',
        ],
      },
      ar: {
        t: 'Mealify',
        d: 'صفحة هبوط متجاوبة لمطعم.',
        w: [
          'ثيم فاتح وداكن يتذكّر اختيارك',
          'شاشة تحميل',
          'نماذج مع تحقق من المدخلات',
          'تصميم متجاوب',
        ],
      },
      img: 'mealify',
      demo: 'https://a7medmano.github.io/Mealify-Website/',
      code: 'https://github.com/a7medmano/Mealify-Website',
    },
  },
  {
    key: 'smartlogin',
    url: 'https://a7medmano.github.io/Smart-Login/',
    code: 'https://github.com/a7medmano/Smart-Login',
    img: 'assets/img/projects/smartlogin.webp',
    preview: 'assets/img/projects/scroll/smartlogin.webp',
    priority: false,
    alt: 'Screenshot of the Smart Login System login page',
    altAr: 'لقطة شاشة من صفحة تسجيل الدخول في Smart Login System',
    ariaLabel: 'Open Smart Login System live demo',
    ariaLabelAr: 'افتح العرض المباشر لمشروع Smart Login System',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'localStorage'],
    title: 'Smart Login System',
    blurb:
      'A login and sign-up system in JavaScript: input validation, accounts stored in localStorage and a welcome page that greets the signed-in user by name.',
    blurbAr:
      'نظام تسجيل دخول وإنشاء حساب بـ JavaScript: تحقق من صحة المدخلات، وتخزين الحسابات في localStorage، وصفحة رئيسية ترحيبية باسم المستخدم.',
    detail: {
      stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'localStorage'],
      en: {
        t: 'Smart Login System',
        d: 'A login and sign-up system built with HTML, CSS and JavaScript.',
        w: [
          'Email and password validation',
          'Accounts saved in localStorage',
          'Sign-up page with a name, email and password',
          'Welcome page that greets the signed-in user',
        ],
      },
      ar: {
        t: 'Smart Login System',
        d: 'نظام تسجيل دخول وإنشاء حساب بـ HTML وCSS وJavaScript.',
        w: [
          'تحقق من صحة الإيميل والباسورد',
          'حفظ الحسابات في localStorage',
          'صفحة إنشاء حساب بالاسم والإيميل والباسورد',
          'صفحة رئيسية ترحيبية باسم المستخدم',
        ],
      },
      img: 'smartlogin',
      demo: 'https://a7medmano.github.io/Smart-Login/',
      code: 'https://github.com/a7medmano/Smart-Login',
    },
  },
];
