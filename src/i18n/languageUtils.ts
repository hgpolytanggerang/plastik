export type Language = 'id' | 'en';

export const DEFAULT_LANGUAGE: Language = 'id';
export const LANGUAGE_STORAGE_KEY = 'hgpoly_language';

/**
 * Normalizes any raw locale string (e.g. 'en', 'EN-US', 'id-ID') into a supported Language.
 */
export function normalizeLanguage(value?: string | null): Language {
  if (!value) return DEFAULT_LANGUAGE;
  const cleaned = value.trim().toLowerCase();
  if (cleaned === 'en' || cleaned.startsWith('en-') || cleaned.startsWith('en_')) {
    return 'en';
  }
  if (cleaned === 'id' || cleaned.startsWith('id-') || cleaned.startsWith('id_')) {
    return 'id';
  }
  return DEFAULT_LANGUAGE;
}

/**
 * Resolves initial language with deterministic precedence:
 * 1. Explicit URL query (?lang=en or ?lang=id) for direct international sharing
 * 2. Previously saved user preference in localStorage
 * 3. Default Indonesian ('id')
 */
export function resolveInitialLanguage(options?: {
  search?: string;
  stored?: string | null;
}): Language {
  if (options?.search) {
    const params = new URLSearchParams(options.search);
    const queryLang = params.get('lang');
    if (queryLang) {
      const lowered = queryLang.trim().toLowerCase();
      if (lowered.startsWith('en') || lowered.startsWith('id')) {
        return normalizeLanguage(lowered);
      }
    }
  }

  if (options?.stored) {
    const lowered = options.stored.trim().toLowerCase();
    if (lowered.startsWith('en') || lowered.startsWith('id')) {
      return normalizeLanguage(lowered);
    }
  }

  return DEFAULT_LANGUAGE;
}
