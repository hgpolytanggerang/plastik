/**
 * Utilitas Pengambilan, Validasi, dan Pengunduhan Katalog PDF HG POLY
 * -------------------------------------------------------------------
 * Mengambil file PDF langsung melalui same-origin fetch() lalu membuat Blob
 * di memori agar unduhan dan pratinjau katalog tetap berjalan mulus di dalam
 * iframe preview, desktop, maupun perangkat mobile tanpa membuka tab baru
 * yang berisiko error.
 */

const PDF_MAGIC_HEADER = [0x25, 0x50, 0x44, 0x46, 0x2d] as const; // "%PDF-"

const pdfBytesCache = new Map<string, Uint8Array>();

export interface CatalogPdfData {
  bytes: Uint8Array;
  blob: Blob;
  resolvedUrl: string;
}

/**
 * Resolves a catalog asset path safely against Vite BASE_URL or a provided base path
 * without producing duplicate slashes.
 */
export function resolveCatalogAssetUrl(
  pdfUrl: string,
  baseUrl = '/'
): string {
  const trimmedUrl = pdfUrl.trim();
  if (/^https?:\/\//i.test(trimmedUrl) || trimmedUrl.startsWith('blob:') || trimmedUrl.startsWith('data:')) {
    return trimmedUrl;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanRelativePath = trimmedUrl.replace(/^\/+/, '');
  return `${normalizedBase}${cleanRelativePath}`;
}

/**
 * Verifies that downloaded bytes represent a genuine PDF binary ("%PDF-")
 * rather than an HTML 404/error fallback page or empty payload.
 */
export function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.byteLength < PDF_MAGIC_HEADER.length) {
    return false;
  }
  for (let i = 0; i < PDF_MAGIC_HEADER.length; i += 1) {
    if (bytes[i] !== PDF_MAGIC_HEADER[i]) {
      return false;
    }
  }
  return true;
}

/**
 * Clears the in-memory PDF cache (useful for unit tests or hard refresh).
 */
export function clearCatalogPdfCache(): void {
  pdfBytesCache.clear();
}

/**
 * Fetches and validates a catalog PDF from the same origin, returning both a
 * reusable copy of the bytes (safe to pass to PDF.js workers) and a typed Blob.
 */
export async function fetchCatalogPdf(
  pdfUrl: string,
  options?: {
    baseUrl?: string;
    fetcher?: typeof fetch;
    bypassCache?: boolean;
  }
): Promise<CatalogPdfData> {
  const resolvedUrl = resolveCatalogAssetUrl(
    pdfUrl,
    options?.baseUrl ??
      (typeof import.meta !== 'undefined' &&
      typeof import.meta.env !== 'undefined' &&
      typeof import.meta.env.BASE_URL === 'string'
        ? import.meta.env.BASE_URL
        : '/')
  );

  if (!options?.bypassCache) {
    const cached = pdfBytesCache.get(resolvedUrl);
    if (cached) {
      const copy = cached.slice();
      return {
        bytes: copy,
        blob: new Blob([copy], { type: 'application/pdf' }),
        resolvedUrl,
      };
    }
  }

  const fetchImpl = options?.fetcher ?? fetch;
  let response: Response;
  try {
    response = await fetchImpl(resolvedUrl, {
      method: 'GET',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/pdf,application/octet-stream;q=0.9,*/*;q=0.8',
      },
    });
  } catch {
    throw new Error(
      'Gagal terhubung ke server saat memuat katalog PDF. Periksa koneksi internet Anda lalu coba lagi.'
    );
  }

  if (!response.ok) {
    throw new Error(
      `File katalog PDF tidak dapat diakses (kode ${response.status}). Silakan coba lagi atau hubungi tim kami via WhatsApp.`
    );
  }

  const buffer = await response.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (!isValidPdfBytes(bytes)) {
    throw new Error(
      'Format file katalog yang diterima tidak valid (bukan dokumen PDF). Silakan muat ulang halaman dan coba lagi.'
    );
  }

  pdfBytesCache.set(resolvedUrl, bytes.slice());

  return {
    bytes,
    blob: new Blob([bytes], { type: 'application/pdf' }),
    resolvedUrl,
  };
}

/**
 * Triggers a clean in-place browser download from a Blob without navigating
 * away or opening an error-prone new tab.
 */
export function triggerPdfBlobDownload(blob: Blob, downloadName: string): void {
  const safeName = downloadName.toLowerCase().endsWith('.pdf')
    ? downloadName
    : `${downloadName}.pdf`;
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = safeName;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 60_000);
}

/**
 * Fetches (or reads from cache) the PDF and immediately triggers a safe Blob download.
 */
export async function downloadCatalogPdf(
  pdfUrl: string,
  downloadName: string
): Promise<void> {
  const { blob } = await fetchCatalogPdf(pdfUrl);
  triggerPdfBlobDownload(blob, downloadName);
}
