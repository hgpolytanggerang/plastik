import type { GalleryFilterId, GalleryItem, ProductCategoryId, ProductItem } from '../data/catalog';
import type { Language } from '../i18n/languageUtils';

export type SupportTopic =
  | 'Komplain Pesanan'
  | 'Pertanyaan Produk'
  | 'Kebutuhan Khusus';

export interface WholesaleInquiryData {
  topic: SupportTopic;
  name: string;
  company: string;
  whatsapp: string;
  product: string;
  referenceInfo: string;
  message: string;
}

export interface WholesaleValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof WholesaleInquiryData, string>>;
}

export const INITIAL_INQUIRY_STATE: WholesaleInquiryData = {
  topic: 'Pertanyaan Produk',
  name: '',
  company: '',
  whatsapp: '',
  product: '',
  referenceInfo: '',
  message: '',
};

/**
 * Normalizes a phone input string to digits only (preserving international prefix logic).
 */
export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

/**
 * Validates customer support form data (complaints, product questions, and special requests)
 * without silently substituting defaults.
 */
export function validateWholesaleInquiry(
  data: WholesaleInquiryData,
  lang: Language = 'id'
): WholesaleValidationResult {
  const errors: Partial<Record<keyof WholesaleInquiryData, string>> = {};
  const isEn = lang === 'en';

  if (!data.topic || !data.topic.trim()) {
    errors.topic = isEn
      ? 'Please select an inquiry category first.'
      : 'Pilih kategori pesan Anda terlebih dahulu.';
  }

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = isEn
      ? 'Please enter your full name (minimum 2 characters).'
      : 'Masukkan nama lengkap Anda (minimal 2 karakter).';
  }

  const digits = normalizePhoneDigits(data.whatsapp);
  if (!digits) {
    errors.whatsapp = isEn
      ? 'Please enter an active WhatsApp number.'
      : 'Masukkan nomor WhatsApp aktif yang dapat dihubungi.';
  } else if (digits.length < 9 || digits.length > 15) {
    errors.whatsapp = isEn
      ? 'Invalid WhatsApp number format (9–15 digits).'
      : 'Format nomor WhatsApp tidak valid (9–15 digit angka).';
  }

  if (!data.product.trim()) {
    errors.product = isEn
      ? 'Please select the related product.'
      : 'Pilih produk terkait yang ingin ditanyakan atau dilaporkan.';
  }

  if (!data.message.trim() || data.message.trim().length < 5) {
    errors.message = isEn
      ? 'Please describe your complaint, question, or special request (minimum 5 characters).'
      : 'Tuliskan detail komplain, pertanyaan, atau kebutuhan khusus Anda (minimal 5 karakter).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a clean wa.me URL with a structured customer support message
 * for complaints, product questions, or special requests.
 */
export function buildWhatsAppInquiryUrl(
  businessPhone: string,
  inquiry?: Partial<WholesaleInquiryData>,
  fallbackGreeting?: string,
  lang: Language = 'id'
): string {
  const sanitizedTarget = normalizePhoneDigits(businessPhone);
  const isEn = lang === 'en';

  if (!inquiry || (!inquiry.name && !inquiry.message)) {
    const text =
      fallbackGreeting ||
      (isEn
        ? 'Hello Hans / HG POLY Team, I would like to inquire about wholesale packaging orders. Could you share stock availability and ordering details?'
        : 'Halo Hans / Tim HG POLY, saya ingin melakukan pemesanan (order) grosir packaging. Mohon info ketersediaan stok dan proses order.');
    return `https://wa.me/${sanitizedTarget}?text=${encodeURIComponent(text)}`;
  }

  const rawTopic = inquiry.topic?.trim() || 'Pertanyaan Produk';
  const topicLabel = isEn
    ? rawTopic === 'Komplain Pesanan'
      ? 'Order Complaint'
      : rawTopic === 'Kebutuhan Khusus'
        ? 'Special Request'
        : 'Product Question'
    : rawTopic;

  const referenceFieldLabel = isEn
    ? rawTopic === 'Komplain Pesanan'
      ? 'Invoice No. / Order Date'
      : rawTopic === 'Kebutuhan Khusus'
        ? 'Estimated Volume / Specification'
        : 'Size / Variant'
    : rawTopic === 'Komplain Pesanan'
      ? 'No. Nota / Tanggal Order'
      : rawTopic === 'Kebutuhan Khusus'
        ? 'Estimasi / Spesifikasi'
        : 'Ukuran / Varian Terkait';

  const lines = isEn
    ? [
        `Hello HG POLY Customer Care Team, I would like to submit a *${topicLabel}*:`,
        '',
        `Category: ${topicLabel}`,
        `Name: ${inquiry.name?.trim() || '-'}`,
      ]
    : [
        `Halo Tim Layanan Pelanggan HG POLY, saya ingin menyampaikan *${topicLabel}*:`,
        '',
        `Kategori: ${topicLabel}`,
        `Nama: ${inquiry.name?.trim() || '-'}`,
      ];

  if (inquiry.company && inquiry.company.trim()) {
    lines.push(
      `${isEn ? 'Store / Company' : 'Toko / Perusahaan'}: ${inquiry.company.trim()}`
    );
  }

  lines.push(
    `${isEn ? 'WhatsApp Number' : 'No. WhatsApp'}: ${inquiry.whatsapp?.trim() || '-'}`
  );
  lines.push(
    `${isEn ? 'Related Product' : 'Produk Terkait'}: ${inquiry.product?.trim() || '-'}`
  );

  if (inquiry.referenceInfo && inquiry.referenceInfo.trim()) {
    lines.push(`${referenceFieldLabel}: ${inquiry.referenceInfo.trim()}`);
  }

  lines.push(
    `${isEn ? 'Message Details' : 'Detail Pesan'}: ${inquiry.message?.trim() || '-'}`
  );
  lines.push('');
  lines.push(
    isEn
      ? 'Thank you in advance for your assistance.'
      : 'Mohon bantuan dan tindak lanjutnya. Terima kasih.'
  );

  return `https://wa.me/${sanitizedTarget}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface WhatsAppOrderItemParams {
  productName: string;
  catalogTitle?: string;
  variantName?: string;
  size?: string;
  packSummary?: string;
}

/**
 * Builds a direct wa.me URL specifically for ordering a product or catalog row.
 */
export function buildWhatsAppOrderUrl(
  businessPhone: string,
  params: WhatsAppOrderItemParams,
  lang: Language = 'id'
): string {
  const sanitizedTarget = normalizePhoneDigits(businessPhone);
  const isEn = lang === 'en';
  const lines = isEn
    ? [
        'Hello Hans / HG POLY Team, I would like to place a wholesale order:',
        '',
        `Product: ${params.catalogTitle || params.productName}`,
      ]
    : [
        'Halo Hans / Tim HG POLY, saya ingin melakukan pemesanan (order):',
        '',
        `Produk: ${params.catalogTitle || params.productName}`,
      ];

  if (params.variantName) {
    lines.push(
      `${isEn ? 'Color / Variant' : 'Warna / Varian'}: ${params.variantName}`
    );
  }
  if (params.size) {
    lines.push(`${isEn ? 'Size' : 'Ukuran'}: ${params.size}`);
  }
  if (params.packSummary) {
    lines.push(`${isEn ? 'Packaging' : 'Kemasan'}: ${params.packSummary}`);
  }

  lines.push(
    isEn ? 'Order Quantity: ... Bales / Sacks' : 'Jumlah Order: ... Ball / Karung'
  );
  lines.push('');
  lines.push(
    isEn
      ? 'Please confirm stock availability and total pricing. Thank you.'
      : 'Mohon konfirmasi ketersediaan stok dan total pembayarannya. Terima kasih.'
  );

  return `https://wa.me/${sanitizedTarget}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Pure filter for gallery photography items.
 */
export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryFilterId
): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

/**
 * Deterministic lookup of a product by ID.
 */
export function getProductById(
  products: ProductItem[],
  id: ProductCategoryId | null
): ProductItem | undefined {
  if (!id) return undefined;
  return products.find((p) => p.id === id);
}

/**
 * Formats a concise human-readable note when pre-filling an order form from a product page.
 */
export function buildQuotePrefillNote(
  productName: string,
  variantName?: string,
  lang: Language = 'id'
): string {
  if (lang === 'en') {
    if (variantName) {
      return `Interested in ordering ${productName} (Selected variant: ${variantName}). Please share stock availability and wholesale per-bale order details.`;
    }
    return `Interested in ordering ${productName}. Please share stock availability and wholesale per-bale order details.`;
  }
  if (variantName) {
    return `Ingin order ${productName} (Varian pilihan: ${variantName}). Mohon info ketersediaan stok dan konfirmasi pemesanan grosir per ball.`;
  }
  return `Ingin order ${productName}. Mohon info ketersediaan stok dan konfirmasi pemesanan grosir per ball.`;
}
