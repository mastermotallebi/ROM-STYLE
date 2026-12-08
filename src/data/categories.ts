export type CategoryId =
  | 'all'
  | 'manto-coat'
  | 'blazer-set'
  | 'casual-knit'
  | 'pants-skirt'
  | 'dress'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام لباس‌ها و اکسسوری‌های منتخب زنانه و دخترانه در فروشگاه روم استایل',
  },
  {
    id: 'manto-coat',
    title: 'مانتو و ترنچ‌کت',
    shortTitle: 'مانتو',
    description: 'مانتوهای کتی، ترنچ‌کت‌های کلاسیک و رویه استایل‌های روزمره و پاییزه',
  },
  {
    id: 'blazer-set',
    title: 'کت و شومیز',
    shortTitle: 'کت و شومیز',
    description: 'کت بلیزرهای لنین، شومیزهای ساتن ابریشمی و ترکیب‌های شیک اداری و مهمانی',
  },
  {
    id: 'casual-knit',
    title: 'بافت و کژوال',
    shortTitle: 'کژوال',
    description: 'ژاکت‌های بافت لطیف، ست‌های هودی و استایل‌های راحت دخترانه و روزمره',
  },
  {
    id: 'pants-skirt',
    title: 'شلوار و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای جین وایدلگ فاق‌بلند و دامن‌های پلیسه میدی خوش‌فرم',
  },
  {
    id: 'dress',
    title: 'پیراهن زنانه',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی و کمرچین مناسب دورهمی و استایل‌های ظریف روزمره',
  },
  {
    id: 'accessories',
    title: 'کیف و شال',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دوشی مینیمال و شال‌های لطیف برای تکمیل استایل دلخواه شما',
  },
];
