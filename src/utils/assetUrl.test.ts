import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl converts root-relative paths for relative base ("./")', () => {
  assert.equal(
    resolveAssetUrl('/src/assets/images/hero.jpg', './'),
    './src/assets/images/hero.jpg'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/proof.jpg', './'),
    './assets/aistudio/proof.jpg'
  );
  assert.equal(
    resolveAssetUrl('./assets/aistudio/proof.jpg', './'),
    './assets/aistudio/proof.jpg'
  );
});

test('resolveAssetUrl handles root ("/") and explicit subpath bases cleanly', () => {
  assert.equal(
    resolveAssetUrl('/src/assets/images/hero.jpg', '/'),
    '/src/assets/images/hero.jpg'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/proof.jpg', '/hg-poly'),
    '/hg-poly/assets/aistudio/proof.jpg'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/proof.jpg', '/hg-poly/'),
    '/hg-poly/assets/aistudio/proof.jpg'
  );
});

test('resolveAssetUrl preserves external, data, and blob URLs', () => {
  assert.equal(
    resolveAssetUrl('https://example.com/photo.jpg', './'),
    'https://example.com/photo.jpg'
  );
  assert.equal(
    resolveAssetUrl('data:image/png;base64,abc', './'),
    'data:image/png;base64,abc'
  );
  assert.equal(
    resolveAssetUrl('blob:https://example.com/123', './'),
    'blob:https://example.com/123'
  );
});
