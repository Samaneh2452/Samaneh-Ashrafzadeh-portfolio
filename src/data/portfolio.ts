export type ProjectCategory = 'all' | 'ecommerce' | 'corporate' | 'service';

export interface PortfolioProject {
  id: string;
  title: string;
  domain: string;
  url: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  industry: string;
  summary: string;
  highlights: string[];
  stack: string;
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface SkillGroup {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
}

export const PROFILE_INFO = {
  brandName: 'سمانه اشرف‌زاده',
  roleTitle: 'طراح سایت وردپرس (WordPress & WooCommerce) · متخصص سئو و تولید محتوا',
  heroHeadline: 'طراحی وبسایت‌های وردپرسی سریع، استاندارد و بهینه‌شده برای جذب مشتری از گوگل',
  aboutLead:
    'متخصص طراحی و توسعه وبسایت‌های وردپرسی (شرکتی، بازرگانی و فروشگاهی) با تمرکز بر سرعت بالا، رابط کاربری مدرن و ساختار استاندارد سئو. توانایی اجرای صفر تا صد پروژه از طراحی قالب و راه‌اندازی فروشگاه تا تدوین استراتژی محتوا، سئو داخلی (On-Page) و سئو محلی (Local SEO) برای جذب مشتری از گوگل.',
  email: 'samaneashrafzadeh@gmail.com',
  heroImage: '/src/assets/images/hero_web_studio_1796129487131.jpg',
  heroImageAlt: 'فضای کاری طراحی وبسایت وردپرس و تحلیل ساختار سئو',
};

export const SUMMARY_METRICS = [
  {
    value: '۷+',
    label: 'پروژه فعال و آنلاین',
    detail: 'شرکتی، فروشگاهی، بازرگانی و خدماتی',
  },
  {
    value: '۰ تا ۱۰۰',
    label: 'اجرای کامل پروژه',
    detail: 'از طراحی رابط کاربری تا سئو و محتوا',
  },
  {
    value: '۲۲ منطقه',
    label: 'تجربه سئو محلی تهران',
    detail: 'طراحی لندینگ‌پیج‌های تخصصی محله‌محور',
  },
  {
    value: '۳ تخصص',
    label: 'هم‌افزایی طراحی و سئو',
    detail: 'وردپرس و المنتور · ووکامرس · سئو و محتوا',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '۰۱',
    title: 'طراحی و توسعه وردپرس',
    subtitle: 'WordPress · Elementor · WooCommerce',
    description:
      'پیاده‌سازی اصولی وبسایت‌های شرکتی و فروشگاهی با کدنویسی تمیز، چیدمان مدرن و تمرکز مستقیم بر سرعت بارگذاری و تجربه کاربری موبایل.',
    items: [
      'پیاده‌سازی حرفه‌ای صفحات با صفحه ساز المنتور (Elementor)',
      'راه‌اندازی فروشگاه‌های پیشرفته و چندسطحی با ووکامرس (WooCommerce)',
      'شخصی‌سازی قالب‌ها متناسب با هویت برند و نیاز کسب‌وکار',
      'بهینه‌سازی سرعت بارگذاری، تصاویر و ساختار ریسپانسیو',
    ],
  },
  {
    number: '۰۲',
    title: 'سئو (SEO) و بهینه‌سازی',
    subtitle: 'Technical · On-Page · Local SEO',
    description:
      'ساختاردهی دقیق صفحات برای موتورهای جستجو، هدف‌گذاری کلمات کلیدی پول‌ساز و رصد مستمر عملکرد ارگانیک سایت.',
    items: [
      'تحقیق کلمات کلیدی (Keyword Research) و معماری اطلاعات سایت',
      'سئو تکنیکال و سئو داخلی (On-Page SEO) برای صفحات فرود و دسته‌بندی‌ها',
      'اجرای استراتژی سئو محلی (Local SEO) و لندینگ‌پیج‌های منطقه‌ای',
      'تحلیل و پایش مداوم با Google Search Console و Google Analytics',
    ],
  },
  {
    number: '۰۳',
    title: 'تولید محتوای سئو شده',
    subtitle: 'Content Strategy · Copywriting',
    description:
      'نگارش محتوای تخصصی و هدفمند بر اساس نیت جستجوی کاربر (Search Intent) که هم رتبه گوگل را ارتقا دهد و هم نرخ تبدیل را افزایش دهد.',
    items: [
      'نگارش مقالات تخصصی و دانشنامه‌های آموزشی',
      'تدوین و نگارش رپورتاژ آگهی استاندارد',
      'محتوانویسی صفحات فرود (Landing Page) با تمرکز بر تبدیل کاربر',
      'تولید توضیحات تخصصی محصولات فروشگاهی و صفحات خدمات',
    ],
  },
];

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    id: '7soft',
    title: 'وبسایت شرکتی و سازمانی سون سافت',
    domain: '7soft.biz',
    url: 'https://7soft.biz',
    category: 'corporate',
    categoryLabel: 'شرکتی و B2B',
    industry: 'شرکت مهندسی نرم‌افزار ایده گستر پوریا (نرم‌افزارهای سازمانی و خودرویی)',
    summary:
      'طراحی سایت شرکتی B2B با ساختار چندمحصولی، طراحی صفحات فرود معرفی نرم‌افزارها، فرم‌های درخواست دمو و ساختاردهی بخش بلاگ و مقالات آموزشی.',
    highlights: [
      'معماری چندمحصولی برای معرفی نرم‌افزارهای سازمانی و خودرویی',
      'طراحی صفحات فرود اختصاصی برای هر نرم‌افزار با نرخ تبدیل هدفمند',
      'پیاده‌سازی فرم‌های درخواست دمو و دریافت مشاوره سازمانی',
      'ساختاردهی بخش وبلاگ و دسته‌بندی مقالات آموزشی برای جذب ترافیک B2B',
    ],
    stack: 'WordPress · Elementor · On-Page SEO',
    imageSrc: '/src/assets/images/project_7soft_b2b_1796129487815.jpg',
    imageAlt: 'نمایش طراحی رابط کاربری وبسایت شرکتی و سازمانی سون سافت',
    featured: true,
  },
  {
    id: 'mobilandiha',
    title: 'فروشگاه اینترنتی موبیلندی‌ها',
    domain: 'mobilandiha.com',
    url: 'https://mobilandiha.com',
    category: 'ecommerce',
    categoryLabel: 'فروشگاهی',
    industry: 'فروش آنلاین موبایل، لپ‌تاپ و لوازم جانبی دیجیتال',
    summary:
      'طراحی فروشگاه اینترنتی جامع با ووکامرس، دسته‌بندی چندسطحی محصولات، فیلترهای پیشرفته، نمایش برندها و بهینه‌سازی صفحات محصول برای فروش.',
    highlights: [
      'راه‌اندازی فروشگاه جامع دیجیتال بر پایه ووکامرس (WooCommerce)',
      'طراحی دسته‌بندی چندسطحی برای موبایل، لپ‌تاپ و لوازم جانبی',
      'پیاده‌سازی فیلترهای پیشرفته مشخصات فنی و نمایش صفحه اختصاصی برندها',
      'بهینه‌سازی سئو و ساختار صفحات محصول برای افزایش فروش',
    ],
    stack: 'WordPress · WooCommerce · Speed Optimization',
    imageSrc: '/src/assets/images/project_mobilandiha_store_1796129488403.jpg',
    imageAlt: 'نمایش طراحی فروشگاه اینترنتی موبایل و محصولات دیجیتال موبیلندی‌ها',
  },
  {
    id: 'sheidatire',
    title: 'وبسایت بازرگانی شیدا تایر آبادان',
    domain: 'sheidatire.com',
    url: 'https://sheidatire.com',
    category: 'corporate',
    categoryLabel: 'بازرگانی و گمرکی',
    industry: 'واردات، صادرات و ترخیص کالا از گمرک',
    summary:
      'طراحی سایت معرفی خدمات بازرگانی، فرم‌های استعلام قیمت رایگان، بخش سوالات متداول (FAQ) و تولید محتوای تخصصی در حوزه ترخیص کالا و امور گمرکی.',
    highlights: [
      'طراحی ساختار رسمی معرفی خدمات واردات، صادرات و ترخیص از گمرک خرمشهر و آبادان',
      'پیاده‌سازی فرم‌های سریع استعلام قیمت رایگان برای بازرگانان',
      'طراحی بخش سوالات متداول (FAQ) متناسب با دغدغه‌های ترخیص کالا',
      'تولید محتوای تخصصی و سئو شده در حوزه قوانین گمرکی و بازرگانی',
    ],
    stack: 'WordPress · Content Strategy · On-Page SEO',
    imageSrc: '/src/assets/images/project_sheidatire_trade_1796129488135.jpg',
    imageAlt: 'نمایش پروژه وبسایت بازرگانی و ترخیص کالا شیدا تایر آبادان',
  },
  {
    id: 'kimiyayemohit',
    title: 'وبسایت خدماتی کیمیای محیط',
    domain: 'kimiyayemohit.com',
    url: 'https://kimiyayemohit.com',
    category: 'service',
    categoryLabel: 'خدماتی و سئو محلی',
    industry: 'خدمات تخصصی سمپاشی و کنترل آفات در تهران',
    summary:
      'طراحی سایت خدماتی با تمرکز بر سئو محلی (Local SEO) برای مناطق ۲۲گانه تهران، ایجاد ده‌ها لندینگ‌پیج تخصصی برای هر خدمت و تولید مقالات دانشنامه آفات.',
    highlights: [
      'تدوین و اجرای استراتژی سئو محلی (Local SEO) برای مناطق ۲۲گانه تهران',
      'طراحی و بهینه‌سازی ده‌ها لندینگ‌پیج تخصصی برای هر خدمت و محله',
      'تولید مقالات جامع دانشنامه آفات برای جذب کاربران با نیت جستجوی اطلاعاتی و خدماتی',
      'بهینه‌سازی نرخ تماس و ثبت سفارش فوری در نسخه موبایل',
    ],
    stack: 'WordPress · Local SEO · Landing Pages',
    imageSrc: '/src/assets/images/project_kimiyayemohit_seo_1796129488760.jpg',
    imageAlt: 'نمایش پروژه وبسایت خدماتی و سئو محلی کیمیای محیط',
  },
  {
    id: 'mogra',
    title: 'فروشگاه اینترنتی موگرا شاپ',
    domain: 'mogra.shop',
    url: 'https://mogra.shop',
    category: 'ecommerce',
    categoryLabel: 'فروشگاهی پوشاک',
    industry: 'فروشگاه آنلاین پوشاک و لباس زیر زنانه',
    summary:
      'طراحی فروشگاه اینترنتی مدرن با تمرکز بر تجربه کاربری موبایل، بخش‌بندی محصولات پرفروش و پیشنهادی و تولید محتوای راهنمای خرید در وبلاگ.',
    highlights: [
      'طراحی رابط کاربری مدرن و مینیمال با اولویت تجربه کاربری موبایل (Mobile UX)',
      'بخش‌بندی هوشمند محصولات پرفروش، جدید و پیشنهادی در صفحه اصلی',
      'شخصی‌سازی صفحات محصول و سبد خرید ووکامرس برای خرید سریع',
      'تولید محتوای راهنمای خرید و انتخاب سایز در بخش وبلاگ',
    ],
    stack: 'WooCommerce · Mobile UX · Content Writing',
    imageSrc: '/src/assets/images/project_mogra_shop_1796129489114.jpg',
    imageAlt: 'نمایش طراحی فروشگاه اینترنتی پوشاک موگرا شاپ',
  },
];

