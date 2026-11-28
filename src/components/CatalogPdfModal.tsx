import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  FileText,
  Loader2,
  MessageCircle,
  RefreshCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { SITE_CONFIG } from '../config/siteConfig';
import type { ProductItem } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchCatalogPdf, triggerPdfBlobDownload } from '../utils/catalogPdf';
import { buildWhatsAppOrderUrl } from '../utils/inquiryLogic';

// Ensure pdfjs-dist works on browsers without ES2024/ES2026 helper methods
if (typeof Promise !== 'undefined' && typeof (Promise as unknown as Record<string, unknown>).withResolvers !== 'function') {
  (Promise as unknown as Record<string, unknown>).withResolvers = function <T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

if (typeof Map !== 'undefined' && typeof (Map.prototype as unknown as Record<string, unknown>).getOrInsertComputed !== 'function') {
  (Map.prototype as unknown as Record<string, unknown>).getOrInsertComputed = function <K, V>(
    this: Map<K, V>,
    key: K,
    callback: (k: K) => V
  ): V {
    if (this.has(key)) {
      return this.get(key) as V;
    }
    const value = callback(key);
    this.set(key, value);
    return value;
  };
}

GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CatalogPdfModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

interface RenderedPdfPage {
  pageNumber: number;
  imageUrl: string;
  aspectRatio: number;
  isBlobUrl: boolean;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.75;
const ZOOM_STEP = 0.25;
const RENDER_TARGET_PX = 1240;

function canvasToImageUrl(
  canvas: HTMLCanvasElement
): Promise<{ url: string; isBlobUrl: boolean }> {
  return new Promise((resolve) => {
    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve({ url: URL.createObjectURL(blob), isBlobUrl: true });
          } else {
            resolve({ url: canvas.toDataURL('image/jpeg', 0.94), isBlobUrl: false });
          }
        },
        'image/webp',
        0.95
      );
      return;
    }
    resolve({ url: canvas.toDataURL('image/jpeg', 0.94), isBlobUrl: false });
  });
}

function revokeRenderedPages(pages: RenderedPdfPage[]): void {
  for (const page of pages) {
    if (page.isBlobUrl) {
      URL.revokeObjectURL(page.imageUrl);
    }
  }
}

