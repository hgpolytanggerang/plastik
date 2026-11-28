import type { ProductItem } from '../data/catalog';

/**
 * Normalizes text for case-insensitive matching and unifies multiplication
 * signs (`×`) with standard ASCII `x` so dimension queries like "10x20"
 * match catalog strings written as "10×20".
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/×/g, 'x')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Builds a single searchable text corpus from a product's visible metadata,
 * variants, specifications, and ideal use cases.
 */
export function buildProductSearchCorpus(product: ProductItem): string {
  const parts: string[] = [
    product.id,
    product.code,
    product.name,
    product.categoryLabel,
    product.shortDescription,
    product.detailedOverview,
    product.colorSummaryLabel,
    product.sizeSummary,
    product.bulkUnitLabel,
    ...product.colors.flatMap((c) => [c.id, c.name, c.finishType ?? '']),
    ...product.specifications.flatMap((s) => [s.label, s.value]),
    ...product.idealFor,
  ];

  return normalizeSearchText(parts.join(' '));
}

/**
 * Filters products in real time using multi-token AND matching.
 * Every whitespace-separated word in the query must appear in the product's
 * normalized search corpus.
 */
export function filterProducts(
  products: ProductItem[],
  rawQuery: string
): ProductItem[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) {
    return products;
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length === 0) {
    return products;
  }

  return products.filter((product) => {
    const corpus = buildProductSearchCorpus(product);
    return tokens.every((token) => corpus.includes(token));
  });
}