export const SECONDARY_PROJECTS: PortfolioProject[] = [
  {
    id: 'daryanpet',
    title: 'Daryan Pet (داریان پت)',
    domain: 'daryanpet.com',
    url: 'https://daryanpet.com',
    category: 'ecommerce',
    categoryLabel: 'سایر پروژه‌های اجرا شده',
    industry: 'فروشگاه محصولات و لوازم حیوانات خانگی',
    summary:
      'طراحی و پیاده‌سازی وبسایت با وردپرس، ساختاردهی دسته‌بندی محصولات و بهینه‌سازی تجربه کاربری برای دسترسی سریع خریداران.',
    highlights: [
      'پیاده‌سازی قالب اختصاصی با المنتور و ووکامرس',
      'ساختار استاندارد سئو داخلی و دسته‌بندی محصولات',
    ],
    stack: 'WordPress · WooCommerce',
  },
  {
    id: 'samantite',
    title: 'Samantite (سامان‌تایت)',
    domain: 'samantite.ir',
    url: 'https://samantite.ir',
    category: 'corporate',
    categoryLabel: 'سایر پروژه‌های اجرا شده',
    industry: 'وبسایت شرکتی و معرفی محصولات تخصصی',
    summary:
      'طراحی و اجرای وبسایت با تمرکز بر سرعت بارگذاری، نمایش منظم خدمات و محصولات و آماده‌سازی ساختار فنی سئو.',
    highlights: [
      'طراحی واکنش‌گرا و پیاده‌سازی صفحات معرفی خدمات و محصولات',
      'تنظیمات پایه سئو تکنیکال و بهینه‌سازی سرعت',
    ],
    stack: 'WordPress · Elementor · Technical SEO',
  },
];
