import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_romstyle_editorial_1796741080981.jpg';
import trenchCoatImg from '../assets/images/fashion_trench_coat_1796741079961.jpg';
import linenBlazerImg from '../assets/images/fashion_linen_blazer_1796741080965.jpg';
import knitCardiganImg from '../assets/images/fashion_knit_cardigan_1796741081370.jpg';
import silkBlouseImg from '../assets/images/fashion_silk_blouse_1796741082149.jpg';
import wideDenimImg from '../assets/images/fashion_wide_denim_1796741082251.jpg';
import pleatedSkirtSvg from '../assets/images/fashion_pleated_skirt.svg';
import cashmereShawlSvg from '../assets/images/fashion_cashmere_shawl.svg';
import crossbodyBagSvg from '../assets/images/fashion_crossbody_bag.svg';
import hoodieSetSvg from '../assets/images/fashion_hoodie_set.svg';
import midiDressSvg from '../assets/images/fashion_midi_dress.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rom-trench-gabardine',
    title: 'ترنچ‌کت کلاسیک گاباردین روم استایل مدل باران',
    englishModel: 'Rom style Classic Gabardine Trench',
    brandName: 'Rom style',
    categoryId: 'manto-coat',
    categoryLabel: 'مانتو و ترنچ‌کت',
    image: trenchCoatImg,
    gallery: [trenchCoatImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن فصل',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ‌کت دوردیفه با پارچه گاباردین لطیف، کمربند هم‌رنگ و برش خوش‌فرم برای استایل روزمره و رسمی.',
    fullDescription:
      'مدل نمونه «باران» برای نمایش انتخاب رنگ و سایزبندی پوشاک در فروشگاه روم استایل طراحی شده است. یقه انگلیسی خوش‌فرم، دکمه‌های طرح شاخ و کمربند قابل تنظیم، این ترنچ‌کت را به گزینه‌ای کاربردی برای ست‌کردن با شلوار پارچه‌ای، جین و شومیز تبدیل می‌کند.',
    variants: [
      {
        id: 'trench-sand-38',
        label: 'بژ شنی · سایز ۳۸ (M)',
        colorName: 'بژ شنی',
        colorHex: '#c6a884',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 8,
        image: trenchCoatImg,
      },
      {
        id: 'trench-sand-40',
        label: 'بژ شنی · سایز ۴۰ (L)',
        colorName: 'بژ شنی',
        colorHex: '#c6a884',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 5,
        image: trenchCoatImg,
      },
      {
        id: 'trench-navy-36',
        label: 'سرمه‌ای کلاسیک · سایز ۳۶ (S)',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#233148',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 3950000,
        stock: 4,
        image: trenchCoatImg,
      },
      {
        id: 'trench-espresso-42',
        label: 'قهوه‌ای اسپرسو · سایز ۴۲ (XL)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#433028',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۲ (XL)',
        price: 3950000,
        stock: 0,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان‌پنبه با بافت متراکم و تنفس‌پذیر' },
      { label: 'فرم تن‌خور', value: 'رگولار با کمربند قابل تنظیم روی کمر' },
      { label: 'قد لباس', value: 'حدود ۱۰۵ سانتی‌متر (زیر زانو)' },
      { label: 'آسترکشی', value: 'آستر داخلی نرم و سبک برای ایستایی مرتب' },
      { label: 'مراقبت و شست‌وشو', value: 'شست‌وشوی ملایم یا خشکشویی با بخار ملایم' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب این ترنچ‌کت را انتخاب کنم؟',
        answer:
          'در اطلاعات نمونه، تن‌خور این مدل استاندارد است. اگر قصد دارید زیر ترنچ‌کت بافت ضخیم بپوشید، انتخاب یک سایز بالاتر راحتی بیشتری می‌دهد.',
      },
      {
        question: 'آیا کمربند و بندهای سرآستین همراه لباس هستند؟',
        answer: 'بله، کمربند اصلی و بندهای تزئینی سرآستین از همان جنس پارچه همراه مدل هستند.',
      },
    ],
  },
  {
    id: 'rom-linen-blazer',
    title: 'کت بلیزر لنین اورسایز روم استایل مدل آوا',
    englishModel: 'Rom style Oversized Linen Blazer',
    brandName: 'Rom style',
    categoryId: 'blazer-set',
    categoryLabel: 'کت و شومیز',
    image: linenBlazerImg,
    gallery: [linenBlazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کت تک اورسایز با پارچه لنین طبیعی، یقه انگلیسی تمیز و جیب‌های پاکتی مناسب استایل روزمره و اداری.',
    fullDescription:
      'بلیزر لنین مدل «آوا» با برش آزاد و دوخت تمیز روی شانه، انتخابی شیک برای ترکیب با شلوار جین وایدلگ یا دامن پلیسه است. پارچه خنک و بافت طبیعی آن برای فصل‌های بهار، تابستان و اوایل پاییز کاملاً راحت است.',
    variants: [
      {
        id: 'blazer-oat-38',
        label: 'کرم اوت‌میل · سایز ۳۸ (M)',
        colorName: 'کرم اوت‌میل',
        colorHex: '#d5cbbd',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 11,
        image: linenBlazerImg,
      },
      {
        id: 'blazer-oat-40',
        label: 'کرم اوت‌میل · سایز ۴۰ (L)',
        colorName: 'کرم اوت‌میل',
        colorHex: '#d5cbbd',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2680000,
        originalPrice: 3100000,
        stock: 6,
        image: linenBlazerImg,
      },
      {
        id: 'blazer-sage-38',
        label: 'زیتونی ملایم · سایز ۳۸ (M)',
        colorName: 'زیتونی ملایم',
        colorHex: '#6c7763',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2740000,
        stock: 4,
        image: linenBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب لنین طبیعی و ویسکوز با چروک‌پذیری کمتر' },
      { label: 'فرم تن‌خور', value: 'اورسایز متعادل (Relaxed Fit)' },
      { label: 'قد کت', value: 'حدود ۷۳ سانتی‌متر' },
      { label: 'جزئیات', value: 'تک‌دکمه صدف‌مات، اپل ظریف سرشانه و دو جیب نما' },
    ],
    faqs: [
      {
        question: 'آیا پارچه لنین بعد از شست‌وشو تغییر سایز می‌دهد؟',
        answer: 'در نمونه توصیه‌شده، شست‌وشو با آب سرد و خشک‌کردن روی چوب‌لباسی از جمع‌شدن پارچه جلوگیری می‌کند.',
      },
    ],
  },
  {
    id: 'rom-knit-cardigan',
    title: 'ژاکت بافت دکمه‌مرواریدی روم استایل مدل رزیتا',
    englishModel: 'Rom style Ribbed Pearl Cardigan',
    brandName: 'Rom style',
    categoryId: 'casual-knit',
    categoryLabel: 'بافت و کژوال',
    image: knitCardiganImg,
    gallery: [knitCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بافت راه‌راه عمودی نرم با دکمه‌های مرواریدی ظریف، مناسب استایل دخترانه و لایه‌پوشی پاییزی.',
    fullDescription:
      'ژاکت بافت «رزیتا» با بافت ظریف و لطیف بدون ایجاد حساسیت پوستی، به‌راحتی روی تاپ و شومیز یا به‌تنهایی با شلوار جین ست می‌شود. رنگ رز چرک ملایم آن جلوه‌ای لطیف و مدرن به استایل روزمره می‌بخشد.',
    variants: [
      {
        id: 'knit-rose-free',
        label: 'رز چرک · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'رز چرک',
        colorHex: '#9d6b74',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1790000,
        originalPrice: 2150000,
        stock: 14,
        image: knitCardiganImg,
      },
      {
        id: 'knit-ivory-free',
        label: 'شیری گرم · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'شیری گرم',
        colorHex: '#eae3d9',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1790000,
        stock: 7,
        image: knitCardiganImg,
      },
    ],
    specs: [
      { label: 'جنس نخ (نمونه)', value: 'نخ اکریلیک و کتان نرم ضدپرزدهی' },
      { label: 'بافت', value: 'راه‌راه کبریتی ریز با کشسانی متعادل' },
      { label: 'قد ژاکت', value: 'حدود ۵۶ سانتی‌متر' },
      { label: 'بسته شدن', value: 'ردیف دکمه مرواریدی در جلو' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری بافت چیست؟',
        answer: 'برای حفظ فرم سرشانه‌ها، بافت را به‌صورت تاشده در کمد قرار دهید و از آویزان‌کردن طولانی‌مدت خودداری کنید.',
      },
    ],
  },
  {
    id: 'rom-silk-blouse',
    title: 'شومیز ساتن ابریشمی یقه دراپه روم استایل مدل حریر',
    englishModel: 'Rom style Draped Satin Blouse',
    brandName: 'Rom style',
    categoryId: 'blazer-set',
    categoryLabel: 'کت و شومیز',
    image: silkBlouseImg,
    gallery: [silkBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شومیز لطیف با یقه آبشاری ظریف و سرآستین دکمه‌دار، ایده‌آل برای زیر کت بلیزر یا استایل مهمانی.',
    fullDescription:
      'شومیز «حریر» با درخشش ملایم و ریزش زیبا روی تن، یکی از قطعات کلیدی کمد لباس کپسولی است. دکمه‌های مرواریدی روی سرآستین و برش استاندارد آن، این مدل را هم برای محیط کار و هم دورهمی‌های عصرانه مناسب کرده است.',
    variants: [
      {
        id: 'silk-ivory-36',
        label: 'عاجی صدفی · سایز ۳۶ (S)',
        colorName: 'عاجی صدفی',
        colorHex: '#f3ede2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1640000,
        originalPrice: 1920000,
        stock: 10,
        image: silkBlouseImg,
      },
      {
        id: 'silk-ivory-38',
        label: 'عاجی صدفی · سایز ۳۸ (M)',
        colorName: 'عاجی صدفی',
        colorHex: '#f3ede2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1640000,
        originalPrice: 1920000,
        stock: 9,
        image: silkBlouseImg,
      },
      {
        id: 'silk-plum-40',
        label: 'آلبالویی ملایم · سایز ۴۰ (L)',
        colorName: 'آلبالویی ملایم',
        colorHex: '#7a3e48',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 1690000,
        stock: 5,
        image: silkBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی با سطح نرم و ریزش‌دار' },
      { label: 'مدل یقه', value: 'یقه دراپه (آبشاری) ملایم' },
      { label: 'قد شومیز', value: 'حدود ۶۴ سانتی‌متر' },
      { label: 'مناسبت', value: 'روزمره شیک، اداری و مهمانی' },
    ],
    faqs: [
      {
        question: 'آیا پارچه عاجی بدن‌نما است؟',
        answer: 'پارچه ساتن مات به‌کاررفته در این مدل نمونه تراکم مناسبی دارد و در رنگ روشن نیز نیاز به زیرپوش ضخیم ندارد.',
      },
    ],
  },
  {
    id: 'rom-wide-denim',
    title: 'شلوار جین وایدلگ فاق‌بلند روم استایل با کمربند چرمی',
    englishModel: 'Rom style High-Rise Wide Denim',
    brandName: 'Rom style',
    categoryId: 'pants-skirt',
    categoryLabel: 'شلوار و دامن',
    image: wideDenimImg,
    gallery: [wideDenimImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'جین دم‌پای گشاد (وایدلگ) با فاق بلند کشیده‌کننده قد و سنگ‌شور وینتیج کلاسیک.',
    fullDescription:
      'شلوار جین وایدلگ روم استایل با کمر فاق‌بلند و برش مستقیم از ران تا پایین، فرمی بسیار متناسب برای استایل‌های کژوال دخترانه و ترکیب با کت یا شومیز ایجاد می‌کند.',
    variants: [
      {
        id: 'denim-vintage-36',
        label: 'آبی وینتیج · سایز ۳۶',
        colorName: 'آبی وینتیج',
        colorHex: '#6c8eb3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (کمر ۶۸)',
        price: 2290000,
        originalPrice: 2650000,
        stock: 9,
        image: wideDenimImg,
      },
      {
        id: 'denim-vintage-38',
        label: 'آبی وینتیج · سایز ۳۸',
        colorName: 'آبی وینتیج',
        colorHex: '#6c8eb3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (کمر ۷۲)',
        price: 2290000,
        originalPrice: 2650000,
        stock: 12,
        image: wideDenimImg,
      },
      {
        id: 'denim-charcoal-40',
        label: 'ذغالی سنگ‌شور · سایز ۴۰',
        colorName: 'ذغالی سنگ‌شور',
        colorHex: '#35383d',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (کمر ۷۶)',
        price: 2350000,
        stock: 6,
        image: wideDenimImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دنیم ۱۰۰٪ نخ پنبه سنگ‌شور شده (بدون زانوانداختگی)' },
      { label: 'قد شلوار', value: 'حدود ۱۰۶ سانتی‌متر' },
      { label: 'مدل فاق', value: 'فاق بلند (High-Waist)' },
      { label: 'فرم پاچه', value: 'گشاد و آزاد (Wide Leg)' },
    ],
    faqs: [
      {
        question: 'آیا کمربند داخل تصویر روی شلوار قرار دارد؟',
        answer: 'در این مدل نمونه، کمربند قابل جدا شدن است و می‌توانید با سایر کمربندهای خود نیز ست کنید.',
      },
    ],
  },
  {
    id: 'rom-pleated-skirt',
    title: 'دامن پلیسه میدی روم استایل مدل پارمیس',
    englishModel: 'Rom style Pleated Midi Skirt',
    brandName: 'Rom style',
    categoryId: 'pants-skirt',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'دامن میدی با چین‌های پلیسه منظم، کمر راحت و حرکت آزاد هنگام راه رفتن.',
    fullDescription:
      'دامن پلیسه «پارمیس» با رنگ زرشکی-رزوود و کرم شنی، انتخابی ظریف برای ست‌کردن با بافت، شومیز ساتن یا کت بلیزر در استایل‌های روزمره و نیمه‌رسمی است.',
    variants: [
      {
        id: 'skirt-plum-free',
        label: 'زرشکی رُزوود · فری‌سایز',
        colorName: 'زرشکی رُزوود',
        colorHex: '#7a3e48',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (کمر کشی ۳۶ تا ۴۴)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 13,
        image: pleatedSkirtSvg,
      },
      {
        id: 'skirt-cream-free',
        label: 'کرم شنی · فری‌سایز',
        colorName: 'کرم شنی',
        colorHex: '#d9cbb8',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (کمر کشی ۳۶ تا ۴۴)',
        price: 1480000,
        stock: 7,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر مات با پلیسه حرارتی ماندگار' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر (میدی)' },
      { label: 'آستر', value: 'دارای آستر هم‌رنگ سبک' },
    ],
    faqs: [
      {
        question: 'آیا چین‌های پلیسه بعد از شست‌وشو باز می‌شوند؟',
        answer: 'در شست‌وشوی دستی یا با دمای پایین و خشک‌کردن روی رخت‌آویز، چین‌های پلیسه فرم خود را حفظ می‌کنند.',
      },
    ],
  },
  {
    id: 'rom-casual-hoodie-set',
    title: 'ست هودی و شلوار دورس کژوال روم استایل مدل نرگس',
    englishModel: 'Rom style Cozy Fleece Lounge Set',
    brandName: 'Rom style',
    categoryId: 'casual-knit',
    categoryLabel: 'بافت و کژوال',
    image: hoodieSetSvg,
    gallery: [hoodieSetSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ست دو تکه هودی و شلوار راحت دخترانه با پارچه دورس پنبه‌ای لطیف مناسب استفاده روزانه.',
    fullDescription:
      'ست کژوال «نرگس» با برش راحت و رنگ شنی خنثی، انتخابی پرطرفدار برای پیاده‌روی، دانشگاه و استایل‌های اسپرت-مینیمال است.',
    variants: [
      {
        id: 'hoodie-set-sand',
        label: 'کرم سنگی · سایز استاندارد (۳۶ تا ۴۲)',
        colorName: 'کرم سنگی',
        colorHex: '#d2c7bc',
        optionGroupLabel: 'سایز ست',
        optionValue: 'فری‌سایز راحت (M/L)',
        price: 2390000,
        originalPrice: 2790000,
        stock: 15,
        image: hoodieSetSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای لطیف بدون پرزدهی' },
      { label: 'اقلام ست', value: 'هودی کلاه‌دار جیب‌کانگورویی + شلوار کمرکشی' },
      { label: 'تن‌خور', value: 'آزاد و اسپرت' },
    ],
    faqs: [
      {
        question: 'آیا تکه‌های این ست به‌صورت جداگانه هم قابل ست‌کردن هستند؟',
        answer: 'بله، هودی به‌خوبی با شلوار جین وایدلگ و شلوار نیز با تیشرت یا کت کوتاه ست می‌شود.',
      },
    ],
  },
  {
    id: 'rom-midi-dress',
    title: 'پیراهن میدی کمرچین روزمره روم استایل مدل مهتاب',
    englishModel: 'Rom style Belted Midi Dress',
    brandName: 'Rom style',
    categoryId: 'dress',
    categoryLabel: 'پیراهن زنانه',
    image: midiDressSvg,
    gallery: [midiDressSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'پیراهن یقه هفت ظریف با کمربند برجسته‌کننده کمر و دامن ریزش‌دار مناسب مهمانی و روزمره.',
    fullDescription:
      'پیراهن میدی «مهتاب» با دوخت تمیز در بالاتنه و برش کلوش ملایم در پایین‌تنه، انتخابی راحت و چشم‌نواز برای دورهمی‌ها و استایل‌های زنانه شیک است.',
    variants: [
      {
        id: 'dress-burgundy-38',
        label: 'زرشکی تیره · سایز ۳۸ (M)',
        colorName: 'زرشکی تیره',
        colorHex: '#7a3e48',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2590000,
        stock: 8,
        image: midiDressSvg,
      },
      {
        id: 'dress-black-40',
        label: 'مشکی کلاسیک · سایز ۴۰ (L)',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1e1c1a',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2590000,
        stock: 5,
        image: midiDressSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی لطیف با ایستایی متعادل' },
      { label: 'قد پیراهن', value: 'حدود ۱۱۵ سانتی‌متر' },
      { label: 'بسته شدن', value: 'زیپ مخفی در پشت لباس + کمربند قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا کمربند از روی لباس جدا می‌شود؟',
        answer: 'بله، کمربند قابل جدا شدن و تنظیم روی کمر است.',
      },
    ],
  },
  {
    id: 'rom-crossbody-bag',
    title: 'کیف دوشی مینیمال چرم گیاهی روم استایل مدل صبا',
    englishModel: 'Rom style Minimal Crossbody Bag',
    brandName: 'Rom style',
    categoryId: 'accessories',
    categoryLabel: 'کیف و شال',
    image: crossbodyBagSvg,
    gallery: [crossbodyBagSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف دوشی جمع‌وجور با قفل فلزی طلایی مات و بند قابل تنظیم برای تکمیل استایل روزانه.',
    fullDescription:
      'کیف «صبا» در رنگ قهوه‌ای اسپرسو با طراحی ساده و دوخت تمیز، به‌راحتی با ترنچ‌کت، بلیزر و استایل‌های کژوال هماهنگ می‌شود و فضای کافی برای گوشی، کیف پول و لوازم ضروری دارد.',
    variants: [
      {
        id: 'bag-espresso',
        label: 'قهوه‌ای اسپرسو · سایز استاندارد',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4a3830',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۳ × ۱۶ × ۷ سانتی‌متر',
        price: 1590000,
        originalPrice: 1850000,
        stock: 18,
        image: crossbodyBagSvg,
      },
    ],
    specs: [
      { label: 'متریال رویه (نمونه)', value: 'چرم مصنوعی گیاهی مات ضدخش' },
      { label: 'یراق‌آلات', value: 'فلزی رنگ طلایی شامپاینی مات' },
      { label: 'نوع بند', value: 'دوشی بلند قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا داخل کیف جیب زیپ‌دار دارد؟',
        answer: 'بله، فضای داخلی شامل یک محفظه اصلی و یک جیب کوچک زیپ‌دار است.',
      },
    ],
  },
  {
    id: 'rom-silk-shawl',
    title: 'شال حاشیه ابریشم‌مودال لطیف روم استایل مدل نیلوفر',
    englishModel: 'Rom style Silk-Modal Scarf',
    brandName: 'Rom style',
    categoryId: 'accessories',
    categoryLabel: 'کیف و شال',
    image: cashmereShawlSvg,
    gallery: [cashmereShawlSvg],
    hasVariants: false,
    shortDescription:
      'شال سبک و ایستادار با حاشیه رُزوود و نخ ابریشم‌مودال نرم بدون لیزخوردن.',
    fullDescription:
      'شال مدل «نیلوفر» با ترکیب رنگ کرم گرم و نوار ظریف رُزوود، انتخابی هماهنگ با مانتوهای روشن، ترنچ‌کت و کت‌های بهاری است.',
    variants: [
      {
        id: 'shawl-cream-plum',
        label: 'کرم عاجی حاشیه رُزوود',
        colorName: 'کرم عاجی',
        colorHex: '#eae0d5',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۰۰ × ۷۵ سانتی‌متر',
        price: 740000,
        stock: 22,
        image: cashmereShawlSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'ترکیب مودال نرم و نخ ابریشم مات' },
      { label: 'ابعاد', value: '۲۰۰ × ۷۵ سانتی‌متر' },
      { label: 'ویژگی', value: 'سبک، تنفس‌پذیر و بدون چروک سریع' },
    ],
    faqs: [],
  },
  {
    id: 'rom-coat-negar',
    title: 'مانتو کتی کلاسیک پاییزه روم استایل مدل نگار',
    englishModel: 'Rom style Tailored Autumn Coat',
    brandName: 'Rom style',
    categoryId: 'manto-coat',
    categoryLabel: 'مانتو و ترنچ‌کت',
    image: linenBlazerImg,
    gallery: [linenBlazerImg, heroEditorialImg],
    hasVariants: true,
    shortDescription:
      'مانتو کتی خوش‌دوخت با قد روی زانو و ایستایی مرتب، مناسب استایل اداری و روزمره شیک.',
    fullDescription:
      'مانتو کتی «نگار» ترکیبی از ظاهر رسمی کت و راحتی مانتوی روزمره است تا بدون نیاز به لایه‌های متعدد، استایلی آراسته و مدرن بسازید.',
    variants: [
      {
        id: 'manto-sand-38',
        label: 'شنی روشن · سایز ۳۸',
        colorName: 'شنی روشن',
        colorHex: '#d5cbbd',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2950000,
        originalPrice: 3350000,
        stock: 6,
        image: linenBlazerImg,
      },
      {
        id: 'manto-olive-40',
        label: 'زیتونی دودی · سایز ۴۰',
        colorName: 'زیتونی دودی',
        colorHex: '#596654',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2950000,
        stock: 4,
        image: linenBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فوتر سبک و کتان‌پنبه چهارفصل' },
      { label: 'قد مانتو', value: 'حدود ۸۴ سانتی‌متر' },
      { label: 'یقه', value: 'یقه انگلیسی کلاسیک' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
