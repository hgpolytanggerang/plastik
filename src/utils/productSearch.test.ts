import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import { getLocalizedProducts } from '../i18n/translations';
import { filterProducts, normalizeSearchText } from './productSearch';

test('normalizeSearchText trims, lowercases, and normalizes multiplication signs', () => {
  assert.equal(normalizeSearchText('  10×20   CM  '), '10x20 cm');
  assert.equal(normalizeSearchText('   '), '');
});

test('filterProducts returns all products when query is empty or whitespace', () => {
  assert.equal(filterProducts(PRODUCTS, '').length, PRODUCTS.length);
  assert.equal(filterProducts(PRODUCTS, '   \t  ').length, PRODUCTS.length);
});

test('filterProducts matches product names and codes case-insensitively', () => {
  const byName = filterProducts(PRODUCTS, 'ZIPPER');
  assert.deepEqual(
    byName.map((p) => p.id),
    ['zipper-bag']
  );

  const byCode = filterProducts(PRODUCTS, 'cat-02');
  assert.deepEqual(
    byCode.map((p) => p.id),
    ['bubble-mailer']
  );
});

test('filterProducts matches color variants, finishes, and normalized dimensions', () => {
  const doff = filterProducts(PRODUCTS, 'doff');
  assert.deepEqual(
    doff.map((p) => p.id),
    ['zipper-bag']
  );

  const dimension = filterProducts(PRODUCTS, '10x20');
  assert.deepEqual(
    dimension.map((p) => p.id),
    ['polymailer']
  );

  const multiToken = filterProducts(PRODUCTS, 'bubble pink');
  assert.deepEqual(
    multiToken.map((p) => p.id),
    ['bubble-mailer']
  );
});

test('filterProducts works with English localized catalog items', () => {
  const enProducts = getLocalizedProducts('en');
  const padded = filterProducts(enProducts, 'padded');
  assert.deepEqual(
    padded.map((p) => p.id),
    ['bubble-mailer']
  );

  const frosted = filterProducts(enProducts, 'frosted matte');
  assert.deepEqual(
    frosted.map((p) => p.id),
    ['zipper-bag']
  );
});

test('filterProducts returns an empty array when no product matches', () => {
  assert.deepEqual(filterProducts(PRODUCTS, 'kardus-tidak-ada'), []);
});