export function CatalogPdfModal({ product, onClose }: CatalogPdfModalProps) {
  const { language, t } = useLanguage();
  const [renderedPages, setRenderedPages] = useState<RenderedPdfPage[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [downloadStatus, setDownloadStatus] = useState<
    'idle' | 'downloading' | 'done' | 'error'
  >('idle');
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  // Lock page scroll & close on Escape while modal is open
  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  // Fetch PDF bytes via same-origin fetch() and render each page progressively
  useEffect(() => {
    if (!product) {
      setRenderedPages((prev) => {
        revokeRenderedPages(prev);
        return [];
      });
      setTotalPages(0);
      setPdfBlob(null);
      setErrorMessage(null);
      setDownloadStatus('idle');
      return;
    }

    let cancelled = false;
    const createdPages: RenderedPdfPage[] = [];

    setLoading(true);
    setErrorMessage(null);
    setRenderedPages((prev) => {
      revokeRenderedPages(prev);
      return [];
    });
    setTotalPages(0);
    setPdfBlob(null);
    setZoom(1);
    setDownloadStatus('idle');

    const loadAndRenderCatalog = async () => {
      let loadingTask: ReturnType<typeof getDocument> | null = null;
      try {
        const { bytes, blob } = await fetchCatalogPdf(product.pdfUrl, {
          bypassCache: reloadNonce > 0,
        });
        if (cancelled) return;

        setPdfBlob(blob);

        // Pass a cloned buffer so PDF.js worker transfer never detaches our download Blob
        loadingTask = getDocument({
          data: bytes.slice(),
          isOffscreenCanvasSupported: false,
        });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setTotalPages(pdfDoc.numPages);

        for (let pageNumber = 1; pageNumber <= pdfDoc.numPages; pageNumber += 1) {
          if (cancelled) break;

          const page = await pdfDoc.getPage(pageNumber);
          if (cancelled) break;

          const unscaledViewport = page.getViewport({ scale: 1 });
          const renderScale = RENDER_TARGET_PX / unscaledViewport.width;
          const viewport = page.getViewport({ scale: renderScale });

          const offscreenCanvas = document.createElement('canvas');
          offscreenCanvas.width = Math.floor(viewport.width);
          offscreenCanvas.height = Math.floor(viewport.height);

          const renderTask = page.render({
            canvas: offscreenCanvas,
            viewport,
          });
          await renderTask.promise;
          if (cancelled) break;

          const { url, isBlobUrl } = await canvasToImageUrl(offscreenCanvas);
          if (cancelled) {
            if (isBlobUrl) URL.revokeObjectURL(url);
            break;
          }

          const renderedPage: RenderedPdfPage = {
            pageNumber,
            imageUrl: url,
            aspectRatio: unscaledViewport.width / unscaledViewport.height,
            isBlobUrl,
          };
          createdPages.push(renderedPage);
          setRenderedPages([...createdPages]);
          if (pageNumber === 1) {
            setLoading(false);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error
              ? err.message
              : 'Gagal memuat file katalog PDF. Silakan coba lagi.'
          );
        }
      } finally {
        if (loadingTask && typeof loadingTask.destroy === 'function') {
          loadingTask.destroy().catch(() => {});
        }
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadAndRenderCatalog();

    return () => {
      cancelled = true;
      if (createdPages.length > 0) {
        revokeRenderedPages(createdPages);
      }
    };
  }, [product, reloadNonce]);

  const handleDownload = useCallback(async () => {
    if (!product) return;
    setDownloadStatus('downloading');
    try {
      let blobToSave = pdfBlob;
      if (!blobToSave) {
        const fetched = await fetchCatalogPdf(product.pdfUrl);
        blobToSave = fetched.blob;
        setPdfBlob(blobToSave);
      }
      triggerPdfBlobDownload(blobToSave, product.pdfDownloadName);
      setDownloadStatus('done');
      window.setTimeout(() => {
        setDownloadStatus((current) => (current === 'done' ? 'idle' : current));
      }, 2800);
    } catch (err) {
      setDownloadStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Gagal mengunduh file katalog PDF. Silakan coba lagi.'
      );
    }
  }, [product, pdfBlob]);

  if (!product) {
    return null;
  }

  const pageCount = totalPages || renderedPages.length;
  const whatsappOrderUrl = buildWhatsAppOrderUrl(
    SITE_CONFIG.whatsappNumber,
    {
      productName: product.name,
    },
    language
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-[var(--bg-overlay)]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-5xl h-[92vh] bg-[var(--bg-alt)] border border-[var(--border-strong)] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header & Toolbar */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-start justify-between gap-3 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2
                  id="catalog-pdf-modal-title"
                  className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate"
                >
                  {t.pdfModal.titlePrefix} — {product.name}
                </h2>
                <p className="text-xs text-[var(--text-muted)] truncate">
                  {pageCount > 0 ? `${pageCount} ${t.pdfModal.pagesSuffix} · ` : ''}
                  {product.pdfDownloadName}
                </p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.pdfModal.closeAria}
              className="md:hidden p-2 rounded-lg text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Controls: Zoom + Download PDF + Order WA + Desktop Close */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Zoom Controls */}
            <div className="inline-flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-0.5">
              <button
                type="button"
                onClick={() =>
                  setZoom((z) =>
                    Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2)))
                  )
                }
                disabled={zoom <= MIN_ZOOM || loading || pageCount === 0}
                aria-label={t.pdfModal.zoomOutAria}
                className="p-1.5 rounded-md text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-2 text-xs font-mono tabular-nums text-[var(--text-primary)] select-none">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoom((z) =>
                    Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2)))
                  )
                }
                disabled={zoom >= MAX_ZOOM || loading || pageCount === 0}
                aria-label={t.pdfModal.zoomInAria}
                className="p-1.5 rounded-md text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Reliable In-Place Blob Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloadStatus === 'downloading'}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                downloadStatus === 'done'
                  ? 'bg-[#15803D] hover:bg-[#166534] text-white'
                  : 'bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] text-[var(--accent-fg)]'
              } disabled:opacity-60`}
            >
              {downloadStatus === 'downloading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{t.pdfModal.downloading}</span>
                </>
              ) : downloadStatus === 'done' ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{t.pdfModal.pdfDownloaded}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{t.pdfModal.downloadPdf}</span>
                </>
              )}
            </button>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.pdfModal.orderWa}</span>
            </a>

            {/* Desktop Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.pdfModal.closeAria}
              className="hidden md:inline-flex p-2 rounded-lg text-[var(--text-body)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Rendered PDF Page Stage */}
        <div className="flex-1 overflow-auto bg-[var(--bg-canvas)] px-3 sm:px-7 py-6">
          {loading && (
            <div className="h-full min-h-[360px] flex flex-col items-center justify-center gap-3 text-[var(--text-body)]">
              <Loader2
                className="w-8 h-8 text-[var(--accent-text)] animate-spin"
                aria-hidden="true"
              />
              <p className="text-sm font-medium">
                {t.pdfModal.loadingPrefix} {product.name}...
              </p>
            </div>
          )}

          {!loading && errorMessage && (
            <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center max-w-md mx-auto gap-4">
              <div className="w-12 h-12 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-[var(--text-danger)]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {t.pdfModal.errorHeading}
                </h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  {errorMessage}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setReloadNonce((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.pdfModal.retryButton}</span>
                </button>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.pdfModal.requestViaWa}</span>
                </a>
              </div>
            </div>
          )}

          {!loading && !errorMessage && renderedPages.length > 0 && (
            <div className="space-y-6 pb-4">
              {renderedPages.map((page) => (
                <div
                  key={`${product.id}-page-${page.pageNumber}`}
                  className="flex flex-col items-center"
                >
                  <div
                    className="bg-white rounded-lg shadow-2xl shadow-black/25 overflow-hidden border border-[var(--border-strong)] transition-[width] duration-150"
                    style={{
                      width: `${Math.round(840 * zoom)}px`,
                      maxWidth: zoom <= 1 ? '100%' : 'none',
                    }}
                  >
                    <img
                      src={page.imageUrl}
                      data-testid={`pdf-page-image-${page.pageNumber}`}
                      alt={`${t.pdfModal.titlePrefix} ${product.name} — ${t.pdfModal.pageLabel(page.pageNumber, pageCount)}`}
                      className="block w-full h-auto select-none"
                    />
                  </div>
                  <p className="mt-2 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                    {t.pdfModal.pageLabel(page.pageNumber, pageCount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Info Bar */}
        <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>
            {t.pdfModal.footerCatalogPrefix} {SITE_CONFIG.brandName} ·{' '}
            {product.bulkUnitLabel}
          </span>
          <span className="font-mono tabular-nums">
            {t.pdfModal.footerOrderPrefix}: {SITE_CONFIG.salesContactName} (
            {SITE_CONFIG.whatsappDisplay})
          </span>
        </div>
      </div>
    </div>
  );
}
