import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Download,
  FileText,
  Loader2,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  type ProductCategoryId,
  type ProductItem,
} from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProducts } from '../i18n/translations';
import { downloadCatalogPdf } from '../utils/catalogPdf';
import { buildWhatsAppOrderUrl } from '../utils/inquiryLogic';
import { filterProducts } from '../utils/productSearch';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ProductCatalogSectionProps {
  onSelectProduct: (id: ProductCategoryId, initialColorId?: string) => void;
  onRequestQuote: (product: ProductItem, variantName?: string) => void;
  onOpenCatalog: (product: ProductItem) => void;
}

export function ProductCatalogSection({
  onSelectProduct,
  onOpenCatalog,
}: ProductCatalogSectionProps) {
  const { language, t } = useLanguage();
  const products = useMemo(() => getLocalizedProducts(language), [language]);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredProducts = useMemo(
    () => filterProducts(products, searchQuery),
    [products, searchQuery]
  );

  const [selectedVariantByProduct, setSelectedVariantByProduct] = useState<
    Record<string, string>
  >({});
  const [downloadStateByProduct, setDownloadStateByProduct] = useState<
    Record<string, 'idle' | 'loading' | 'done' | 'error'>
  >({});
  const [downloadErrorByProduct, setDownloadErrorByProduct] = useState<
    Record<string, string>
  >({});

  const handleDirectDownload = async (product: ProductItem) => {
    setDownloadStateByProduct((prev) => ({ ...prev, [product.id]: 'loading' }));
    setDownloadErrorByProduct((prev) => {
      const next = { ...prev };
      delete next[product.id];
      return next;
    });

    try {
      await downloadCatalogPdf(product.pdfUrl, product.pdfDownloadName);
      setDownloadStateByProduct((prev) => ({ ...prev, [product.id]: 'done' }));
      window.setTimeout(() => {
        setDownloadStateByProduct((prev) =>
          prev[product.id] === 'done' ? { ...prev, [product.id]: 'idle' } : prev
        );
      }, 2800);
    } catch (err) {
      setDownloadStateByProduct((prev) => ({ ...prev, [product.id]: 'error' }));
      setDownloadErrorByProduct((prev) => ({
        ...prev,
        [product.id]:
          err instanceof Error ? err.message : t.catalog.downloadErrorFallback,
      }));
    }
  };

  return (
    <section
      id="products"
      className="scroll-mt-16 bg-[var(--bg-canvas)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide mb-2">
              {t.catalog.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
              {t.catalog.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-body)] max-w-md leading-relaxed">
            {t.catalog.description}
          </p>
        </div>

        {/* Real-Time Product Search Bar */}
        <div className="mb-8 lg:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full max-w-xl">
            <label htmlFor="catalog-product-search" className="sr-only">
              {t.catalog.searchLabel}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="catalog-product-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              autoComplete="off"
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] transition-colors focus:outline-none focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-ring)] [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.catalog.searchClearAria}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p
            aria-live="polite"
            data-testid="catalog-search-count"
            className="text-xs sm:text-sm text-[var(--text-muted)] tabular-nums shrink-0"
          >
            {t.catalog.searchResultCount(
              filteredProducts.length,
              products.length
            )}
          </p>
        </div>

        {/* 3-Column Uniform Product Grid or Empty Search State */}
        <Reveal>
          {filteredProducts.length === 0 ? (
            <div
              data-testid="catalog-search-empty"
              className="theme-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-12 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--accent-text)]">
                <Search className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
                {t.catalog.searchEmptyHeading}
              </h3>
              <p className="text-sm text-[var(--text-body)] max-w-md mx-auto leading-relaxed mb-6">
                {t.catalog.searchEmptyDescription(searchQuery.trim())}
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{t.catalog.searchResetButton}</span>
              </button>
            </div>
          ) : (
            <div
              data-testid="catalog-product-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => {
                const hasVariantImages = product.colors.some((c) => Boolean(c.image));
                const isLabeledFinishPicker =
                  hasVariantImages && product.colors.length <= 2;
                const isMultiColorPicker =
                  hasVariantImages && product.colors.length > 2;

            const selectedColorId = selectedVariantByProduct[product.id];
            const activeVariant = isLabeledFinishPicker
              ? product.colors.find(
                  (c) => c.id === (selectedColorId || product.colors[0]?.id)
                ) || product.colors[0]
              : isMultiColorPicker && selectedColorId
                ? product.colors.find((c) => c.id === selectedColorId)
                : undefined;

            const displayImage = activeVariant?.image || product.image;
            const displayImageAlt = activeVariant?.imageAlt || product.imageAlt;

            const cardOrderUrl = buildWhatsAppOrderUrl(
              SITE_CONFIG.whatsappNumber,
              {
                productName: product.name,
                variantName: activeVariant?.name,
              },
              language
            );

            return (
              <article
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="theme-card group h-full bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
              >
                  {/* Product Image Lead (4:3) */}
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProduct(product.id, activeVariant?.id)
                    }
                    aria-label={`${t.catalog.viewDetailAriaPrefix} ${product.name}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-media)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
                  >
                    <SafeImage
                      src={displayImage}
                      alt={displayImageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Clean unboxed metadata + Detail link */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono tabular-nums">{product.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{product.categoryLabel}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProduct(product.id, activeVariant?.id)
                        }
                        className="inline-flex items-center gap-0.5 text-xs font-medium text-[var(--accent-text)] hover:text-[var(--text-primary)] transition-colors shrink-0 cursor-pointer"
                      >
                        <span>{t.catalog.detailButton}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-wide text-[var(--text-primary)] mb-2">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProduct(product.id, activeVariant?.id)
                        }
                        className="text-left hover:text-[var(--accent-text)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] rounded-sm"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="text-sm text-[var(--text-body)] leading-relaxed mb-5">
                      {product.shortDescription}
                    </p>

                    {/* Variations & Direct PDF Download Actions */}
                    <div className="mt-auto space-y-4 pt-5 border-t border-[var(--border-subtle)]">
                      {/* Colors / Finishes */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <p className="text-xs font-medium text-[var(--text-muted)]">
                            {isMultiColorPicker && activeVariant ? (
                              <>
                                {t.catalog.colorLabelPrefix}{' '}
                                <span className="text-[var(--accent-text)] font-semibold">
                                  {activeVariant.name}
                                </span>
                              </>
                            ) : (
                              product.colorSummaryLabel
                            )}
                          </p>
                          {isMultiColorPicker && activeVariant && (
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedVariantByProduct((prev) => {
                                  const next = { ...prev };
                                  delete next[product.id];
                                  return next;
                                })
                              }
                              className="text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-2 transition-colors cursor-pointer shrink-0"
                            >
                              {t.catalog.allColorsButton}
                            </button>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {product.colors.map((swatch) => {
                            if (isLabeledFinishPicker) {
                              const isSelected = swatch.id === activeVariant?.id;
                              return (
                                <button
                                  key={swatch.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedVariantByProduct((prev) => ({
                                      ...prev,
                                      [product.id]: swatch.id,
                                    }))
                                  }
                                  aria-pressed={isSelected}
                                  title={`${t.catalog.variantTitlePrefix} ${swatch.name}`}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                                    isSelected
                                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                                      : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-body)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle-hover)]'
                                  }`}
                                >
                                  <span
                                    className="w-4 h-4 rounded-full inline-block shrink-0"
                                    style={{
                                      backgroundColor: swatch.hex,
                                      border: `1px solid ${swatch.borderHex || 'rgba(148, 163, 184, 0.55)'}`,
                                    }}
                                    aria-hidden="true"
                                  />
                                  <span>{swatch.finishType || swatch.name}</span>
                                </button>
                              );
                            }

                            if (isMultiColorPicker) {
                              const isSelected = swatch.id === activeVariant?.id;
                              return (
                                <button
                                  key={swatch.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedVariantByProduct((prev) => ({
                                      ...prev,
                                      [product.id]:
                                        prev[product.id] === swatch.id
                                          ? ''
                                          : swatch.id,
                                    }))
                                  }
                                  aria-pressed={isSelected}
                                  aria-label={`${product.name} — ${swatch.name}`}
                                  title={`${t.catalog.colorClickTitlePrefix} ${swatch.name}`}
                                  className={`p-0.5 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                                    isSelected
                                      ? 'ring-2 ring-[var(--accent-border)] ring-offset-2 ring-offset-[var(--bg-surface)] scale-110'
                                      : 'hover:scale-110 hover:ring-2 hover:ring-[var(--border-strong)]'
                                  }`}
                                >
                                  <span
                                    className="w-5 h-5 rounded-full block shrink-0 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.18)]"
                                    style={{
                                      backgroundColor: swatch.hex,
                                      border: `1px solid ${swatch.borderHex || 'rgba(148, 163, 184, 0.55)'}`,
                                    }}
                                    aria-hidden="true"
                                  />
                                </button>
                              );
                            }

                            return null;
                          })}
                        </div>
                      </div>

                      {/* Size Summary */}
                      <div>
                        <p className="text-xs font-medium text-[var(--text-muted)] mb-1">
                          {t.catalog.sizesAndPdfLabel}
                        </p>
                        <p className="text-xs text-[var(--text-body)] leading-relaxed">
                          {product.sizeSummary}
                        </p>
                      </div>

                      {/* Card Actions: In-App PDF Catalog Viewer + Direct Blob PDF Download + WhatsApp Order */}
                      <div className="pt-2 space-y-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <div className="flex flex-1 gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenCatalog(product)}
                              aria-label={`${t.catalog.viewCatalogAriaPrefix} ${product.name}`}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                            >
                              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>{t.catalog.viewCatalogButton}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDirectDownload(product)}
                              disabled={downloadStateByProduct[product.id] === 'loading'}
                              aria-label={`${t.catalog.downloadPdfAriaPrefix} ${product.name}`}
                              title={`${t.catalog.downloadPdfTitlePrefix} ${product.pdfDownloadName}`}
                              className={`inline-flex items-center justify-center px-3 py-2.5 text-sm font-medium rounded-lg border transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2 disabled:opacity-60 ${
                                downloadStateByProduct[product.id] === 'done'
                                  ? 'bg-[var(--bg-success-soft)] border-[var(--border-success)] text-[var(--text-success)]'
                                  : 'bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border-[var(--border-strong)] text-[var(--text-primary)]'
                              }`}
                            >
                              {downloadStateByProduct[product.id] === 'loading' ? (
                                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                              ) : downloadStateByProduct[product.id] === 'done' ? (
                                <Check className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Download className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                          <a
                            href={cardOrderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.catalog.orderWaAriaPrefix} ${product.name}`}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{t.catalog.orderWaButton}</span>
                          </a>
                        </div>
                        {downloadErrorByProduct[product.id] && (
                          <p
                            role="alert"
                            className="text-xs text-[var(--text-danger)] leading-snug"
                          >
                            {downloadErrorByProduct[product.id]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
              </article>
            );
          })}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
