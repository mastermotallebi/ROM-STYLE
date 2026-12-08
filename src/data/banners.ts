import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_romstyle_editorial_1796741080981.jpg';
import trenchCoatImg from '../assets/images/fashion_trench_coat_1796741079961.jpg';
import linenBlazerImg from '../assets/images/fashion_linen_blazer_1796741080965.jpg';
import knitCardiganImg from '../assets/images/fashion_knit_cardigan_1796741081370.jpg';
import silkBlouseImg from '../assets/images/fashion_silk_blouse_1796741082149.jpg';
import wideDenimImg from '../assets/images/fashion_wide_denim_1796741082251.jpg';
import pleatedSkirtSvg from '../assets/images/fashion_pleated_skirt.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleCapsuleItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-editorial',
    eyebrow: 'کالکشن جدید پوشاک زنانه روم استایل',
    title: 'استایل مدرن، راحت و به‌روز',
    subtitle:
      'ترنچ‌کت‌های کلاسیک، کت لنین و شومیزهای ابریشمی با برش دقیق — زیبایی در سادگی، استایل به سبک تو',
    ctaLabel: 'مشاهده ترنچ‌کت فصل',
    targetProductId: 'rom-trench-gabardine',
    image: heroEditorialImg,
    gradientBg: 'from-[#faf8f6] via-[#f4ede6] to-[#ebe1d6]',
  },
  {
    id: 'slide-knitwear',
    eyebrow: 'انتخاب‌های لطیف روزمره',
    title: 'بافت‌ها و استایل کژوال دخترانه',
    subtitle:
      'ژاکت‌های دکمه‌مرواریدی و ست‌های کژوال نرم با رنگ‌های ملایم پاییزی و بهاری برای ترکیب‌های متنوع',
    ctaLabel: 'بررسی ژاکت بافت',
    targetProductId: 'rom-knit-cardigan',
    image: knitCardiganImg,
    gradientBg: 'from-[#faf8f6] via-[#f6ecef] to-[#eee2e5]',
  },
  {
    id: 'slide-blazer-denim',
    eyebrow: 'کمد کپسولی چهارفصل',
    title: 'ترکیب کت بلیزر و جین وایدلگ',
    subtitle:
      'کت‌های لنین خوش‌فرم در کنار شومیز ساتن و جین فاق‌بلند برای استایل اداری و قرارهای روزمره',
    ctaLabel: 'مشاهده کت و شومیز',
    targetCategory: 'blazer-set',
    image: linenBlazerImg,
    gradientBg: 'from-[#faf8f6] via-[#f1f3ee] to-[#e7ebe3]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-manto',
    tag: 'استایل بیرون‌پوش',
    title: 'مانتو و ترنچ‌کت',
    subtitle: 'فرم کلاسیک و خوش‌ایست',
    categoryId: 'manto-coat',
    image: trenchCoatImg,
    surfaceGradient: 'from-[#f8f4ef] via-[#f3ebe3] to-[#ece1d6]',
  },
  {
    id: 'quad-blazer',
    tag: 'شیک و مینیمال',
    title: 'کت بلیزر و شومیز',
    subtitle: 'مناسب محیط کار و مهمانی',
    categoryId: 'blazer-set',
    image: silkBlouseImg,
    surfaceGradient: 'from-[#faf5f6] via-[#f4eaec] to-[#ecdfe2]',
  },
  {
    id: 'quad-knit',
    tag: 'راحتی روزمره',
    title: 'بافت و کژوال دخترانه',
    subtitle: 'لطافت نخ و برش آزاد',
    categoryId: 'casual-knit',
    image: knitCardiganImg,
    surfaceGradient: 'from-[#f5f7f3] via-[#edf0ea] to-[#e4e9e0]',
  },
  {
    id: 'quad-pants',
    tag: 'فرم مدرن و جوان‌پسند',
    title: 'شلوار جین و دامن',
    subtitle: 'وایدلگ فاق‌بلند و پلیسه',
    categoryId: 'pants-skirt',
    image: wideDenimImg,
    surfaceGradient: 'from-[#f5f6f8] via-[#edf0f4] to-[#e4e8ee]',
  },
];

export const STYLE_LINES_ROW_1: StyleCapsuleItem[] = [
  { id: 's-minimal', name: 'Minimal Chic', subtitle: 'سادگی شیک و رنگ‌های خنثی' },
  { id: 's-daily', name: 'Daily Casual', subtitle: 'استایل راحت روزمره' },
  { id: 's-tailored', name: 'Office Tailored', subtitle: 'کت و شلوارهای خوش‌برش' },
  { id: 's-denim', name: 'Denim Studio', subtitle: 'جین وایدلگ و فاق‌بلند' },
  { id: 's-knitwear', name: 'Soft Knitwear', subtitle: 'بافت‌های لطیف پاییزی' },
  { id: 's-silk', name: 'Silk & Satin', subtitle: 'شومیزهای ابریشمی و ظریف' },
];

export const STYLE_LINES_ROW_2: StyleCapsuleItem[] = [
  { id: 's-outerwear', name: 'Trench Edit', subtitle: 'ترنچ‌کت و مانتوی فصل' },
  { id: 's-teen', name: 'Youth Trend', subtitle: 'ترندهای جوان و دخترانه' },
  { id: 's-linen', name: 'Botanical Linen', subtitle: 'لنین خنک و تنفس‌پذیر' },
  { id: 's-evening', name: 'Evening Soft', subtitle: 'پیراهن‌های مهمانی و میدی' },
  { id: 's-mono', name: 'Monochrome', subtitle: 'ترکیب هم‌تناژ مونوکروم' },
  { id: 's-acc', name: 'Style Accents', subtitle: 'کیف، شال و تکمیل استایل' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-blouse-blazer',
    title: 'شومیزهای ساتن و کت بلیزر',
    subtitle: 'ترکیب‌های ظریف برای استایل روزمره و رسمی',
    categoryId: 'blazer-set',
    image: silkBlouseImg,
  },
  {
    id: 'spot-skirts-denim',
    title: 'شلوار جین وایدلگ و دامن پلیسه',
    subtitle: 'برش‌های مدرن برای کشیده‌تر دیده‌شدن استایل',
    categoryId: 'pants-skirt',
    image: pleatedSkirtSvg,
  },
];
