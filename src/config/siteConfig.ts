/**
 * Konfigurasi Utama Website NusaPack
 * -----------------------------------------------------------
 * Ubah informasi bisnis, nomor WhatsApp, dan alamat di satu file ini
 * tanpa perlu mengubah komponen tampilan lainnya.
 */

export interface SiteConfig {
  brandName: string;
  companyLegalName: string;
  tagline: string;
  whatsappNumber: string; // Format internasional tanpa tanda '+' (contoh: '6281234567890')
  whatsappDisplay: string;
  salesContactName: string;
  email: string;
  businessHours: string;
  locationLabel: string;
  defaultWhatsAppGreeting: string;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'HG POLY',
  companyLegalName: 'HG POLY Packaging Supply',
  tagline: 'Kemasan Premium, Harga Langsung Pabrik.',
  // Nomor WhatsApp bisnis resmi HG POLY (format 628xxxxxxxxxx)
  whatsappNumber: '6281313093846',
  whatsappDisplay: '+62 813-1309-3846',
  salesContactName: 'HANS',
  email: 'hgpolytanggerang@gmail.com',
  businessHours: 'Senin – Sabtu, 08:30 – 17:00 WIB',
  locationLabel: 'Indonesia — Pengiriman Grosir Nasional',
  defaultWhatsAppGreeting:
    'Halo Hans / Tim HG POLY, saya ingin melakukan pemesanan (order) grosir packaging. Mohon info ketersediaan stok dan proses order.',
};

export interface TargetCustomer {
  id: string;
  title: string;
  description: string;
}

export const TARGET_CUSTOMERS: TargetCustomer[] = [
  {
    id: 'marketplace-sellers',
    title: 'Seller Marketplace & Online Shop',
    description:
      'Suplai kemasan harian yang rapi, ringan, dan konsisten untuk operasional pengiriman pesanan rutin.',
  },
  {
    id: 'ecommerce-brands',
    title: 'Perusahaan E-Commerce',
    description:
      'Stok skala besar yang siap mendukung volume pengiriman tinggi dan periode lonjakan kampanye belanja.',
  },
  {
    id: 'distributors-resellers',
    title: 'Distributor & Reseller Packaging',
    description:
      'Struktur harga langsung dari pabrik per karung/bal untuk margin distribusi yang kompetitif.',
  },
  {
    id: 'factories-enterprise',
    title: 'Pabrik & Perusahaan Skala Besar',
    description:
      'Ketersediaan kemasan industri yang terukur untuk lini pengemasan dan kebutuhan logistik internal.',
  },
  {
    id: 'routine-businesses',
    title: 'Pebisnis dengan Kebutuhan Rutin',
    description:
      'Kemitraan pengadaan jangka panjang dengan alur pemesanan ulang grosir yang praktis dan terjamin.',
  },
];

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    number: '01.',
    title: 'Harga Langsung Pabrik',
    description:
      'Harga kompetitif langsung dari pabrik tanpa perantara, memberikan efisiensi biaya pengadaan untuk bisnis dan reseller.',
  },
  {
    number: '02.',
    title: 'Kualitas Konsisten',
    description:
      'Mengutamakan kualitas produk yang konsisten pada setiap batch produksi, mulai dari daya rekat hingga ketahanan kemasan.',
  },
  {
    number: '03.',
    title: 'Variasi Lengkap',
    description:
      'Banyak pilihan ukuran dan warna—mencakup delapan warna unggulan untuk Polymailer & Bubble Mailer serta varian Clear & Doff untuk Zipper Bag.',
  },
  {
    number: '04.',
    title: 'Suplai Grosir per Bal',
    description:
      'Fokus melayani kebutuhan pembelian grosir per bal (karung) dengan kesiapan stok gudang berkapasitas besar.',
  },
  {
    number: '05.',
    title: 'Kemitraan Jangka Panjang',
    description:
      'Siap menjadi partner supplier jangka panjang bagi bisnis Anda dengan komunikasi responsif dan kesinambungan pasokan.',
  },
];

export const TRUST_PILLARS = [
  {
    id: 'direct-factory',
    title: 'Supplier Langsung Pabrik',
    subtitle: 'Distribusi langsung dari lini produksi pabrik tanpa perantara.',
  },
  {
    id: 'wholesale-specialist',
    title: 'Spesialis Grosir',
    subtitle: 'Fokus melayani pembelian grosir skala besar per karung / bal.',
  },
  {
    id: 'quality-focused',
    title: 'Fokus pada Kualitas',
    subtitle: 'Standar pemeriksaan material dan kerapian segel yang konsisten.',
  },
  {
    id: 'complete-variations',
    title: 'Variasi Produk Lengkap',
    subtitle: 'Pilihan warna lengkap, varian permukaan, dan ragam ukuran.',
  },
];
