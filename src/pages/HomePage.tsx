import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, Shirt } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { QUAD_BANNERS, CATEGORY_SPOTLIGHT_BANNERS } from '../data/banners';
import { useStore } from '../context/StoreContext';
import { StoryBar } from '../components/StoryBar';
import { HeroSlider } from '../components/HeroSlider';
import { SectionHeader } from '../components/SectionHeader';
import { HorizontalProductCarousel } from '../components/HorizontalProductCarousel';
import { BestSellersGrid } from '../components/BestSellersGrid';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { BrandsMarquee } from '../components/BrandsMarquee';
import { MagazineSection } from '../components/MagazineSection';
import { AdvantagesAndFooter } from '../components/AdvantagesAndFooter';
import { toPersianDigits } from '../utils/format';

import linenBlazerImg from '../assets/images/fashion_linen_blazer_1796741080965.jpg';

export function HomePage() {
  const navigate = useNavigate();
  const { activeCategory, setActiveCategory } = useStore();

  const specialOffers = useMemo(
    () => PRODUCTS.filter((p) => p.isSpecialOffer),
    []
  );

  const filteredCatalog = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.categoryId === activeCategory);
  }, [activeCategory]);

  const knitAndBottoms = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.categoryId === 'casual-knit' ||
          p.categoryId === 'pants-skirt' ||
          p.categoryId === 'dress'
      ),
    []
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      {/* 1. Circular Stories Row */}
      <StoryBar />

      {/* 2. Main Multi-Slide Hero Banner */}
      <HeroSlider />

      {/* 3. Soft Ivory-Cream Special Offers Section with Top Curved Notch */}
      <section
        id="special-offers-section"
        className="relative bg-[var(--brand-dark)] text-[var(--brand-text)] border-t border-[var(--brand-border)] pt-10 pb-10 sm:pb-12"
      >
        {/* Top White-to-Cream Curved Dip */}
        <div
          className="absolute top-0 inset-x-0 flex justify-center pointer-events-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 44"
            className="w-full h-8 sm:h-11 text-[var(--brand-background)] fill-current"
            preserveAspectRatio="none"
          >
            <path d="M0,0 L1440,0 L1440,8 C1100,8 920,8 820,8 C760,8 745,38 720,38 C695,38 680,8 620,8 C520,8 340,8 0,8 Z" />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('quad-banners-section')}
          aria-label="رفتن به بخش بعدی"
          className="absolute top-1 left-1/2 -translate-x-1/2 z-10 w-8 h-6 flex items-center justify-center text-[var(--brand-primary)] hover:translate-y-0.5 transition-transform cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>

        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 pt-4">
          <div className="text-center mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[var(--brand-text)]">
              پیشنهادهای ویژه {BRAND.persianName}
            </h2>
            <p className="text-xs text-[var(--brand-muted)] mt-1">
              منتخب پوشاک زنانه و دخترانه با قیمت و موجودی نمونه
            </p>
          </div>

          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                scrollToSection('catalog-section');
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--brand-text)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
            >
              <span>مشاهده همه</span>
              <span className="w-7 h-7 rounded-lg bg-[var(--brand-primary)] text-white inline-flex items-center justify-center">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>
          </div>

          <HorizontalProductCarousel
            products={specialOffers}
            highlightFirst
            arrowTone="light"
          />
        </div>
      </section>

      {/* 4. Four Brand Promo Cards (4-col desktop, 2x2 mobile) */}
      <section id="quad-banners-section" className="py-8 sm:py-10">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUAD_BANNERS.map((banner) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => {
                  setActiveCategory(banner.categoryId);
                  scrollToSection('catalog-section');
                }}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br ${banner.surfaceGradient} text-[var(--brand-text)] border border-[var(--brand-border)] text-right p-4 sm:p-5 h-44 sm:h-56 flex flex-col justify-between shadow-xs hover:shadow-md transition-all cursor-pointer`}
              >
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[10px] sm:text-xs font-bold text-[var(--brand-primary)]">
                    {banner.tag}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold mt-1 leading-snug text-[var(--brand-text)]">
                    {banner.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[var(--brand-muted)] mt-1">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="relative z-10 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--brand-primary)]">
                  <span>مشاهده مدل‌ها</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                </div>

                <div className="absolute -bottom-3 -left-3 w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-white overflow-hidden shadow-md transform rotate-6 group-hover:rotate-3 transition-transform border border-[var(--brand-border)]">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Main Products Row with Side Promo Card & Category Tabs */}
      <section id="catalog-section" className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            title={`پوشاک ${BRAND.persianName}`}
            subtitle={`${toPersianDigits(filteredCatalog.length)} مدل`}
            actionLabel="نمایش همه"
            onAction={() => setActiveCategory('all')}
          />

          {/* Interactive Category Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[var(--brand-primary)] text-white border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] text-[var(--brand-text)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          <HorizontalProductCarousel
            products={filteredCatalog}
            promoBanner={
              <button
                type="button"
                onClick={() => navigate('/product/rom-trench-gabardine')}
                className="w-full rounded-[22px] bg-gradient-to-b from-[#f7eff0] via-[#f4e7e9] to-[#efe3de] border border-[var(--brand-border)] text-[var(--brand-text)] p-5 flex flex-col justify-between text-center shadow-xs hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white text-[var(--brand-primary)] border border-[var(--brand-border)] mx-auto">
                    <Shirt className="w-6 h-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    استایل‌های منتخب {BRAND.persianName}
                  </h3>
                  <p className="text-[11px] text-[var(--brand-muted)] leading-relaxed">
                    طراحی مدرن، برش دقیق و تنوع کامل رنگ و سایز
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold">
                  <span>بررسی ترنچ‌کت باران</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </div>
              </button>
            }
          />
        </div>
      </section>

      {/* 6. Best Sellers Ranked Section */}
      <BestSellersGrid />

      {/* 7. Mid-Page Wide Brand Banner */}
      <section className="py-4 sm:py-6">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-l from-[#faf8f6] via-[#f3ede6] to-[#ebe0d5] border border-[var(--brand-border)] text-[var(--brand-text)] p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="text-center sm:text-right max-w-xl">
              <span className="text-[11px] sm:text-xs font-bold text-[var(--brand-primary)]">
                کمد کپسولی چهارفصل {BRAND.persianName}
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold mt-1">
                کت‌های بلیزر لنین و شومیزهای ساتن
              </h2>
              <p className="text-xs sm:text-sm text-[#4f4943] mt-1.5 leading-relaxed">
                ترکیب‌های ظریف و راحت برای استایل روزمره، دانشگاه و محیط کار با امکان ست‌کردن سریع در رنگ‌های خنثی
              </p>
              <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/product/rom-linen-blazer')}
                  className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  مشاهده کت بلیزر آوا
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('blazer-set');
                    scrollToSection('catalog-section');
                  }}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-[var(--brand-primary-soft)] text-[var(--brand-text)] border border-[var(--brand-border)] text-xs font-semibold transition-colors cursor-pointer"
                >
                  همه کت و شومیزها
                </button>
              </div>
            </div>

            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-white overflow-hidden shadow-md shrink-0 border border-[var(--brand-border)]">
              <img
                src={linenBlazerImg}
                alt={`کت بلیزر لنین ${BRAND.persianName}`}
                loading="lazy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Two Category Spotlights + Knitwear & Bottoms Row */}
      <section className="py-6 sm:py-8">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORY_SPOTLIGHT_BANNERS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  setActiveCategory(spot.categoryId);
                  scrollToSection('catalog-section');
                }}
                className="group bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50 p-5 sm:p-6 flex items-center justify-between gap-4 text-right shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                    {spot.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--brand-muted)] mt-1">
                    {spot.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)]">
                    <span>فیلتر این دسته</span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>

                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-[var(--brand-surface-alt)] overflow-hidden shrink-0 flex items-center justify-center">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </button>
            ))}
          </div>

          <div>
            <SectionHeader
              title="بافت، کژوال و دامن‌های فصل"
              subtitle="ژاکت بافت، ست دورس، شلوار جین و پیراهن"
              actionLabel="مشاهده همه"
              onAction={() => {
                setActiveCategory('casual-knit');
                scrollToSection('catalog-section');
              }}
            />
            <HorizontalProductCarousel products={knitAndBottoms} />
          </div>
        </div>
      </section>

      {/* 9. Recently Viewed (Real Tracking + Clean Empty State) */}
      <RecentlyViewedSection />

      {/* 10. Dual-Row Style Capsules Marquee */}
      <BrandsMarquee />

      {/* 11. Magazine / Journal */}
      <MagazineSection />

      {/* 12. Highlights & Footer */}
      <AdvantagesAndFooter />
    </main>
  );
}
