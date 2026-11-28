import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  PackageCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  filterOrderProofs,
  type OrderProofFilter,
  type OrderProofItem,
} from '../data/orderProofs';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedOrderProofs } from '../i18n/translations';
import { resolveAssetUrl } from '../utils/assetUrl';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function OrderProofSection() {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<OrderProofFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(() => getLocalizedOrderProofs(language), [language]);
  const visibleItems = filterOrderProofs(items, activeFilter);
  const deliveryItems = filterOrderProofs(items, 'delivery-proof');
  const waOrderItems = filterOrderProofs(items, 'wa-order');

  const filterTabs: { id: OrderProofFilter; label: string }[] = [
    { id: 'all', label: `${t.orderSamples.tabAll} (${items.length})` },
    {
      id: 'delivery-proof',
      label: `${t.orderSamples.tabDelivery} (${deliveryItems.length})`,
    },
    {
      id: 'wa-order',
      label: `${t.orderSamples.tabWa} (${waOrderItems.length})`,
    },
  ];

  const activeLightboxItem: OrderProofItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  const openLightboxForId = (id: string) => {
    const idx = visibleItems.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const showDeliveryGroup =
    activeFilter === 'all' || activeFilter === 'delivery-proof';
  const showWaGroup = activeFilter === 'all' || activeFilter === 'wa-order';

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-16 bg-[var(--bg-alt)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide">
              {t.orderSamples.eyebrow}
            </p>
            <h2
              id="testimonials-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance"
            >
              {t.orderSamples.heading}
            </h2>
            <p className="text-base text-[var(--text-body)] leading-relaxed">
              {t.orderSamples.description}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.orderSamples.filterGroupAria}
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                    isSelected
                      ? 'bg-[var(--accent-bg)] border-[var(--accent-border)] text-[var(--accent-fg)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--text-body)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Group 1: Delivery Photos & Delivery Notes */}
        {showDeliveryGroup && (
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <PackageCheck
                className="w-5 h-5 text-[var(--accent-text)] shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {t.orderSamples.deliveryGroupHeading}
              </h3>
            </div>

            <div
              data-testid="delivery-proof-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {deliveryItems.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 45} className="h-full">
                  <button
                    type="button"
                    onClick={() => openLightboxForId(item.id)}
                    aria-label={`${t.orderSamples.zoomDeliveryAriaPrefix} ${item.title}`}
                    className="theme-card group w-full h-full text-left bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent-border)] overflow-hidden flex flex-col transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-media)] border-b border-[var(--border-subtle)]">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className={`w-full h-full object-cover ${item.cropClass || 'object-center'} group-hover:scale-[1.03] transition-transform duration-300`}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-white bg-slate-950/80 border border-white/15 rounded-md backdrop-blur-sm">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.orderSamples.zoomLabel}</span>
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5 flex-1 flex flex-col">
                      <p className="text-xs font-medium text-[var(--accent-text)]">
                        {item.badge}
                      </p>
                      <h4 className="font-display text-base font-bold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* Group 2: Customer WhatsApp Order Samples */}
        {showWaGroup && (
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <MessageSquare
                className="w-5 h-5 text-[var(--wa-accent-text)] shrink-0"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {t.orderSamples.waGroupHeading}
              </h3>
            </div>

            <div
              data-testid="wa-order-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {waOrderItems.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 40} className="h-full">
                  <button
                    type="button"
                    onClick={() => openLightboxForId(item.id)}
                    aria-label={`${t.orderSamples.zoomWaAriaPrefix} ${item.title}`}
                    className="theme-card group w-full h-full text-left bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--wa-accent-border)] overflow-hidden flex flex-col transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                  >
                    <div className="relative aspect-[9/13] w-full overflow-hidden bg-[var(--bg-media)] border-b border-[var(--border-subtle)]">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className={`w-full h-full object-cover ${item.cropClass || 'object-center'} group-hover:scale-[1.03] transition-transform duration-300`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-white bg-slate-950/80 border border-white/15 rounded-md backdrop-blur-sm">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.orderSamples.viewChatLabel}</span>
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5 flex-1 flex flex-col">
                      <p className="text-[11px] font-medium text-[var(--wa-accent-text)]">
                        {item.badge}
                      </p>
                      <h4 className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[var(--text-body)] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Size Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.orderSamples.lightboxAriaPrefix} ${activeLightboxItem.title}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[var(--bg-overlay)] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Modal Top Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-[var(--bg-canvas)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--accent-text)]">
                  {activeLightboxItem.badge} · {lightboxIndex + 1} /{' '}
                  {visibleItems.length}
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.orderSamples.closeLightboxAria}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Full Uncropped Image Stage */}
            <div className="relative flex-1 bg-slate-950 flex items-center justify-center p-3 sm:p-5 overflow-auto">
              <img
                src={resolveAssetUrl(activeLightboxItem.image)}
                alt={activeLightboxItem.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    aria-label={t.orderSamples.prevPhotoAria}
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % visibleItems.length
                      )
                    }
                    aria-label={t.orderSamples.nextPhotoAria}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 hover:bg-slate-900 text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-4 sm:px-6 py-3.5 bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                {activeLightboxItem.summary}
              </p>
              <span className="text-[11px] text-[var(--text-muted)] whitespace-nowrap shrink-0">
                {t.orderSamples.keyboardHint}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
