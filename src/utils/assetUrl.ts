/**
 * Resolves static asset URLs so they work both at domain root ("/") and under
 * repository subpaths such as GitHub Pages ("https://user.github.io/repo/").
 */
export function resolveAssetUrl(
  assetPath: string,
  baseUrl?: string
): string {
  const trimmed = assetPath.trim();
  if (!trimmed) {
    return trimmed;
  }

  // Keep absolute, protocol-relative, data, and blob URLs untouched
  if (
    /^https?:\/\//i.test(trimmed) ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  const effectiveBase =
    baseUrl ??
    (typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined' &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : './');

  const normalizedBase = effectiveBase.endsWith('/')
    ? effectiveBase
    : `${effectiveBase}/`;

  // Strip leading "./" or "/" to avoid duplicate slashes or root escapes
  const cleanRelative = trimmed.replace(/^(?:\.\/|\/)+/, '');
  return `${normalizedBase}${cleanRelative}`;
}
