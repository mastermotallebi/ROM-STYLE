import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'scissors'
  | 'feather'
  | 'shopping-bag'
  | 'sun'
  | 'gem'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ‌کت فصل',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ترنچ‌کت گاباردین مدل باران',
        caption: 'فرم کلاسیک با کمربند قابل تنظیم و رنگ‌بندی بژ شنی و سرمه‌ای.',
        accentLabel: 'استایل بیرون‌پوش',
        targetProductId: 'rom-trench-gabardine',
        gradientClass: 'from-[#1e1c1a] via-[#4a2c32] to-[#1e1c1a]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سایز در صفحه محصول',
        caption: 'امکان بررسی سایزهای ۳۶ تا ۴۲ و رنگ‌های مختلف پیش از افزودن به سبد خرید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'rom-trench-gabardine',
        gradientClass: 'from-[#2a2326] via-[#5c323b] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'بلیزر لنین',
    icon: 'scissors',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کت بلیزر لنین اورسایز آوا',
        caption: 'برش آزاد و تنفس‌پذیر برای ست‌کردن با شومیز ساتن یا تیشرت روزمره.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'rom-linen-blazer',
        gradientClass: 'from-[#24211e] via-[#3d4438] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت رزیتا',
    icon: 'feather',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ژاکت بافت دکمه‌مرواریدی',
        caption: 'بافت کبریتی نرم در رنگ رز چرک و شیری گرم، مناسب استایل دخترانه.',
        accentLabel: 'لطافت پاییزی',
        targetProductId: 'rom-knit-cardigan',
        gradientClass: 'from-[#261f21] via-[#63343d] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-silk',
    title: 'شومیز ساتن',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'شومیز یقه دراپه مدل حریر',
        caption: 'ریزش نرم و سرآستین دکمه‌دار در رنگ عاجی صدفی و آلبالویی ملایم.',
        accentLabel: 'شیک و ظریف',
        targetProductId: 'rom-silk-blouse',
        gradientClass: 'from-[#1e1c1a] via-[#4a3731] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'جین وایدلگ',
    icon: 'layers',
    slides: [
      {
        id: 'st-5-1',
        headline: 'شلوار جین فاق‌بلند وایدلگ',
        caption: 'برش مستقیم و راحت در سنگ‌شور آبی وینتیج و ذغالی.',
        accentLabel: 'دنیم روزمره',
        targetProductId: 'rom-wide-denim',
        gradientClass: 'from-[#1e2128] via-[#2c3b4f] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-skirt',
    title: 'دامن پلیسه',
    icon: 'sun',
    slides: [
      {
        id: 'st-6-1',
        headline: 'دامن پلیسه میدی پارمیس',
        caption: 'چین‌های منظم با کمر راحت و تن‌خور رها در رنگ رُزوود و کرم.',
        accentLabel: 'استایل ظریف',
        targetProductId: 'rom-pleated-skirt',
        gradientClass: 'from-[#291e21] via-[#5e2f38] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'ست کژوال',
    icon: 'shirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست هودی و شلوار دورس نرگس',
        caption: 'ترکیب دو تکه راحت با پارچه دورس پنبه‌ای برای استایل اسپرت روزانه.',
        accentLabel: 'راحت و مدرن',
        targetProductId: 'rom-casual-hoodie-set',
        gradientClass: 'from-[#24211e] via-[#443c35] to-[#1e1c1a]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف و شال',
    icon: 'shopping-bag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف دوشی مینیمال صبا',
        caption: 'تکمیل‌کننده استایل روزمره در رنگ قهوه‌ای اسپرسو با یراق طلایی مات.',
        accentLabel: 'اکسسوری استایل',
        targetProductId: 'rom-crossbody-bag',
        gradientClass: 'from-[#1e1c1a] via-[#43332c] to-[#1e1c1a]',
      },
    ],
  },
];
