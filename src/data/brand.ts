export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const ATTACHED_LOGO_PATH = `${import.meta.env.BASE_URL}assets/aistudio/794139367_18093409109235748_3011645605549532460_n_288aa793.jpg`;

export const BRAND: BrandConfig = {
  id: 'rom_style',
  persianName: 'روم استایل',
  latinName: 'Rom style',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'زیبایی در سادگی، استایل به سبک تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی روم استایل برای نمایش انواع پوشاک زنانه و دخترانه، استایل‌های روزمره، کژوال و ترکیب‌های مدرن متناسب با سلیقه‌های مختلف.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزبندی و موجودی نمایشی و نمونه هستند.',
  logoUrl: ATTACHED_LOGO_PATH,
  palette: {
    primary: '#7a3e48',
    primaryHover: '#632f38',
    primarySoft: 'rgba(122, 62, 72, 0.1)',
    secondary: '#4b6352',
    background: '#faf8f6',
    surface: '#ffffff',
    surfaceAlt: '#f3ede6',
    text: '#1e1c1a',
    muted: '#635c56',
    border: '#e5dcd2',
    dark: '#f3ede6',
    darkElevated: '#ffffff',
  },
  searchKeywords: [
    'ترنچ‌کت کلاسیک',
    'شومیز ساتن',
    'کت بلیزر لنین',
    'شلوار جین واید',
    'ژاکت بافت',
    'دامن پلیسه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
