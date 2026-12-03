export type CourseCategory = 'Computer skills' | 'Online income' | 'English';

export interface Course {
  id: string;
  name: string;
  nameUr: string;
  category: CourseCategory;
  monthlyFee: number; // PKR
  durationMonths: number;
  emoji: string;
  iconBgLight: string;
  iconBgDark: string;
  shortDesc: string;
  shortDescUr: string;
  fullDesc: string;
  fullDescUr: string;
  highlights: string[];
  highlightsUr: string[];
  popular?: boolean;
  riskNote?: string;
  riskNoteUr?: string;
}

export const ACADEMY_INFO = {
  name: 'Rising Star Computer Academy',
  nameUr: 'رائزنگ اسٹار کمپیوٹر اکیڈمی',
  tagline: 'Learn skills that grow your career',
  taglineUr: 'ایسے ہنر سیکھیں جو آپ کے کیریئر کو آگے بڑھائیں',
  leadership: 'Led by an M.Phil (Computer) instructor with expert tutors',
  leadershipUr: 'ایم فل (کمپیوٹر) انسٹرکٹر اور ماہر اساتذہ کی زیر نگرانی',
  primaryPhone: '03017643445',
  secondaryPhone: '03481780081',
  whatsappNumberInternational: '923017643445',
  address: 'Aligarh College 74-B, Satellite Town, RYK (Rahim Yar Khan)',
  addressShort: 'Aligarh College 74-B, Satellite Town, RYK',
  addressUr: 'علی گڑھ کالج 74-B، سیٹلائٹ ٹاؤن، رحیم یار خان',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=Aligarh+College+74-B+Satellite+Town+Rahim+Yar+Khan',
  admissionsStatus: 'Admissions Open',
  admissionsStatusUr: 'داخلے جاری ہیں',
  classModes: ['Online', 'On campus'] as const,
};

export const FEE_CONFIG = {
  admissionFee: 2000, // One-time admission fee in PKR
  proMonthlyFee: 2500, // Rising Star Pro membership monthly fee in PKR
  proDiscountRate: 0.2, // 20% off monthly course fees
  proPerks: [
    '20% off all monthly course fees',
    'Live weekly mentoring sessions',
    'Recorded lectures access',
    'Course completion certificate',
    'Guided freelance profile & client setup',
  ],
  proPerksUr: [
    'تمام کورسز کی ماہانہ فیس پر 20% رعایت',
    'ہفتہ وار لائیو مینٹرنگ سیشنز',
    'ریکارڈ شدہ لیکچرز تک رسائی',
    'کورس مکمل ہونے پر سرٹیفکیٹ',
    'فری لانسنگ اور کلائنٹ گائیڈنس',
  ],
};

/**
 * Single source of truth for all Rising Star Computer Academy courses.
 * Edit prices, durations, categories, or descriptions here to update the entire app.
 */
