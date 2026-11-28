/**
 * Data Katalog Produk & Galeri HG POLY
 * -----------------------------------------------------------
 * Setiap produk terhubung langsung ke file katalog harga PDF resmi HG POLY
 * untuk diunduh saat pengunjung mengklik tombol "Lihat Katalog".
 */

export const CATALOG_PDF_FILES = {
  polymailer: '/assets/aistudio/KATALOG_HARGA_BARU_POLY_15.05_603e3831.pdf',
  bubbleMailer: '/assets/aistudio/Katalog_harga_baru_bubble_15.05_12be22aa.pdf',
  zipperBag: '/assets/aistudio/Katalog_Harga_terbaru_Zipper_15.05__f816c995.pdf',
} as const;

export type ProductCategoryId = 'polymailer' | 'bubble-mailer' | 'zipper-bag';

export interface ColorVariant {
  id: string;
  name: string;
  hex: string;
  borderHex?: string;
  finishType?: 'Glossy' | 'Clear' | 'Doff';
  image?: string;
  imageAlt?: string;
}

export interface ProductSpecificationRow {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface ProductItem {
  id: ProductCategoryId;
  code: string;
  name: string;
  categoryLabel: string;
  shortDescription: string;
  detailedOverview: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  colors: ColorVariant[];
  colorSummaryLabel: string;
  sizeSummary: string;
  bulkUnitLabel: string;
  pricingNote: string;
  pdfUrl: string;
  pdfDownloadName: string;
  pdfLabel: string;
  specifications: ProductSpecificationRow[];
  idealFor: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'polymailer' | 'bubble-mailer' | 'zipper-bag' | 'facility';
  categoryLabel: string;
  image: string;
  alt: string;
}

/**
 * 8 warna standar tersedia untuk Polymailer & Bubble Mailer
 * (sesuai foto referensi produk warna yang disediakan).
 */
export const MAILER_COLOR_VARIANTS: ColorVariant[] = [
  { id: 'yellow', name: 'Kuning (Yellow)', hex: '#FACC15', finishType: 'Glossy' },
  { id: 'pink', name: 'Pink (Soft Pink)', hex: '#F288A4', finishType: 'Glossy' },
  { id: 'orange', name: 'Oranye (Orange)', hex: '#F97316', finishType: 'Glossy' },
  { id: 'green', name: 'Hijau (Lime Green)', hex: '#65A30D', finishType: 'Glossy' },
  { id: 'sky-blue', name: 'Biru Muda (Sky Blue)', hex: '#38BDF8', finishType: 'Glossy' },
  { id: 'purple', name: 'Ungu (Purple)', hex: '#8B5CF6', finishType: 'Glossy' },
  {
    id: 'white',
    name: 'Putih / Silver',
    hex: '#F1F5F9',
    borderHex: '#CBD5E1',
    finishType: 'Glossy',
  },
  { id: 'black', name: 'Hitam (Black)', hex: '#1E293B', finishType: 'Glossy' },
];

export const ASSETS = {
  factoryHero: '/src/assets/images/factory_halfopen_sunlit_gate_1795776657296.jpg',
  warehouseBales: '/src/assets/images/warehouse_natural_angle_1795775352212.jpg',
  polymailer: '/src/assets/images/polymailer_exact8_thick_ldpe_1795692662807.jpg',
  polymailerRollYellow: '/src/assets/images/polymailer_roll_yellow_1795611818072.jpg',
  polymailerRollPink: '/src/assets/images/polymailer_roll_softpink_1795612071218.jpg',
  polymailerRollOrange: '/src/assets/images/polymailer_roll_orange_1795611820339.jpg',
  polymailerRollGreen: '/src/assets/images/polymailer_roll_green_1795611821407.jpg',
  polymailerRollSkyBlue: '/src/assets/images/polymailer_roll_skyblue_1795611823522.jpg',
  polymailerRollPurple: '/src/assets/images/polymailer_roll_purple_1795611824319.jpg',
  polymailerRollWhite: '/src/assets/images/polymailer_roll_white_1795611826483.jpg',
  polymailerRollBlack: '/src/assets/images/polymailer_roll_black_1795611828025.jpg',
  bubbleMailer: '/src/assets/images/bubble_mailer_8colors_softpink_1795612919552.jpg',
  bubbleSingleYellow: '/src/assets/images/bubble_single_yellow_1795612918708.jpg',
  bubbleSinglePink: '/src/assets/images/bubble_single_softpink_1795612922614.jpg',
  bubbleSingleOrange: '/src/assets/images/bubble_single_orange_1795612922116.jpg',
  bubbleSingleGreen: '/src/assets/images/bubble_single_green_1795612924524.jpg',
  bubbleSingleSkyBlue: '/src/assets/images/bubble_single_skyblue_1795612925952.jpg',
  bubbleSinglePurple: '/src/assets/images/bubble_single_purple_1795612928526.jpg',
  bubbleSingleWhite: '/src/assets/images/bubble_single_white_1795612928522.jpg',
  bubbleSingleBlack: '/src/assets/images/bubble_single_black_1795612929604.jpg',
  zipperBag: '/src/assets/images/product_zipper_bag_1795605077920.jpg',
  zipperBagDoff: '/src/assets/images/product_zipper_bag_doff_1795611425693.jpg',
  materialDetail: '/src/assets/images/gallery_material_detail_1795605080684.jpg',
};

/**
 * 8 warna standar tersedia untuk Polymailer dengan foto gulungan (roll) spesifik per warna.
 */
export const POLYMAILER_COLOR_VARIANTS: ColorVariant[] = [
  {
    id: 'yellow',
    name: 'Kuning (Yellow)',
    hex: '#FACC15',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollYellow,
    imageAlt: 'Gulungan (roll) Polymailer warna Kuning (Yellow) kemasan grosir HG POLY',
  },
  {
    id: 'pink',
    name: 'Pink (Soft Pink)',
    hex: '#F288A4',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollPink,
    imageAlt: 'Gulungan (roll) Polymailer warna Pink (Soft Pink) kemasan grosir HG POLY',
  },
  {
    id: 'orange',
    name: 'Oranye (Orange)',
    hex: '#F97316',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollOrange,
    imageAlt: 'Gulungan (roll) Polymailer warna Oranye (Orange) kemasan grosir HG POLY',
  },
  {
    id: 'green',
    name: 'Hijau (Lime Green)',
    hex: '#65A30D',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollGreen,
    imageAlt: 'Gulungan (roll) Polymailer warna Hijau (Lime Green) kemasan grosir HG POLY',
  },
  {
    id: 'sky-blue',
    name: 'Biru Muda (Sky Blue)',
    hex: '#38BDF8',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollSkyBlue,
    imageAlt: 'Gulungan (roll) Polymailer warna Biru Muda (Sky Blue) kemasan grosir HG POLY',
  },
  {
    id: 'purple',
    name: 'Ungu (Purple)',
    hex: '#8B5CF6',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollPurple,
    imageAlt: 'Gulungan (roll) Polymailer warna Ungu (Purple) kemasan grosir HG POLY',
  },
  {
    id: 'white',
    name: 'Putih / Silver',
    hex: '#F1F5F9',
    borderHex: '#CBD5E1',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollWhite,
    imageAlt: 'Gulungan (roll) Polymailer warna Putih / Silver kemasan grosir HG POLY',
  },
  {
    id: 'black',
    name: 'Hitam (Black)',
    hex: '#1E293B',
    finishType: 'Glossy',
    image: ASSETS.polymailerRollBlack,
    imageAlt: 'Gulungan (roll) Polymailer warna Hitam (Black) kemasan grosir HG POLY',
  },
];

/**
 * 8 warna standar tersedia untuk Bubble Mailer dengan foto satuan (single) spesifik per warna.
 */
export const BUBBLE_MAILER_COLOR_VARIANTS: ColorVariant[] = [
  {
    id: 'yellow',
    name: 'Kuning (Yellow)',
    hex: '#FACC15',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleYellow,
    imageAlt: 'Bubble Mailer warna Kuning (Yellow) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'pink',
    name: 'Pink (Soft Pink)',
    hex: '#F288A4',
    finishType: 'Glossy',
    image: ASSETS.bubbleSinglePink,
    imageAlt: 'Bubble Mailer warna Pink (Soft Pink) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'orange',
    name: 'Oranye (Orange)',
    hex: '#F97316',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleOrange,
    imageAlt: 'Bubble Mailer warna Oranye (Orange) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'green',
    name: 'Hijau (Lime Green)',
    hex: '#65A30D',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleGreen,
    imageAlt: 'Bubble Mailer warna Hijau (Lime Green) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'sky-blue',
    name: 'Biru Muda (Sky Blue)',
    hex: '#38BDF8',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleSkyBlue,
    imageAlt: 'Bubble Mailer warna Biru Muda (Sky Blue) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'purple',
    name: 'Ungu (Purple)',
    hex: '#8B5CF6',
    finishType: 'Glossy',
    image: ASSETS.bubbleSinglePurple,
    imageAlt: 'Bubble Mailer warna Ungu (Purple) berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'white',
    name: 'Putih / Silver',
    hex: '#F1F5F9',
    borderHex: '#CBD5E1',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleWhite,
    imageAlt: 'Bubble Mailer warna Putih / Silver berlapis pelindung gelembung HG POLY',
  },
  {
    id: 'black',
    name: 'Hitam (Black)',
    hex: '#1E293B',
    finishType: 'Glossy',
    image: ASSETS.bubbleSingleBlack,
    imageAlt: 'Bubble Mailer warna Hitam (Black) berlapis pelindung gelembung HG POLY',
  },
];

/**
 * 2 varian permukaan tersedia untuk Zipper Bag: Clear dan Doff.
 */
export const ZIPPER_FINISH_VARIANTS: ColorVariant[] = [
  {
    id: 'clear',
    name: 'Clear (Bening Transparan)',
    hex: '#F8FAFC',
    borderHex: '#94A3B8',
    finishType: 'Clear',
    image: ASSETS.zipperBag,
    imageAlt:
      'Kemasan Zipper Bag fleksibel varian Clear bening transparan bentuk vertikal dengan pengunci zipper rapi',
  },
  {
    id: 'doff',
    name: 'Doff (Frosted Matte)',
    hex: '#E2E8F0',
    borderHex: '#64748B',
    finishType: 'Doff',
    image: ASSETS.zipperBagDoff,
    imageAlt:
      'Kemasan Zipper Bag fleksibel varian Doff frosted matte bentuk vertikal dengan pengunci zipper putih',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'polymailer',
    code: 'CAT-01',
    name: 'Polymailer',
    categoryLabel: 'Amplop Pengiriman',
    shortDescription:
      'Kemasan pengiriman praktis, ringan, kuat, dan cocok untuk kebutuhan pengiriman online shop serta e-commerce.',
    detailedOverview:
      'Polymailer dirancang untuk efisiensi operasional pengiriman volume tinggi. Tersedia 8 pilihan warna unggulan dengan katalog harga resmi untuk Polymailer Hitam (Grade A–D) dan Polymailer Warna (Grade A–B) yang dapat langsung diunduh dalam format PDF.',
    image: ASSETS.polymailer,
    secondaryImage: ASSETS.materialDetail,
    imageAlt:
      'Koleksi delapan warna Polymailer grosir meliputi kuning, pink, oranye, hijau, biru muda, ungu, putih, dan hitam',
    colors: POLYMAILER_COLOR_VARIANTS,
    colorSummaryLabel: '8 Pilihan Warna Tersedia',
    sizeSummary: '15 ukuran (10×20 cm s/d 50×60 cm) · Katalog Hitam & Warna',
    bulkUnitLabel: 'Penjualan / Karung (Ball)',
    pricingNote:
      'Daftar lengkap 15 ukuran, isi per ball, grade, dan harga grosir terbaru (sudah termasuk PPN + Diskon 8%) tersedia pada katalog PDF resmi Polymailer.',
    pdfUrl: CATALOG_PDF_FILES.polymailer,
    pdfDownloadName: 'Katalog_Harga_Polymailer_HG_POLY.pdf',
    pdfLabel: 'Lihat Katalog PDF Polymailer',
    specifications: [
      {
        label: 'Pilihan Ukuran',
        value: '15 ukuran lengkap: 10×20 cm hingga 50×60 cm',
      },
      {
        label: 'Katalog Resmi (PDF)',
        value:
          'Polymailer Hitam (Grade A–D) & Polymailer Warna (Grade A–B) · Termasuk PPN + Diskon 8%',
      },
      {
        label: 'Pilihan Warna',
        value: 'Hitam, Kuning, Pink, Oranye, Hijau, Biru Muda, Ungu, Putih/Silver',
      },
      {
        label: 'Kemasan Pengiriman',
        value: 'Karung / Ball grosir siap kirim',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Karung (Ball) grosir',
      },
      {
        label: 'Kontak Pemesanan',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Pengiriman fashion, aksesoris, dan produk e-commerce harian',
      'Seller marketplace dengan volume pengiriman tinggi',
      'Distributor dan reseller packaging daerah',
    ],
  },
  {
    id: 'bubble-mailer',
    code: 'CAT-02',
    name: 'Bubble Mailer',
    categoryLabel: 'Amplop Lapis Bubble',
    shortDescription:
      'Kemasan pelindung dengan lapisan bubble untuk memberikan perlindungan ekstra pada produk selama proses pengiriman.',
    detailedOverview:
      'Bubble Mailer menggabungkan tampilan luar yang rapi dengan lapisan pelindung bubble di bagian dalam. Tersedia dalam varian Warna dan Putih dengan daftar ukuran serta harga grosir lengkap pada katalog PDF resmi.',
    image: ASSETS.bubbleMailer,
    secondaryImage: ASSETS.warehouseBales,
    imageAlt:
      'Koleksi Bubble Mailer berlapis pelindung gelembung bagian dalam dengan berbagai pilihan warna',
    colors: BUBBLE_MAILER_COLOR_VARIANTS,
    colorSummaryLabel: '8 Pilihan Warna Tersedia',
    sizeSummary: 'Varian Warna (8 ukuran) & Putih (11 ukuran) · Penjualan per Ball',
    bulkUnitLabel: 'Penjualan per Ball',
    pricingNote:
      'Daftar lengkap ukuran, isi pcs per ball, dan harga grosir tersedia pada file katalog PDF resmi Bubble Mailer.',
    pdfUrl: CATALOG_PDF_FILES.bubbleMailer,
    pdfDownloadName: 'Katalog_Harga_Bubble_Mailer_HG_POLY.pdf',
    pdfLabel: 'Lihat Katalog PDF Bubble Mailer',
    specifications: [
      {
        label: 'Pilihan Ukuran',
        value: '11×15+4 cm hingga 30×38+4 cm (varian Warna & Putih)',
      },
      {
        label: 'Pilihan Warna',
        value: 'Putih/Silver, Kuning, Pink, Oranye, Hijau, Biru Muda, Ungu, Hitam',
      },
      {
        label: 'Lapisan Pelindung',
        value: 'Lapisan bubble interior untuk proteksi ekstra paket',
      },
      {
        label: 'Kemasan Pengiriman',
        value: 'Penjualan grosir per Ball siap kirim',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Ball grosir',
      },
      {
        label: 'Kontak Pemesanan',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Pengiriman kosmetik, elektronik kecil, dan aksesoris rentan benturan',
      'Brand e-commerce yang mengutamakan keamanan paket tanpa packing berlapis',
      'Distributor kemasan pengiriman pelindung',
    ],
  },
  {
    id: 'zipper-bag',
    code: 'CAT-03',
    name: 'Zipper Bag',
    categoryLabel: 'Kemasan Zipper Fleksibel',
    shortDescription:
      'Kemasan fleksibel dengan sistem zipper yang praktis, mudah dibuka dan ditutup kembali, cocok untuk berbagai kebutuhan bisnis.',
    detailedOverview:
      'Zipper Bag menghadirkan presentasi produk yang bersih dengan ketebalan standar 0.6 dan sistem penutup resealable. Tersedia varian Bening (Clear) dan Doff dalam 16 ukuran lengkap pada katalog PDF resmi.',
    image: ASSETS.zipperBag,
    secondaryImage: ASSETS.warehouseBales,
    imageAlt:
      'Kemasan Zipper Bag fleksibel varian Clear bening transparan dan Doff matte frosted dengan pengunci zipper rapi',
    colors: ZIPPER_FINISH_VARIANTS,
    colorSummaryLabel: 'Tersedia Varian Clear & Doff',
    sizeSummary: '16 ukuran Bening & Doff (12×15 cm s/d 45×35 cm) · Tebal 0.6',
    bulkUnitLabel: 'Penjualan per Ball / Bag',
    pricingNote:
      'Daftar lengkap ukuran, isi roll per bag, dan harga grosir tersedia pada file katalog PDF resmi Zipper Bag.',
    pdfUrl: CATALOG_PDF_FILES.zipperBag,
    pdfDownloadName: 'Katalog_Harga_Zipper_Bag_HG_POLY.pdf',
    pdfLabel: 'Lihat Katalog PDF Zipper Bag',
    specifications: [
      {
        label: 'Pilihan Ukuran',
        value: '16 ukuran lengkap (vertikal & horizontal): 12×15 cm hingga 45×35 cm',
      },
      {
        label: 'Pilihan Varian / Finish',
        value: 'Clear (Bening Transparan) & Doff (Frosted Matte)',
      },
      {
        label: 'Ketebalan Material',
        value: '0.6 (seluruh ukuran Bening & Doff)',
      },
      {
        label: 'Sistem Penutup',
        value: 'Resealable zipper track (mudah dibuka & ditutup kembali)',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Ball / Bag grosir',
      },
      {
        label: 'Kontak Pemesanan',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Kemasan produk fashion, pakaian, hijab, dan perlengkapan retail',
      'Pengemasan produk dengan tampilan rapi dan praktis digunakan kembali',
      'Pabrik garmen, konveksi, dan reseller kemasan',
    ],
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'polymailer', label: 'Polymailer' },
  { id: 'bubble-mailer', label: 'Bubble Mailer' },
  { id: 'zipper-bag', label: 'Zipper Bag' },
  { id: 'facility', label: 'Pabrik & Gudang' },
] as const;

export type GalleryFilterId = (typeof GALLERY_CATEGORIES)[number]['id'];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-polymailer-colors',
    title: 'Koleksi 8 Warna Polymailer',
    subtitle: 'Kuning, Pink, Oranye, Hijau, Biru Muda, Ungu, Putih/Silver, dan Hitam.',
    category: 'polymailer',
    categoryLabel: 'Polymailer',
    image: ASSETS.polymailer,
    alt: 'Susunan delapan warna Polymailer dengan permukaan bersih dan perekat rapi',
  },
  {
    id: 'gal-material-detail',
    title: 'Detail Material & Segel Perekat',
    subtitle: 'Tampilan tekstur permukaan, kerapian lipatan samping, dan jalur perekat.',
    category: 'polymailer',
    categoryLabel: 'Polymailer',
    image: ASSETS.materialDetail,
    alt: 'Detail close-up tekstur permukaan dan perekat Polymailer berbagai warna',
  },
  {
    id: 'gal-bubble-mailer',
    title: 'Bubble Mailer Berlapis Pelindung',
    subtitle: 'Lapisan bubble bagian dalam dengan pilihan 8 warna yang sama dengan Polymailer.',
    category: 'bubble-mailer',
    categoryLabel: 'Bubble Mailer',
    image: ASSETS.bubbleMailer,
    alt: 'Bubble Mailer warna-warni terbuka memperlihatkan lapisan pelindung gelembung putih',
  },
  {
    id: 'gal-zipper-bag',
    title: 'Zipper Bag Varian Clear & Doff',
    subtitle: 'Dua karakter kemasan fleksibel: bening transparan (Clear) dan buram halus (Doff).',
    category: 'zipper-bag',
    categoryLabel: 'Zipper Bag',
    image: ASSETS.zipperBag,
    alt: 'Perbandingan Zipper Bag bening Clear dan matte Doff dengan pengunci zipper rapi',
  },
  {
    id: 'gal-zipper-bag-doff',
    title: 'Zipper Bag Varian Doff (Frosted Matte)',
    subtitle: 'Kemasan zipper bag vertikal dengan permukaan buram halus (doff) dan pengunci zipper putih yang rapi.',
    category: 'zipper-bag',
    categoryLabel: 'Zipper Bag',
    image: ASSETS.zipperBagDoff,
    alt: 'Kemasan Zipper Bag vertikal varian Doff frosted matte dengan pengunci zipper putih',
  },
  {
    id: 'gal-factory-line',
    title: 'Lini Produksi Mesin Modern',
    subtitle: 'Ilustrasi fasilitas produksi otomatis untuk menjaga konsistensi kualitas kemasan.',
    category: 'facility',
    categoryLabel: 'Pabrik & Gudang',
    image: ASSETS.factoryHero,
    alt: 'Ilustrasi pabrik modern dengan mesin produksi polymailer otomatis berkapasitas tinggi',
  },
  {
    id: 'gal-warehouse-bales',
    title: 'Stok Gudang Grosir per Karung / Bal',
    subtitle: 'Ilustrasi penyimpanan stok karung skala besar siap melayani kebutuhan pengiriman bal.',
    category: 'facility',
    categoryLabel: 'Pabrik & Gudang',
    image: ASSETS.warehouseBales,
    alt: 'Ilustrasi gudang distribusi besar berisi tumpukan palet karung kemasan grosir per bal',
  },
];
