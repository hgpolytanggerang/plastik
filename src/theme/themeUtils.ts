export type ThemeId = 'cobalt-industrial' | 'nordic-studio' | 'carbon-amber';

export interface ThemeOption {
  id: ThemeId;
  mode: 'dark' | 'light';
  swatches: [string, string, string];
  fontName: string;
}

export const DEFAULT_THEME_ID: ThemeId = 'cobalt-industrial';
export const THEME_STORAGE_KEY = 'hgpoly_theme';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cobalt-industrial',
    mode: 'dark',
    swatches: ['#071120', '#0E1C33', '#2563EB'],
    fontName: 'Plus Jakarta Sans',
  },
  {
    id: 'nordic-studio',
    mode: 'light',
    swatches: ['#F7F8FA', '#FFFFFF', '#1D4ED8'],
    fontName: 'Bricolage Grotesque',
  },
  {
    id: 'carbon-amber',
    mode: 'dark',
    swatches: ['#0C0D10', '#171A21', '#F59E0B'],
    fontName: 'Outfit',
  },
];

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((t) => t.id));

export function normalizeThemeId(
  value: string | null | undefined
): ThemeId | null {
  if (!value) return null;
  const cleaned = value.trim().toLowerCase();
  if (VALID_THEME_IDS.has(cleaned as ThemeId)) {
    return cleaned as ThemeId;
  }
  if (cleaned === 'cobalt' || cleaned === 'midnight' || cleaned === 'navy') {
    return 'cobalt-industrial';
  }
  if (cleaned === 'nordic' || cleaned === 'light' || cleaned === 'editorial') {
    return 'nordic-studio';
  }
  if (cleaned === 'carbon' || cleaned === 'obsidian' || cleaned === 'amber') {
    return 'carbon-amber';
  }
  return null;
}

export function resolveInitialTheme(params: {
  queryTheme?: string | null;
  storedTheme?: string | null;
}): ThemeId {
  const fromQuery = normalizeThemeId(params.queryTheme);
  if (fromQuery) return fromQuery;

  const fromStorage = normalizeThemeId(params.storedTheme);
  if (fromStorage) return fromStorage;

  return DEFAULT_THEME_ID;
}