export const COURSES: Course[] = [
  {
    id: 'office-management',
    name: 'Office Management',
    nameUr: 'آفس مینجمنٹ',
    category: 'Computer skills',
    monthlyFee: 5000,
    durationMonths: 2,
    emoji: '💼',
    iconBgLight: '#EAF2FF',
    iconBgDark: '#1E2A4A',
    shortDesc: 'Master MS Word, Excel, PowerPoint, and practical office administration.',
    shortDescUr: 'ایم ایس ورڈ، ایکسل، پاورپوائنٹ اور دفتری امور میں مکمل مہارت۔',
    fullDesc:
      'Build rock-solid workplace readiness with hands-on training in MS Word formatting, Excel formulas and reporting, PowerPoint presentations, Urdu/English typing, and professional email communication.',
    fullDescUr:
      'ایم ایس ورڈ ڈاکیومینٹیشن، ایکسل فارمولاز، پاورپوائنٹ پریزنٹیشنز، ٹائپنگ اور دفتری خط و کتابت کی عملی تربیت حاصل کریں۔',
    highlights: ['MS Word, Excel & PowerPoint', 'Data entry & spreadsheet reporting', 'Office correspondence & printing'],
    highlightsUr: ['ورڈ، ایکسل اور پاورپوائنٹ', 'ڈیٹا انٹری اور رپورٹس', 'پروفیشنل دفتری کمیونیکیشن'],
    popular: true,
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    nameUr: 'گرافک ڈیزائننگ',
    category: 'Computer skills',
    monthlyFee: 8000,
    durationMonths: 3,
    emoji: '🎨',
    iconBgLight: '#FFF2E5',
    iconBgDark: '#3A281E',
    shortDesc: 'Create brand logos, social media posters, and print layouts with Photoshop & Illustrator.',
    shortDescUr: 'فوٹوشاپ اور السٹریٹر کے ذریعے لوگو، پوسٹرز اور برانڈ ڈیزائن بنائیں۔',
    fullDesc:
      'Learn visual hierarchy, typography, Adobe Photoshop retouching, and Adobe Illustrator vector art to design commercial branding, thumbnails, flyers, and freelance client deliverables.',
    fullDescUr:
      'کلر تھیوری، ٹائپوگرافی، ایڈوب فوٹوشاپ اور السٹریٹر کے ساتھ کمرشل برانڈنگ، پوسٹرز اور فری لانس پورٹ فولیو تیار کریں۔',
    highlights: ['Adobe Photoshop & Illustrator', 'Logo, flyer & social post design', 'Portfolio & print-ready exports'],
    highlightsUr: ['ایڈوب فوٹوشاپ اور السٹریٹر', 'لوگو اور سوشل میڈیا ڈیزائن', 'پورٹ فولیو اور پرنٹنگ گائیڈ'],
    popular: true,
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence (AI)',
    nameUr: 'آرٹیفیشل انٹیلیجنس (AI)',
    category: 'Computer skills',
    monthlyFee: 10000,
    durationMonths: 2,
    emoji: '🤖',
    iconBgLight: '#EFEAFF',
    iconBgDark: '#2A224A',
    shortDesc: 'Apply prompt engineering, AI workflows, and modern generative tools in real projects.',
    shortDescUr: 'پرامپٹ انجینئرنگ، اے آئی آٹومیشن اور جدید ٹولز کا عملی استعمال سیکھیں۔',
    fullDesc:
      'Guided directly under M.Phil computer science supervision, learn structured prompt engineering, AI content and code workflows, research automation, and practical productivity systems for work and freelancing.',
    fullDescUr:
      'ایم فل کمپیوٹر سائنس کی رہنمائی میں پرامپٹ انجینئرنگ، اے آئی ورک فلو آٹومیشن اور جدید ڈیجیٹل پروڈکٹیوٹی سسٹمز سیکھیں۔',
    highlights: ['Prompt engineering & AI workflows', 'AI image, doc & coding assistants', 'Practical automation projects'],
    highlightsUr: ['پرامپٹ انجینئرنگ اور ورک فلو', 'اے آئی اسسٹنٹس کا عملی استعمال', 'حقیقی پروجیکٹس اور آٹومیشن'],
    popular: true,
  },
  {
    id: 'web-designing',
    name: 'Web Designing',
    nameUr: 'ویب ڈیزائننگ',
    category: 'Computer skills',
    monthlyFee: 9000,
    durationMonths: 4,
    emoji: '💻',
    iconBgLight: '#E5F8F6',
    iconBgDark: '#173638',
    shortDesc: 'Design and build responsive websites using HTML5, CSS3, Tailwind, and JavaScript.',
    shortDescUr: 'HTML5، CSS3، ٹیل ونڈ اور جاوا اسکرپٹ کے ساتھ ریسپانسیو ویب سائٹس بنائیں۔',
    fullDesc:
      'Go from fundamentals to launching clean, mobile-friendly websites. Covers semantic HTML5, modern CSS Grid & Flexbox, responsive UI design, JavaScript interactivity, and deployment.',
    fullDescUr:
      'بنیادی کوڈنگ سے لے کر مکمل موبائل فرینڈلی ویب سائٹس بنانے اور شائع کرنے تک مکمل عملی تربیت۔',
    highlights: ['HTML5, CSS3 & responsive layouts', 'Interactive JavaScript fundamentals', 'Live portfolio website project'],
    highlightsUr: ['ایچ ٹی ایم ایل اور سی ایس ایس', 'جاوا اسکرپٹ اور ریسپانسیو ڈیزائن', 'لائیو پورٹ فولیو ویب سائٹ'],
    popular: true,
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    nameUr: 'سوشل میڈیا مارکیٹنگ',
    category: 'Online income',
    monthlyFee: 7000,
    durationMonths: 2,
    emoji: '📣',
    iconBgLight: '#FFEBF0',
    iconBgDark: '#3D1E2A',
    shortDesc: 'Run targeted Meta, Instagram, and TikTok ad campaigns for businesses.',
    shortDescUr: 'فیس بک، انسٹاگرام اور ٹک ٹاک ایڈز کے ذریعے کاروبار کی تشہیر کریں۔',
    fullDesc:
      'Learn audience targeting, Meta Ads Manager setup, content calendars, campaign budgeting, and conversion tracking so you can grow local brands or manage international client accounts.',
    fullDescUr:
      'آڈینس ٹارگٹنگ، میٹا ایڈز مینیجر، کنٹینٹ اسٹریٹجی اور اشتہاری مہمات چلانے کا مکمل عملی کورس۔',
    highlights: ['Meta Ads Manager & targeting', 'Content strategy & analytics', 'Client campaign reporting'],
    highlightsUr: ['میٹا ایڈز مینیجر اور ٹارگٹنگ', 'کنٹینٹ اسٹریٹجی اور تجزیہ', 'کلائنٹ کیمپین مینجمنٹ'],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    nameUr: 'ای کامرس',
    category: 'Online income',
    monthlyFee: 8000,
    durationMonths: 3,
    emoji: '🛒',
    iconBgLight: '#FFF8DF',
    iconBgDark: '#3A3218',
    shortDesc: 'Launch and manage Shopify, Daraz, and local online stores end to end.',
    shortDescUr: 'شاپفائی، دراز اور آن لائن اسٹورز کی مکمل تیاری اور سیلز مینجمنٹ۔',
    fullDesc:
      'Master product hunting, supplier sourcing, Shopify & Daraz store setup, order fulfillment, cash-on-delivery operations in Pakistan, and store conversion optimization.',
    fullDescUr:
      'پروڈکٹ ریسرچ، سورسنگ، شاپفائی اور دراز اسٹور سیٹ اپ، اور پاکستان میں آن لائن آرڈرز چلانے کی مکمل رہنمائی۔',
    highlights: ['Product hunting & sourcing', 'Shopify & Daraz store setup', 'Order management & scaling'],
    highlightsUr: ['پروڈکٹ ریسرچ اور سورسنگ', 'شاپفائی اور دراز اسٹور سیٹ اپ', 'آرڈر مینجمنٹ اور سیلز'],
    popular: true,
  },
  {
    id: 'freelancing',
    name: 'Freelancing',
    nameUr: 'فری لانسنگ',
    category: 'Online income',
    monthlyFee: 6000,
    durationMonths: 2,
    emoji: '🚀',
    iconBgLight: '#E8F7FF',
    iconBgDark: '#1A3142',
    shortDesc: 'Win clients on Fiverr and Upwork with strong profiles, proposals, and delivery.',
    shortDescUr: 'فائیور اور اپ ورک پر پروفائل، گگز اور کلائنٹس حاصل کرنے کے طریقے۔',
    fullDesc:
      'Learn how to position your skill, write clear winning proposals, optimize Fiverr gigs, communicate professionally with global buyers, and receive international payments safely in Pakistan.',
    fullDescUr:
      'فائیور گگ رینکنگ، اپ ورک پروپوزل رائٹنگ، کلائنٹ کمیونیکیشن اور پاکستان میں پیمنٹ وصول کرنے کے محفوظ طریقے۔',
    highlights: ['Fiverr & Upwork optimization', 'Winning proposal writing', 'Client communication & payouts'],
    highlightsUr: ['فائیور اور اپ ورک پروفائلز', 'مؤثر پروپوزل رائٹنگ', 'کلائنٹ ہینڈلنگ اور پیمنٹس'],
  },
  {
    id: 'youtube-fb-automation',
    name: 'YouTube & Facebook Automation',
    nameUr: 'یوٹیوب اور فیس بک آٹومیشن',
    category: 'Online income',
    monthlyFee: 7000,
    durationMonths: 2,
    emoji: '🎬',
    iconBgLight: '#FFEBE8',
    iconBgDark: '#3E201D',
    shortDesc: 'Plan, produce, and monetize faceless and brand video channels.',
    shortDescUr: 'یوٹیوب اور فیس بک ویڈیو چینلز کی تخلیق، گروتھ اور مونیٹائزیشن۔',
    fullDesc:
      'Cover niche selection, script workflows, voiceover & editing pipelines, thumbnail CTR optimization, copyright safety, and monetization guidelines for YouTube and Facebook.',
    fullDescUr:
      'صحیح نیچ کا انتخاب، اسکرپٹنگ، ویڈیو ایڈیٹنگ، تھمب نیل ڈیزائن اور مونیٹائزیشن پالیسیوں کی مکمل تربیت۔',
    highlights: ['Niche research & scripting', 'Editing & high-CTR thumbnails', 'Channel monetization guidelines'],
    highlightsUr: ['نیچ ریسرچ اور اسکرپٹنگ', 'ایڈیٹنگ اور پرکشش تھمب نیلز', 'چینل مونیٹائزیشن گائیڈ'],
  },
  {
    id: 'seo',
    name: 'SEO',
    nameUr: 'ایس ای او (SEO)',
    category: 'Online income',
    monthlyFee: 6000,
    durationMonths: 2,
    emoji: '🔍',
    iconBgLight: '#E8FAEF',
    iconBgDark: '#193626',
    shortDesc: 'Rank websites on Google with keyword research, on-page, and technical SEO.',
    shortDescUr: 'کی ورڈ ریسرچ اور آن پیج ایس ای او کے ذریعے ویب سائٹس گوگل پر رینک کریں۔',
    fullDesc:
      'Learn search intent, keyword research, on-page structure, technical audits, Google Search Console, and ethical link-building strategies to grow organic traffic.',
    fullDescUr:
      'کی ورڈ ریسرچ، آن پیج اور ٹیکنیکل ایس ای او، گوگل سرچ کنسول اور آرگینک ٹریفک بڑھانے کی عملی تکنیکیں۔',
    highlights: ['Keyword & competitor research', 'On-page & technical SEO audits', 'Google Search Console mastery'],
    highlightsUr: ['کی ورڈ اور حریف کا تجزیہ', 'آن پیج اور ٹیکنیکل آڈٹ', 'گوگل سرچ کنسول'],
  },
  {
    id: 'blogging',
    name: 'Blogging',
    nameUr: 'بلاگنگ',
    category: 'Online income',
    monthlyFee: 5000,
    durationMonths: 2,
    emoji: '✍️',
    iconBgLight: '#F3EEFF',
    iconBgDark: '#2B2242',
    shortDesc: 'Build content websites, publish helpful articles, and prepare for AdSense.',
    shortDescUr: 'بلاگ ویب سائٹ بنائیں، معیاری مضامین لکھیں اور ایڈسینس کی تیاری کریں۔',
    fullDesc:
      'Start a niche blog from domain setup to WordPress publishing, SEO-friendly article structuring, content planning, and AdSense / affiliate monetization readiness.',
    fullDescUr:
      'ڈومین اور ورڈپریس سیٹ اپ سے لے کر آرٹیکل رائٹنگ اور ایڈسینس اپروول تک مکمل رہنمائی۔',
    highlights: ['WordPress setup & publishing', 'Content planning & readability', 'AdSense readiness checklist'],
    highlightsUr: ['ورڈپریس سیٹ اپ', 'مضامین لکھنے کا طریقہ', 'ایڈسینس تیاری'],
  },
  {
    id: 'professional-trading',
    name: 'Professional Trading',
    nameUr: 'پروفیشنل ٹریڈنگ',
    category: 'Online income',
    monthlyFee: 10000,
    durationMonths: 3,
    emoji: '📈',
    iconBgLight: '#FFF5DC',
    iconBgDark: '#3A3114',
    shortDesc: 'Study market structure, chart analysis, and strict risk management.',
    shortDescUr: 'مارکیٹ اسٹرکچر، چارٹ اینالیسس اور رسک مینجمنٹ کی منظم تعلیم۔',
    fullDesc:
      'Structured education covering candlestick patterns, support & resistance, market structure, position sizing, stop-loss discipline, and trading psychology using historical & demo analysis.',
    fullDescUr:
      'کینڈل اسٹک پیٹرنز، سپورٹ اور ریزسٹنس، پوزیشن سائزنگ، اسٹاپ لاس اور ٹریڈنگ سائیکالوجی پر مبنی تعلیمی کورس۔',
    highlights: ['Technical chart & trend analysis', 'Strict risk & capital management', 'Trading psychology & journaling'],
    highlightsUr: ['ٹیکنیکل چارٹ اینالیسس', 'رسک اور کیپیٹل مینجمنٹ', 'ٹریڈنگ سائیکالوجی'],
    riskNote:
      'Risk notice: Financial markets carry significant risk of capital loss. This course teaches technical analysis and risk management for educational purposes and does not guarantee profits.',
    riskNoteUr:
      'خطرے کا انتباہ: مالیاتی منڈیوں میں سرمائے کے نقصان کا خطرہ شامل ہوتا ہے۔ یہ کورس صرف تعلیمی مقاصد اور رسک مینجمنٹ سکھانے کے لیے ہے، منافع کی کوئی ضمانت نہیں دی جاتی۔',
  },
  {
    id: 'english-beginners',
    name: 'English Language Beginners',
    nameUr: 'انگلش لینگویج (ابتدائی)',
    category: 'English',
    monthlyFee: 5000,
    durationMonths: 3,
    emoji: '📘',
    iconBgLight: '#E8F2FF',
    iconBgDark: '#1A2942',
    shortDesc: 'Build daily spoken English confidence, core grammar, and practical vocabulary.',
    shortDescUr: 'روزمرہ بول چال، بنیادی گرامر اور الفاظ کے ذخیرے میں اعتماد پیدا کریں۔',
    fullDesc:
      'Designed for learners starting from basics: clear pronunciation practice, everyday conversation drills, essential tenses, sentence building, and supportive speaking sessions.',
    fullDescUr:
      'ابتدائی طلبہ کے لیے تلفظ کی مشق، روزمرہ گفتگو، بنیادی گرامر اور اعتماد کے ساتھ انگلش بولنے کی تربیت۔',
    highlights: ['Everyday conversation practice', 'Core grammar & sentence structure', 'Listening & pronunciation drills'],
    highlightsUr: ['روزمرہ گفتگو کی مشق', 'بنیادی گرامر اور جملہ سازی', 'تلفظ اور سننے کی مشق'],
  },
  {
    id: 'english-professional',
    name: 'English Language Professional',
    nameUr: 'پروفیشنل انگلش لینگویج',
    category: 'English',
    monthlyFee: 6000,
    durationMonths: 3,
    emoji: '🎙️',
    iconBgLight: '#E9FAF4',
    iconBgDark: '#16352E',
    shortDesc: 'Sharpen business communication, interviews, presentations, and client calls.',
    shortDescUr: 'انٹرویوز، پریزنٹیشنز، بزنس ای میلز اور کلائنٹ کمیونیکیشن میں مہارت۔',
    fullDesc:
      'Focused on fluency for careers and global freelancing: interview preparation, persuasive presentations, formal email & proposal writing, and confident spoken interaction.',
    fullDescUr:
      'ملازمت کے انٹرویوز، کاروباری ای میلز، فری لانس کلائنٹس سے گفتگو اور مؤثر پریزنٹیشنز کی عملی تربیت۔',
    highlights: ['Job interview & client call fluency', 'Business emails & presentations', 'Advanced vocabulary & confidence'],
    highlightsUr: ['انٹرویو اور کلائنٹ کالز', 'بزنس ای میلز اور پریزنٹیشنز', 'پراعتماد گفتگو'],
  },
];

