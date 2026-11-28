import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_LANGUAGE,
  normalizeLanguage,
  resolveInitialLanguage,
} from './languageUtils';
import {
  getLocalizedOrderProofs,
  getLocalizedProducts,
  TRANSLATIONS,
} from './translations';
import {
  buildQuotePrefillNote,
  buildWhatsAppInquiryUrl,
  buildWhatsAppOrderUrl,
  validateWholesaleInquiry,
} from '../utils/inquiryLogic';

test('normalizeLanguage maps Indonesian and English locale variants cleanly', () => {
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('EN-US'), 'en');
  assert.equal(normalizeLanguage('id'), 'id');
  assert.equal(normalizeLanguage('id-ID'), 'id');
  assert.equal(normalizeLanguage('fr'), DEFAULT_LANGUAGE);
  assert.equal(normalizeLanguage(null), DEFAULT_LANGUAGE);
});

test('resolveInitialLanguage prioritizes query parameter over storage and defaults to Indonesian', () => {
  assert.equal(
    resolveInitialLanguage({ search: '?lang=en', stored: 'id' }),
    'en'
  );
  assert.equal(
    resolveInitialLanguage({ search: '?lang=id', stored: 'en' }),
    'id'
  );
  assert.equal(resolveInitialLanguage({ search: '', stored: 'en' }), 'en');
  assert.equal(resolveInitialLanguage({ search: '', stored: null }), 'id');
  assert.equal(
    resolveInitialLanguage({ search: '?lang=invalid', stored: 'en' }),
    'en'
  );
});

test('TRANSLATIONS contains complete ID and EN bundles with localized products and 12 order samples', () => {
  assert.equal(TRANSLATIONS.id.nav.links.home, 'Beranda');
  assert.equal(TRANSLATIONS.en.nav.links.home, 'Home');
  assert.equal(TRANSLATIONS.en.hero.headline, 'Premium Packaging, Factory-Direct Pricing.');

  const idProducts = getLocalizedProducts('id');
  const enProducts = getLocalizedProducts('en');
  assert.equal(idProducts.length, 3);
  assert.equal(enProducts.length, 3);
  assert.equal(enProducts[0].categoryLabel, 'Shipping Envelopes');
  assert.equal(enProducts[0].pdfUrl, idProducts[0].pdfUrl);

  const enProofs = getLocalizedOrderProofs('en');
  assert.equal(enProofs.length, 12);
  assert.equal(enProofs[0].badge, 'Delivery Note & Goods');
});

test('inquiry validation and WhatsApp builders support English output when lang="en"', () => {
  const invalidEn = validateWholesaleInquiry(
    {
      topic: 'Pertanyaan Produk',
      name: '',
      company: '',
      whatsapp: '123',
      product: '',
      referenceInfo: '',
      message: 'hi',
    },
    'en'
  );
  assert.equal(invalidEn.isValid, false);
  assert.match(invalidEn.errors.name || '', /full name/i);
  assert.match(invalidEn.errors.whatsapp || '', /Invalid WhatsApp/i);

  const waUrlEn = buildWhatsAppInquiryUrl(
    '6281313093846',
    {
      topic: 'Kebutuhan Khusus',
      name: 'Alex Tan',
      company: 'Pacific Goods',
      whatsapp: '+6591234567',
      product: 'Polymailer Hitam',
      referenceInfo: '20 bales monthly',
      message: 'Need export quotation for Singapore shipment.',
    },
    undefined,
    'en'
  );
  assert.ok(decodeURIComponent(waUrlEn).includes('Special Request'));
  assert.ok(decodeURIComponent(waUrlEn).includes('Pacific Goods'));

  const orderUrlEn = buildWhatsAppOrderUrl(
    '6281313093846',
    { productName: 'Polymailer', variantName: 'Black' },
    'en'
  );
  assert.ok(decodeURIComponent(orderUrlEn).includes('Order Quantity: ... Bales / Sacks'));
  assert.ok(buildQuotePrefillNote('Polymailer', 'Black', 'en').includes('Interested in ordering'));
});
