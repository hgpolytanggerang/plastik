import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  FileText,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { type ProductCategoryId, type ProductItem } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProducts } from '../i18n/translations';
import { downloadCatalogPdf } from '../utils/catalogPdf';
import { buildWhatsAppOrderUrl } from '../utils/inquiryLogic';
import { SafeImage } from './SafeImage';

interface ProductDetailViewProps {
  product: ProductItem;
  initialColorId?: string;
  onBack: () => void;
  onSelectOtherProduct: (id: ProductCategoryId) => void;
  onRequestQuote: (product: ProductItem, selectedVariantName: string) => void;
  onOpenCatalog: (product: ProductItem) => void;
}

export function ProductDetailView({
  product,
  initialColorId,
  onBack,
  onSelectOtherProduct,
  onRequestQuote,
  onOpenCatalog,
}: ProductDetailViewProps) {
  const { language, t } = useLanguage();
  const localizedProducts = useMemo(
    () => getLocalizedProducts(language),
    [language]
  );

  const defaultColorId =
    (initialColorId &&
      product.colors.find((c) => c.id === initialColorId)?.id) ||
    product.colors[0]?.id ||
    '';

  const variantColorsWithImages = product.colors.filter((c) => Boolean(c.image));
  const isCompactVariantGallery =
    variantColorsWithImages.length > 0 && variantColorsWithImages.length <= 2;
  const isDynamicColorRollGallery = variantColorsWithImages.length > 2;

  const [selectedColorId, setSelectedColorId] = useState<string>(defaultColorId);

  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) || product.colors[0];

  const photos = isCompactVariantGallery
    ? [
        ...variantColorsWithImages.map((c) => ({
          src: c.image!,
          alt: c.imageAlt || `${product.name} ${c.name}`,
          label: `${t.pdp.variantPhotoPrefix} ${c.finishType || c.name}`,
          variantId: c.id as string | undefined,
        })),
        {
          src: product.secondaryImage,
          alt: `${product.name} — ${t.pdp.bulkStockLabel}`,
          label: t.pdp.bulkStockLabel,
          variantId: undefined as string | undefined,
        },
      ]
    : isDynamicColorRollGallery
      ? [
          {
            src: selectedColor?.image || product.image,
            alt: selectedColor?.imageAlt || product.imageAlt,
            label:
              product.id === 'polymailer'
                ? `${t.pdp.rollPrefix} ${selectedColor?.name || product.name}`
                : `Bubble Mailer ${selectedColor?.name || ''}`.trim(),
            variantId: selectedColor?.id as string | undefined,
          },
          {
            src: product.image,
            alt: product.imageAlt,
            label: t.pdp.collection8ColorsLabel,
            variantId: undefined as string | undefined,
          },
          {
            src: product.secondaryImage,
            alt: `${product.name} — ${t.pdp.materialDetailLabel}`,
            label:
              product.id === 'polymailer'
                ? t.pdp.materialDetailLabel
                : t.pdp.bulkStockLabel,
            variantId: undefined as string | undefined,
          },
        ]
      : [
          {
            src: product.image,
            alt: product.imageAlt,
            label: `${t.pdp.mainPhotoPrefix} ${product.name}`,
            variantId: undefined as string | undefined,
          },
          {
            src: product.secondaryImage,
            alt: `${product.name} — ${t.pdp.materialDetailLabel}`,
            label:
              product.id === 'polymailer'
                ? t.pdp.materialDetailLabel
                : t.pdp.bulkStockLabel,
            variantId: undefined as string | undefined,
          },
        ];

  const initialPhotoIdx = isCompactVariantGallery
    ? Math.max(
        0,
        photos.findIndex((p) => p.variantId === defaultColorId)
      )
    : isDynamicColorRollGallery
      ? initialColorId
        ? 0
        : 1
      : 0;

  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(initialPhotoIdx);

  const handleSelectColor = (colorId: string) => {
    setSelectedColorId(colorId);
    if (isDynamicColorRollGallery) {
      setActivePhotoIndex(0);
      return;
    }
    const matchingPhotoIdx = photos.findIndex((p) => p.variantId === colorId);
    if (matchingPhotoIdx >= 0) {
      setActivePhotoIndex(matchingPhotoIdx);
    }
  };

  const [downloadStatus, setDownloadStatus] = useState<
    'idle' | 'loading' | 'done' | 'error'
  >('idle');
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDirectDownload = async () => {
    setDownloadStatus('loading');
    setDownloadError(null);
    try {
      await downloadCatalogPdf(product.pdfUrl, product.pdfDownloadName);
      setDownloadStatus('done');
      window.setTimeout(() => {
        setDownloadStatus((current) => (current === 'done' ? 'idle' : current));
      }, 2800);
    } catch (err) {
      setDownloadStatus('error');
      setDownloadError(
        err instanceof Error ? err.message : t.pdp.downloadErrorFallback
      );
    }
  };

  const whatsappDirectOrderUrl = buildWhatsAppOrderUrl(
    SITE_CONFIG.whatsappNumber,
    {
      productName: product.name,
      variantName: selectedColor?.name,
    },
    language
  );

  const otherProducts = localizedProducts.filter((p) => p.id !== product.id);

  return (
    <div className="bg-[var(--bg-canvas)] min-h-[calc(100vh-4rem)] py-10 lg:py-14 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-body)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.pdp.backToCatalog}</span>
          </button>

          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[var(--text-muted)] flex items-center gap-2"
          >
            <span>{t.pdp.breadcrumbHome}</span>
            <span aria-hidden="true">/</span>
            <span>{t.pdp.breadcrumbProducts}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text-primary)] font-medium">{product.name}</span>
          </nav>
        </div>

        {/* Contiguous 2-Column PDP Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Gallery Column */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="theme-card aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)]">
              <SafeImage
                src={photos[activePhotoIndex].src}
                alt={photos[activePhotoIndex].alt}
                fallbackTitle={product.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Switcher */}
            <div
              className={`grid gap-3 ${
                photos.length > 2 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'
              }`}
            >
              {photos.map((photo, idx) => {
                const isSelected = activePhotoIndex === idx;
                return (
                  <button
                    key={photo.label}
                    type="button"
                    onClick={() => {
                      setActivePhotoIndex(idx);
                      if (photo.variantId) {
                        handleSelectColor(photo.variantId);
                      }
                    }}
                    aria-pressed={isSelected}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                      isSelected
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-[var(--bg-media)]">
                      <SafeImage
                        src={photo.src}
                        alt={photo.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-primary)] leading-snug">
                      {photo.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Product Specification & Ordering Module */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
                <span className="font-mono tabular-nums">{product.code}</span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.bulkUnitLabel}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
                {product.name}
              </h1>

              <p className="text-base text-[var(--text-primary)] leading-relaxed mb-3">
                {product.shortDescription}
              </p>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                {product.detailedOverview}
              </p>
            </div>

            {/* Interactive Color / Finish Selector */}
            <div className="pt-6 border-t border-[var(--border-subtle)]">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  {product.id === 'zipper-bag'
                    ? t.pdp.finishPickerHeading
                    : t.pdp.colorPickerHeading}
                </h2>
                <span className="text-xs font-medium text-[var(--accent-text)]">
                  {t.pdp.selectedPrefix} {selectedColor?.name}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((swatch) => {
                  const isSelected = swatch.id === selectedColor?.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => handleSelectColor(swatch.id)}
                      aria-pressed={isSelected}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                        isSelected
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-body)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0"
                        style={{
                          backgroundColor: swatch.hex,
                          border: `1px solid ${swatch.borderHex || 'rgba(148, 163, 184, 0.55)'}`,
                        }}
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary In-App PDF Viewer, Direct Blob Download & WhatsApp Ordering Actions */}
            <div className="theme-card p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                {product.pricingNote}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCatalog(product)}
                  aria-label={`${t.catalog.viewCatalogAriaPrefix} ${product.name}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.pdp.viewCatalogPdf}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDirectDownload}
                  disabled={downloadStatus === 'loading'}
                  aria-label={`${t.catalog.downloadPdfAriaPrefix} ${product.name}`}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2 disabled:opacity-60 ${
                    downloadStatus === 'done'
                      ? 'bg-[var(--bg-success-soft)] border-[var(--border-success)] text-[var(--text-success)]'
                      : 'bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border-[var(--border-strong)] text-[var(--text-primary)]'
                  }`}
                >
                  {downloadStatus === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                      <span>{t.pdp.downloading}</span>
                    </>
                  ) : downloadStatus === 'done' ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.pdp.pdfDownloaded}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.pdp.downloadPdf}</span>
                    </>
                  )}
                </button>
                <a
                  href={whatsappDirectOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.pdp.orderViaWhatsapp}</span>
                </a>
              </div>
              {downloadError && (
                <p role="alert" className="text-xs text-[var(--text-danger)] leading-snug">
                  {downloadError}
                </p>
              )}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(product, selectedColor?.name || '')
                  }
                  className="text-xs font-medium text-[var(--accent-text)] hover:text-[var(--text-primary)] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {t.pdp.orFillForm}
                </button>
              </div>
            </div>

            {/* Structured Specification Table */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {t.pdp.specsHeading}
                </h2>
                <span className="text-xs text-[var(--accent-text)]">
                  {t.pdp.officialCatalogBadge}
                </span>
              </div>

              <div className="border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y divide-[var(--border-subtle)]">
                {product.specifications.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 py-3.5 bg-[var(--bg-surface)] text-sm"
                  >
                    <dt className="sm:col-span-4 font-medium text-[var(--text-muted)]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-[var(--text-primary)] font-medium">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal Applications */}
            <div className="space-y-3 pt-2">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {t.pdp.idealForHeading}
              </h2>
              <ul className="space-y-2.5">
                {product.idealFor.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-body)]"
                  >
                    <Check
                      className="w-4 h-4 text-[var(--accent-text)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Other Product Categories Cross-Link */}
        <div className="mt-16 pt-12 border-t border-[var(--border-subtle)]">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] mb-6">
            {t.pdp.otherCategoriesHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOtherProduct(item.id)}
                className="theme-card group flex items-center gap-5 p-4 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
              >
                <div className="w-28 h-20 rounded-lg overflow-hidden shrink-0 bg-[var(--bg-media)]">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-muted)] mb-1">
                    {item.code} · {item.colorSummaryLabel}
                  </p>
                  <p className="font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--text-body)] line-clamp-2 mt-1">
                    {item.shortDescription}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