export interface VideoShowcaseItem {
  id: string;
  title: string;
  titleUr: string;
  caption: string;
  captionUr: string;
  duration: string;
  src: string;
  poster: string;
}

export const ACADEMY_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'campus-tour',
    title: 'Inside Our Satellite Town Campus',
    titleUr: 'سیٹلائٹ ٹاؤن کیمپس کا تعارف',
    caption: 'Hands-on computer labs led by an M.Phil (Computer) instructor in Rahim Yar Khan.',
    captionUr: 'رحیم یار خان میں ایم فل انسٹرکٹر کی زیر نگرانی جدید کمپیوٹر لیبز۔',
    duration: '0:05',
    src: '/videos/campus-tour.mp4',
    poster: '/src/assets/images/academy_classroom_hero_1796283636123.jpg',
  },
  {
    id: 'skills-showcase',
    title: 'AI, Design & Career Training',
    titleUr: 'اے آئی، ڈیزائن اور کیریئر ٹریننگ',
    caption: 'Interactive online and on-campus cohorts focused on practical, job-ready portfolios.',
    captionUr: 'آن لائن اور آن کیمپس کلاسز جن کا مقصد عملی مہارت اور کیریئر گروتھ ہے۔',
    duration: '0:05',
    src: '/videos/skills-showcase.mp4',
    poster: '/src/assets/images/ai_design_lab_1796283635224.jpg',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  titleUr: string;
  category: string;
  categoryUr: string;
  caption: string;
  captionUr: string;
  type: 'photo' | 'poster-admissions' | 'poster-certificate' | 'poster-trading' | 'poster-urdu';
  imageSrc?: string;
}

