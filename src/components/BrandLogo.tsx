import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#F7F3EF] ${
            compact ? 'w-9 h-9' : 'w-10 h-10 sm:w-11 sm:h-11'
          } ${
            isLightText
              ? 'ring-1 ring-white/25'
              : 'ring-1 ring-[var(--brand-border)]'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`${BRAND.persianName} - ${BRAND.latinName}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 font-serif font-bold ${
            compact ? 'w-9 h-9 text-xs' : 'w-10 h-10 text-sm'
          } ${
            isLightText
              ? 'bg-[#F7F3EF] text-[var(--brand-text)]'
              : 'bg-[var(--brand-text)] text-[#F7F3EF]'
          }`}
          aria-hidden="true"
        >
          RS
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 ${
              isLightText ? 'text-[#e5dcd4]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
