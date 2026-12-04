/** Answers for the keyword assistant. Ported 1:1 from the original assistant.js. */
export interface KbEntry {
  k: string[];
  a: string;
}

export const KB: KbEntry[] = [
  {
    k: ['cv', 'resume', 'download'],
    a: "You can download Ahmed's CV as a PDF with the Download CV button at the top of the page or in the contact section.",
  },
  {
    k: ['contact', 'email', 'mail', 'reach', 'hire', 'phone', 'call', 'number', 'linkedin'],
    a: 'Email: ahmedmanomano134@gmail.com. Phone: +20 111 309 8718. LinkedIn: linkedin.com/in/ahmed-ali74. GitHub: github.com/a7medmano. Email is the fastest way to reach him.',
  },
  {
    k: [
      'skill',
      'stack',
      'tech',
      'angular',
      'typescript',
      'rxjs',
      'javascript',
      'css',
      'tailwind',
      'bootstrap',
      'tools',
      'git',
    ],
    a: 'Angular, TypeScript, JavaScript (ES6+), RxJS, HTML5, CSS3, RESTful APIs, responsive design, Bootstrap, Tailwind CSS, Git, GitHub, VS Code, Visual Studio and npm. On the backend side he works with C#, .NET, Entity Framework Core, LINQ and SQL Server, and is learning ASP.NET Core, MVC and Web API.',
  },
  {
    k: ['project', 'work', 'built', 'portfolio', 'demo', 'gameverse', 'weather', 'freshcart'],
    a: 'Nine projects, all with live demos. The Angular ones are NovaDash (analytics dashboard), DreamHome (real estate search), LuxuryStay (hotel booking) and TaskPro (task management), plus FreshCart (Angular e-commerce). The rest are GameVerse (game discovery), WeatherApp (OpenWeather API), Mealify (restaurant landing page) and Smart Login System. See the Projects section.',
  },
  {
    k: ['experience', 'career', 'job', 'background', 'history', 'intern'],
    a: 'Ahmed is an Angular frontend developer. Since 2025 he has been building Angular projects on his own, after an Angular course in 2025 and a Programming Fundamentals Diploma (2024 to 2025), and he is now on the .NET path with C# and SQL Server. See the Experience section.',
  },
  {
    k: ['education', 'study', 'university', 'degree', 'college', 'school', 'bis', 'graduat'],
    a: 'He is studying Business Information Systems at Taiba Higher Institute in Cairo (2023 to 2027, expected graduation 2027).',
  },
  {
    k: ['where', 'location', 'cairo', 'live', 'based', 'remote', 'egypt'],
    a: 'Ahmed is based in Cairo, Egypt. He works in Angular on the front end and .NET on the back end.',
  },
  {
    k: ['language', 'arabic', 'english', 'speak'],
    a: 'Arabic (native) and English (professional).',
  },
  {
    k: ['available', 'open', 'role', 'looking', 'freelance'],
    a: 'He takes on project work. Get in touch by email or WhatsApp.',
  },
  {
    k: ['who', 'about', 'ahmed', 'yourself', 'you'],
    a: 'Ahmed Ali is an Angular frontend developer in Cairo working in Angular, TypeScript and .NET. He builds responsive single-page apps and cares about clean, maintainable code.',
  },
];

/** Arabic entries: [pipe-separated keywords, answer]. */
export const KB_AR: [string, string][] = [
  [
    'cv|سيرة|تحميل',
    'تقدر تحمّل السيرة الذاتية PDF من زر تحميل السيرة الذاتية أعلى الصفحة أو في قسم التواصل.',
  ],
  [
    'تواصل|ايميل|إيميل|بريد|رقم|تليفون|هاتف|واتس|لينكد',
    'الإيميل: ahmedmanomano134@gmail.com. الهاتف: ‎+20 111 309 8718. لينكدإن: linkedin.com/in/ahmed-ali74. GitHub: github.com/a7medmano. الإيميل أسرع طريقة.',
  ],
  [
    'مهار|أدوات|تقني|angular|typescript|rxjs|css',
    'Angular وTypeScript وJavaScript وRxJS وHTML5 وCSS3 وRESTful APIs والتصميم المتجاوب وBootstrap وTailwind CSS وGit وGitHub وVS Code وVisual Studio وnpm. وفي الباك إند بيشتغل بـ C# و .NET وEntity Framework Core و LINQ وSQL Server، ولسه بيتعلّم ASP.NET Core و MVC و Web API.',
  ],
  [
    'مشروع|مشاريع|اعمال|أعمال|عرض',
    'تسعة مشاريع بعروض حيّة. مشاريع Angular هي NovaDash (لوحة تحليلات) وDreamHome (بحث عقارات) وLuxuryStay (حجز فنادق) وTaskPro (إدارة مهام)، وكمان FreshCart (متجر Angular). والباقي GameVerse (اكتشاف الألعاب) وWeatherApp (الطقس) وMealify (صفحة مطعم) وSmart Login System. شوفها في قسم المشاريع.',
  ],
  [
    'خبر|وظيف|مسار',
    'أحمد مطوّر واجهات أمامية Angular. من 2025 بيبني مشاريع Angular بنفسه بعد كورس Angular ودبلومة أساسيات البرمجة (2024 إلى 2025)، ودلوقتي ماشي على مسار .NET بـ C# وSQL Server.',
  ],
  [
    'تعليم|دراس|جامع|كلية|تخرج',
    'بيدرس نظم المعلومات الإدارية في معهد طيبة العالي بالقاهرة (2023 إلى 2027).',
  ],
  [
    'فين|موقع|قاهرة|مصر|عن بعد|ريموت',
    'أحمد في القاهرة، مصر، وبيشتغل Angular في الفرونت إند و.NET في الباك إند.',
  ],
  ['لغ|عربي|انجليزي|إنجليزي', 'العربية (لغة أم) والإنجليزية (احترافي).'],
  [
    'مين|نبذة|احمد|أحمد',
    'أحمد علي مطوّر واجهات أمامية Angular في القاهرة، متخصص في Angular وTypeScript و.NET، وبيبني تطبيقات صفحة واحدة متجاوبة وكود نظيف.',
  ],
];

export const CHIPS_AR: string[] = ['المهارات', 'المشاريع', 'التواصل', 'التعليم', 'السيرة الذاتية'];
export const FB_AR =
  'أنا بجاوب بس من اللي موجود في الموقع، ومعنديش إجابة لده. جرّب تسأل عن المهارات أو المشاريع أو التعليم أو طريقة التواصل مع أحمد.';
export const HI_AR =
  'أهلًا، أنا مساعد الموقع. بجاوب من السيرة الذاتية والمهارات والمشاريع وبيانات التواصل. تحب تعرف إيه؟';
export const HI_EN =
  "Hi, I'm the assistant for this site. I answer from Ahmed's CV, skills, projects and contact details. What would you like to know?";
export const AR_Q: Record<string, string> = {
  المهارات: 'مهارات',
  المشاريع: 'مشاريع',
  التواصل: 'تواصل',
  التعليم: 'تعليم',
  'السيرة الذاتية': 'سيرة',
};
export const FALLBACK =
  "I only know what is on this site, and I don't have an answer for that. Try asking about skills, projects, education, or how to contact Ahmed.";
export const CHIPS: string[] = ['Skills', 'Projects', 'Contact', 'Education', 'Download CV'];
