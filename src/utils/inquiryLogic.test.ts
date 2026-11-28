import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuotePrefillNote,
  buildWhatsAppInquiryUrl,
  buildWhatsAppOrderUrl,
  filterGalleryItems,
  getProductById,
  INITIAL_INQUIRY_STATE,
  normalizePhoneDigits,
  validateWholesaleInquiry,
} from './inquiryLogic';
import { CATALOG_PDF_FILES, GALLERY_ITEMS, PRODUCTS } from '../data/catalog';
import { filterOrderProofs, ORDER_PROOF_ITEMS } from '../data/orderProofs';

test('validateWholesaleInquiry rejects empty required fields with field-level errors', () => {
  const result = validateWholesaleInquiry(INITIAL_INQUIRY_STATE);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.whatsapp);
  assert.ok(result.errors.product);
  assert.ok(result.errors.message);
  assert.equal(result.errors.company, undefined);
});

test('validateWholesaleInquiry rejects invalid WhatsApp phone length', () => {
  const result = validateWholesaleInquiry({
    topic: 'Komplain Pesanan',
    name: 'Budi Santoso',
    company: 'CV Maju Jaya',
    whatsapp: '08123',
    product: 'Polymailer Hitam',
    referenceInfo: 'Nota #1042',
    message: 'Jumlah karung yang diterima kurang 1 bal.',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.whatsapp);
  assert.equal(result.errors.name, undefined);
});

test('validateWholesaleInquiry accepts valid complaint, question, and special-request inquiries', () => {
  const result = validateWholesaleInquiry({
    topic: 'Kebutuhan Khusus',
    name: 'Siti Rahmawati',
    company: '',
    whatsapp: '+62 812-3456-7890',
    product: 'Bubble Mailer (Warna / Putih)',
    referenceInfo: 'Request kirim via kargo udara',
    message: 'Apakah tersedia pilihan warna khusus untuk pengiriman ke Balikpapan?',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('normalizePhoneDigits strips non-numeric formatting characters', () => {
  assert.equal(normalizePhoneDigits('+62 812-3456-7890'), '6281234567890');
  assert.equal(normalizePhoneDigits('0811 2233 4455'), '081122334455');
});

test('buildWhatsAppInquiryUrl encodes complaint, product question, and special request details properly', () => {
  const url = buildWhatsAppInquiryUrl('6281313093846', {
    topic: 'Komplain Pesanan',
    name: 'Andi Wijaya',
    company: 'PT Kirim Cepat',
    whatsapp: '081299887766',
    product: 'Zipper Bag (Bening / Doff)',
    referenceInfo: 'Nota #HG-882',
    message: 'Ada 2 pack zipper yang segelnya kurang rapat.',
  });
  assert.ok(url.startsWith('https://wa.me/6281313093846?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Komplain Pesanan'));
  assert.ok(decoded.includes('HG POLY'));
  assert.ok(decoded.includes('Andi Wijaya'));
  assert.ok(decoded.includes('PT Kirim Cepat'));
  assert.ok(decoded.includes('Zipper Bag (Bening / Doff)'));
  assert.ok(decoded.includes('No. Nota / Tanggal Order: Nota #HG-882'));
  assert.ok(decoded.includes('Ada 2 pack zipper yang segelnya kurang rapat.'));
});

test('buildWhatsAppOrderUrl formats direct item order link cleanly', () => {
  const url = buildWhatsAppOrderUrl('6281313093846', {
    productName: 'Polymailer',
    variantName: 'Hitam (Black)',
  });
  assert.ok(url.startsWith('https://wa.me/6281313093846?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('pemesanan (order)'));
  assert.ok(decoded.includes('Polymailer'));
  assert.ok(decoded.includes('Hitam (Black)'));
});

test('each product links directly to its uploaded official PDF catalog for download', () => {
  const poly = getProductById(PRODUCTS, 'polymailer');
  assert.equal(poly?.pdfUrl, CATALOG_PDF_FILES.polymailer);
  assert.ok(poly?.pdfDownloadName.endsWith('.pdf'));

  const bubble = getProductById(PRODUCTS, 'bubble-mailer');
  assert.equal(bubble?.pdfUrl, CATALOG_PDF_FILES.bubbleMailer);
  assert.ok(bubble?.pdfDownloadName.endsWith('.pdf'));

  const zipper = getProductById(PRODUCTS, 'zipper-bag');
  assert.equal(zipper?.pdfUrl, CATALOG_PDF_FILES.zipperBag);
  assert.ok(zipper?.pdfDownloadName.endsWith('.pdf'));
});

test('filterGalleryItems returns all items for "all" and narrows accurately by category', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.equal(all.length, GALLERY_ITEMS.length);

  const polymailers = filterGalleryItems(GALLERY_ITEMS, 'polymailer');
  assert.ok(polymailers.length > 0);
  assert.ok(polymailers.every((item) => item.category === 'polymailer'));

  const facility = filterGalleryItems(GALLERY_ITEMS, 'facility');
  assert.equal(facility.length, 2);
});

test('getProductById finds products accurately and returns undefined for null', () => {
  assert.equal(getProductById(PRODUCTS, null), undefined);
  const poly = getProductById(PRODUCTS, 'polymailer');
  assert.equal(poly?.name, 'Polymailer');
  assert.equal(poly?.colors.length, 8);

  const zipper = getProductById(PRODUCTS, 'zipper-bag');
  assert.equal(zipper?.colors.length, 2);
});

test('buildQuotePrefillNote includes product and optional variant name for order flow', () => {
  const withVariant = buildQuotePrefillNote('Polymailer', 'Biru Muda (Sky Blue)');
  assert.ok(withVariant.includes('Polymailer'));
  assert.ok(withVariant.includes('Biru Muda (Sky Blue)'));
  assert.ok(withVariant.toLowerCase().includes('order'));

  const withoutVariant = buildQuotePrefillNote('Zipper Bag');
  assert.ok(withoutVariant.includes('Zipper Bag'));
  assert.ok(withoutVariant.toLowerCase().includes('order'));
});

test('filterOrderProofs returns all 12 uploaded WA order and delivery proof assets with accurate category filtering', () => {
  const all = filterOrderProofs(ORDER_PROOF_ITEMS, 'all');
  assert.equal(all.length, 12);
  assert.ok(all.every((item) => item.image.startsWith('/assets/aistudio/')));

  const deliveries = filterOrderProofs(ORDER_PROOF_ITEMS, 'delivery-proof');
  assert.equal(deliveries.length, 5);
  assert.ok(deliveries.every((item) => item.category === 'delivery-proof'));

  const waOrders = filterOrderProofs(ORDER_PROOF_ITEMS, 'wa-order');
  assert.equal(waOrders.length, 7);
  assert.ok(waOrders.every((item) => item.category === 'wa-order'));
});
