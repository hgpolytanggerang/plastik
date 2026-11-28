import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ASSETS } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppInquiryUrl } from '../utils/inquiryLogic';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onGetWholesalePrice: () => void;
}

export function HeroSection({
  onExploreProducts,
}: HeroSectionProps) {
  const { language, t } = useLanguage();
  const whatsappOrderUrl = buildWhatsAppInquiryUrl(
    SITE_CONFIG.whatsappNumber,
    undefined,
    t.site.defaultWhatsAppGreeting,
    language
  );

  return (
    <section
      id="home"
      className="scroll-mt-16 theme-hero-surface pt-10 pb-14 lg:pt-16 lg:pb-20 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Split (items-stretch) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold tracking-tight leading-[1.08] text-[var(--text-primary)] text-balance mb-6">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-body)] leading-relaxed max-w-xl mb-8">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProducts}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-muted)]">
              <span>Polymailer</span>
              <span aria-hidden="true">·</span>
              <span>Bubble Mailer</span>
              <span aria-hidden="true">·</span>
              <span>Zipper Bag (Clear &amp; Doff)</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.stripBulk}</span>
            </div>
          </div>

          {/* Right Column: Dominant High-Res Packaging Visual */}
          <div className="lg:col-span-6">
            <div className="theme-card h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)]">
              <SafeImage
                src={ASSETS.polymailer}
                alt={t.hero.imageAlt}
                fallbackTitle={t.hero.imageFallback}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