export const ACADEMY_GALLERY: GalleryItem[] = [
  {
    id: 'class-photo',
    title: 'Practical Computer Lab Session',
    titleUr: 'عملی کمپیوٹر لیب کلاس',
    category: 'Campus Class',
    categoryUr: 'کیمپس کلاس',
    caption: 'Students practicing software and AI workflows at Satellite Town campus.',
    captionUr: 'طلبہ سیٹلائٹ ٹاؤن کیمپس میں عملی مشق کرتے ہوئے۔',
    type: 'photo',
    imageSrc: '/src/assets/images/academy_classroom_hero_1796283636123.jpg',
  },
  {
    id: 'design-lab-photo',
    title: 'Collaborative AI & Design Studio',
    titleUr: 'اے آئی اور ڈیزائن اسٹوڈیو',
    category: 'Student Projects',
    categoryUr: 'طلبہ کے پروجیکٹس',
    caption: 'Project review and guided feedback sessions with expert tutors.',
    captionUr: 'اساتذہ کے ساتھ پروجیکٹس کا جائزہ اور رہنمائی۔',
    type: 'photo',
    imageSrc: '/src/assets/images/ai_design_lab_1796283635224.jpg',
  },
  {
    id: 'certificate-ceremony',
    title: 'Certificate Distribution Ceremony',
    titleUr: 'تقریبِ تقسیمِ اسناد',
    category: 'Graduation',
    categoryUr: 'تقریبِ اسناد',
    caption: 'Recognizing graduates completing practical computer and online income tracks.',
    captionUr: 'کورسز مکمل کرنے والے طلبہ کو اسناد پیش کرنے کی تقریب۔',
    type: 'poster-certificate',
  },
  {
    id: 'admission-poster',
    title: 'Admissions Open Poster — RYK',
    titleUr: 'داخلہ اشتہار — رحیم یار خان',
    category: 'Admissions Poster',
    categoryUr: 'داخلہ پوسٹر',
    caption: 'Online and on-campus batches starting at Aligarh College 74-B, Satellite Town.',
    captionUr: 'علی گڑھ کالج 74-B میں آن لائن اور آن کیمپس نئے بیچز۔',
    type: 'poster-admissions',
  },
  {
    id: 'trading-poster',
    title: 'Professional Trading Program Poster',
    titleUr: 'پروفیشنل ٹریڈنگ پروگرام پوسٹر',
    category: 'Course Poster',
    categoryUr: 'کورس پوسٹر',
    caption: '3-month structured market analysis and risk discipline training.',
    captionUr: '3 ماہ کا منظم مارکیٹ اینالیسس اور رسک مینجمنٹ کورس۔',
    type: 'poster-trading',
  },
  {
    id: 'urdu-poster',
    title: 'Urdu Prospectus & Campus Notice',
    titleUr: 'اردو داخلہ پوسٹر',
    category: 'Urdu Poster',
    categoryUr: 'اردو پوسٹر',
    caption: 'Bilingual community announcement for students across Rahim Yar Khan.',
    captionUr: 'رحیم یار خان کے طلبہ کے لیے اردو داخلہ پوسٹر۔',
    type: 'poster-urdu',
  },
];

export function getDiscountedFee(monthlyFee: number, isPro: boolean): number {
  if (!isPro) return monthlyFee;
  return Math.round(monthlyFee * (1 - FEE_CONFIG.proDiscountRate));
}

export function formatPKR(amount: number): string {
  return `Rs ${amount.toLocaleString('en-PK')}`;
}
