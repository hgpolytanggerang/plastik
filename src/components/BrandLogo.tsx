import { SITE_CONFIG } from '../config/siteConfig';

interface BrandLogoProps {
  size?: 'navbar' | 'footer';
  className?: string;
}

export function BrandLogo({ size = 'navbar', className = '' }: BrandLogoProps) {
  const isFooter = size === 'footer';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap select-none text-[var(--text-primary)] ${
        isFooter ? 'gap-3' : 'gap-2.5'
      } ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={isFooter ? 'w-11 h-11 shrink-0' : 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'}
      >
        <polygon
          points="50,5 95,25 95,75 50,95 5,75 5,25"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="miter"
        />
        <polygon
          points="50,20 80,75 20,75"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <text
          x="50"
          y="65"
          textAnchor="middle"
          fill="currentColor"
          fontSize="28"
          fontWeight="700"
          fontFamily="'Liberation Sans', Arial, Helvetica, sans-serif"
        >
          HG
        </text>
      </svg>

      <span
        className={`font-logo-serif font-bold tracking-[0.02em] leading-none text-current ${
          isFooter ? 'text-[22px]' : 'text-[19px] sm:text-[21px]'
        }`}
      >
        {SITE_CONFIG.brandName}
      </span>
    </span>
  );
}
