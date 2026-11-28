import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_THEME_ID,
  normalizeThemeId,
  resolveInitialTheme,
  THEME_OPTIONS,
} from './themeUtils';
import { TRANSLATIONS } from '../i18n/translations';

test('normalizeThemeId resolves canonical ids and short aliases cleanly', () => {
  assert.equal(normalizeThemeId('cobalt-industrial'), 'cobalt-industrial');
  assert.equal(normalizeThemeId('NORDIC-STUDIO'), 'nordic-studio');
  assert.equal(normalizeThemeId('carbon-amber'), 'carbon-amber');
  assert.equal(normalizeThemeId('light'), 'nordic-studio');
  assert.equal(normalizeThemeId('obsidian'), 'carbon-amber');
  assert.equal(normalizeThemeId('unknown-theme'), null);
  assert.equal(normalizeThemeId(''), null);
});

test('resolveInitialTheme prioritizes query parameter over storage and defaults safely', () => {
  assert.equal(
    resolveInitialTheme({
      queryTheme: 'nordic-studio',
      storedTheme: 'carbon-amber',
    }),
    'nordic-studio'
  );
  assert.equal(
    resolveInitialTheme({
      queryTheme: null,
      storedTheme: 'carbon-amber',
    }),
    'carbon-amber'
  );
  assert.equal(
    resolveInitialTheme({
      queryTheme: 'invalid',
      storedTheme: null,
    }),
    DEFAULT_THEME_ID
  );
});

test('all 3 theme options have complete ID and EN labels and descriptions', () => {
  assert.equal(THEME_OPTIONS.length, 3);
  for (const option of THEME_OPTIONS) {
    assert.equal(option.swatches.length, 3);
    assert.ok(TRANSLATIONS.id.themeSwitcher.themes[option.id].name.length > 0);
    assert.ok(TRANSLATIONS.id.themeSwitcher.themes[option.id].tagline.length > 0);
    assert.ok(TRANSLATIONS.en.themeSwitcher.themes[option.id].name.length > 0);
    assert.ok(TRANSLATIONS.en.themeSwitcher.themes[option.id].tagline.length > 0);
  }
});
