import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearCatalogPdfCache,
  fetchCatalogPdf,
  isValidPdfBytes,
  resolveCatalogAssetUrl,
} from './catalogPdf';

test('resolveCatalogAssetUrl normalizes root-relative paths with default and custom base URLs', () => {
  assert.equal(
    resolveCatalogAssetUrl('/assets/aistudio/katalog.pdf', '/'),
    '/assets/aistudio/katalog.pdf'
  );
  assert.equal(
    resolveCatalogAssetUrl('/assets/aistudio/katalog.pdf', '/hg-poly/'),
    '/hg-poly/assets/aistudio/katalog.pdf'
  );
  assert.equal(
    resolveCatalogAssetUrl('assets/aistudio/katalog.pdf', './'),
    './assets/aistudio/katalog.pdf'
  );
  assert.equal(
    resolveCatalogAssetUrl('/assets/aistudio/katalog.pdf', './'),
    './assets/aistudio/katalog.pdf'
  );
  assert.equal(
    resolveCatalogAssetUrl('https://example.com/file.pdf', '/sub/'),
    'https://example.com/file.pdf'
  );
});

test('isValidPdfBytes accepts %PDF- header and rejects HTML fallback or empty payload', () => {
  const validPdf = new TextEncoder().encode('%PDF-1.4\n1 0 obj\n<<>>\nendobj\n');
  const htmlFallback = new TextEncoder().encode('<!doctype html><html><body>Not Found</body></html>');
  const empty = new Uint8Array(0);

  assert.equal(isValidPdfBytes(validPdf), true);
  assert.equal(isValidPdfBytes(htmlFallback), false);
  assert.equal(isValidPdfBytes(empty), false);
});

test('fetchCatalogPdf returns validated Blob and caches bytes for subsequent calls', async () => {
  clearCatalogPdfCache();
  let callCount = 0;
  const mockPdfBytes = new TextEncoder().encode('%PDF-1.4\n%HG POLY Catalog\n');

  const mockFetcher = (async () => {
    callCount += 1;
    return new Response(mockPdfBytes, {
      status: 200,
      headers: { 'Content-Type': 'application/pdf' },
    });
  }) as typeof fetch;

  const first = await fetchCatalogPdf('/assets/aistudio/test.pdf', {
    baseUrl: '/',
    fetcher: mockFetcher,
  });
  assert.equal(callCount, 1);
  assert.equal(first.blob.type, 'application/pdf');
  assert.equal(first.bytes.byteLength, mockPdfBytes.byteLength);

  // Mutating returned bytes should not corrupt cached copy
  first.bytes[0] = 0x00;

  const second = await fetchCatalogPdf('/assets/aistudio/test.pdf', {
    baseUrl: '/',
    fetcher: mockFetcher,
  });
  assert.equal(callCount, 1);
  assert.equal(isValidPdfBytes(second.bytes), true);
});

test('fetchCatalogPdf throws descriptive error on HTTP 404 or HTML error response', async () => {
  clearCatalogPdfCache();

  const notFoundFetcher = (async () =>
    new Response('Not found', { status: 404 })) as typeof fetch;

  await assert.rejects(
    () =>
      fetchCatalogPdf('/assets/aistudio/missing.pdf', {
        baseUrl: '/',
        fetcher: notFoundFetcher,
        bypassCache: true,
      }),
    /kode 404/
  );

  const htmlFetcher = (async () =>
    new Response('<!doctype html><html><body>SPA Index</body></html>', {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    })) as typeof fetch;

  await assert.rejects(
    () =>
      fetchCatalogPdf('/assets/aistudio/spa-fallback.pdf', {
        baseUrl: '/',
        fetcher: htmlFetcher,
        bypassCache: true,
      }),
    /bukan dokumen PDF/
  );
});
