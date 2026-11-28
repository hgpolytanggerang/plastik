import {
  SITE_CONFIG,
  TARGET_CUSTOMERS,
  TRUST_PILLARS,
  WHY_CHOOSE_US_ITEMS,
  type TargetCustomer,
  type WhyChooseUsItem,
} from '../config/siteConfig';
import { PRODUCTS, type ProductCategoryId, type ProductItem } from '../data/catalog';
import { ORDER_PROOF_ITEMS, type OrderProofItem } from '../data/orderProofs';
import type { SupportTopic } from '../utils/inquiryLogic';
import type { ThemeId } from '../theme/themeUtils';
import type { Language } from './languageUtils';

export interface SupportTopicTranslation {
  value: SupportTopic;
  label: string;
  caption: string;
  referenceLabel: string;
  referencePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface TranslationBundle {
  site: {
    businessHours: string;
    locationLabel: string;
    defaultWhatsAppGreeting: string;
  };
  nav: {
    brandAria: string;
    mainAria: string;
    mobileAria: string;
    links: {
      home: string;
      products: string;
      about: string;
      'why-us': string;
      testimonials: string;
      contact: string;
    };
    cta: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageGroupAria: string;
    switchToIdAria: string;
    switchToEnAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    whatsappCta: string;
    stripBulk: string;
    imageAlt: string;
    imageFallback: string;
  };
  trust: {
    sectionAria: string;
    pillars: { id: string; title: string; subtitle: string }[];
  };
  catalog: {
    eyebrow: string;
    heading: string;
    description: string;
    detailButton: string;
    colorLabelPrefix: string;
    allColorsButton: string;
    sizesAndPdfLabel: string;
    viewCatalogButton: string;
    orderWaButton: string;
    viewDetailAriaPrefix: string;
    viewCatalogAriaPrefix: string;
    downloadPdfAriaPrefix: string;
    downloadPdfTitlePrefix: string;
    orderWaAriaPrefix: string;
    variantTitlePrefix: string;
    colorClickTitlePrefix: string;
    downloadErrorFallback: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchClearAria: string;
    searchResultCount: (shown: number, total: number) => string;
    searchEmptyHeading: string;
    searchEmptyDescription: (query: string) => string;
    searchResetButton: string;
  };
  pdp: {
    backToCatalog: string;
    breadcrumbHome: string;
    breadcrumbProducts: string;
    variantPhotoPrefix: string;
    bulkStockLabel: string;
    materialDetailLabel: string;
    collection8ColorsLabel: string;
    mainPhotoPrefix: string;
    rollPrefix: string;
    finishPickerHeading: string;
    colorPickerHeading: string;
    selectedPrefix: string;
    viewCatalogPdf: string;
    downloadPdf: string;
    downloading: string;
    pdfDownloaded: string;
    orderViaWhatsapp: string;
    orFillForm: string;
    specsHeading: string;
    officialCatalogBadge: string;
    idealForHeading: string;
    otherCategoriesHeading: string;
    downloadErrorFallback: string;
  };
  pdfModal: {
    titlePrefix: string;
    pagesSuffix: string;
    closeAria: string;
    zoomOutAria: string;
    zoomInAria: string;
    downloading: string;
    pdfDownloaded: string;
    downloadPdf: string;
    orderWa: string;
    loadingPrefix: string;
    errorHeading: string;
    errorFallback: string;
    retryButton: string;
    requestViaWa: string;
    pageLabel: (page: number, total: number) => string;
    footerCatalogPrefix: string;
    footerOrderPrefix: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    factoryEyebrow: string;
    factoryTitle: string;
    factoryDescription: string;
    factoryAlt: string;
    factoryFallback: string;
    warehouseEyebrow: string;
    warehouseTitle: string;
    warehouseDescription: string;
    warehouseAlt: string;
    warehouseFallback: string;
    segmentsEyebrow: string;
    segmentsHeading: string;
    segments: TargetCustomer[];
  };
  whyUs: {
    eyebrow: string;
    heading: string;
    description: string;
    cta: string;
    items: WhyChooseUsItem[];
  };
  orderSamples: {
    eyebrow: string;
    heading: string;
    description: string;
    filterGroupAria: string;
    tabAll: string;
    tabDelivery: string;
    tabWa: string;
    deliveryGroupHeading: string;
    waGroupHeading: string;
    zoomLabel: string;
    viewChatLabel: string;
    zoomDeliveryAriaPrefix: string;
    zoomWaAriaPrefix: string;
    lightboxAriaPrefix: string;
    closeLightboxAria: string;
    prevPhotoAria: string;
    nextPhotoAria: string;
    keyboardHint: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    waCardEyebrow: string;
    waCardTitle: string;
    waCardDescription: string;
    waCardCta: string;
    metaWaLabel: string;
    metaEmailLabel: string;
    metaHoursLabel: string;
    formAria: string;
    formEyebrow: string;
    formTitle: string;
    formDescription: string;
    topicLegend: string;
    topics: SupportTopicTranslation[];
    nameLabel: string;
    namePlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    companyLabel: string;
    optionalTag: string;
    companyPlaceholder: string;
    productLabel: string;
    productPlaceholder: string;
    productOptions: { value: string; label: string }[];
    formFooterNote: string;
    submitButton: string;
    confirmHeading: string;
    confirmIntro: (name: string, topicLabel: string) => string;
    confirmCategory: string;
    confirmName: string;
    confirmCompany: string;
    confirmWhatsapp: string;
    confirmProduct: string;
    confirmSendWa: string;
    confirmNewMessage: string;
  };
  footer: {
    brandBackAria: string;
    description: string;
    navHeading: string;
    productsHeading: string;
    contactHeading: string;
    waOrderPrefix: string;
    copyrightSuffix: string;
    bottomTagline: string;
  };
  floatingWa: {
    ariaLabel: string;
    label: string;
  };
  themeSwitcher: {
    buttonLabel: string;
    buttonAria: string;
    panelHeading: string;
    panelSubtitle: string;
    activeLabel: string;
    closeAria: string;
    modeDark: string;
    modeLight: string;
    themes: Record<
      ThemeId,
      {
        name: string;
        tagline: string;
      }
    >;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  id: {
    site: {
      businessHours: SITE_CONFIG.businessHours,
      locationLabel: SITE_CONFIG.locationLabel,
      defaultWhatsAppGreeting: SITE_CONFIG.defaultWhatsAppGreeting,
    },
    nav: {
      brandAria: 'HG POLY — Beranda',
      mainAria: 'Navigasi Utama',
      mobileAria: 'Navigasi Mobile',
      links: {
        home: 'Beranda',
        products: 'Produk',
        about: 'Tentang Kami',
        'why-us': 'Keunggulan',
        testimonials: 'Contoh Order',
        contact: 'Kontak',
      },
      cta: 'Pesan / Order Grosir',
      openMenuAria: 'Buka menu navigasi',
      closeMenuAria: 'Tutup menu navigasi',
      languageGroupAria: 'Pilih bahasa',
      switchToIdAria: 'Ganti bahasa ke Bahasa Indonesia',
      switchToEnAria: 'Switch language to English',
    },
    hero: {
      eyebrow: 'Supplier Packaging Langsung dari Pabrik · Indonesia',
      headline: 'Kemasan Premium, Harga Langsung Pabrik.',
      description:
        'Solusi kebutuhan packaging berkualitas untuk bisnis Anda. Polymailer, Bubble Mailer & Zipper Bag tersedia dalam berbagai ukuran dan pilihan warna dengan harga langsung dari pabrik.',
      primaryCta: 'Lihat Katalog & Harga',
      whatsappCta: 'Order via WhatsApp',
      stripBulk: 'Grosir per Karung / Bal',
      imageAlt:
        'Koleksi delapan warna Polymailer grosir langsung dari pabrik HG POLY',
      imageFallback: 'Koleksi Produk Packaging HG POLY',
    },
    trust: {
      sectionAria: 'Standar Kepercayaan Supplier',
      pillars: TRUST_PILLARS,
    },
    catalog: {
      eyebrow: 'Katalog Produk Grosir',
      heading: 'Tiga Lini Kemasan Utama',
      description:
        'Klik Lihat Katalog untuk membaca daftar harga resmi langsung di layar, gunakan tombol unduh untuk menyimpan file PDF, atau klik Order WA untuk pemesanan grosir.',
      detailButton: 'Detail',
      colorLabelPrefix: 'Warna:',
      allColorsButton: 'Semua Warna',
      sizesAndPdfLabel: 'Pilihan Ukuran & Katalog PDF',
      viewCatalogButton: 'Lihat Katalog',
      orderWaButton: 'Order WA',
      viewDetailAriaPrefix: 'Lihat detail produk',
      viewCatalogAriaPrefix: 'Lihat katalog harga PDF',
      downloadPdfAriaPrefix: 'Unduh file PDF katalog',
      downloadPdfTitlePrefix: 'Unduh',
      orderWaAriaPrefix: 'Order via WhatsApp:',
      variantTitlePrefix: 'Lihat varian',
      colorClickTitlePrefix: 'Klik untuk lihat warna',
      downloadErrorFallback: 'Gagal mengunduh PDF. Silakan klik Lihat Katalog.',
      searchLabel: 'Cari produk dalam katalog',
      searchPlaceholder: 'Cari produk, warna, atau ukuran...',
      searchClearAria: 'Hapus kata kunci pencarian',
      searchResultCount: (shown, total) =>
        `Menampilkan ${shown} dari ${total} produk`,
      searchEmptyHeading: 'Produk tidak ditemukan',
      searchEmptyDescription: (query) =>
        `Tidak ada produk yang cocok dengan "${query}". Coba kata kunci lain seperti Polymailer, Bubble Mailer, Zipper Bag, atau varian warna/ukuran.`,
      searchResetButton: 'Reset Pencarian',
    },
    pdp: {
      backToCatalog: 'Kembali ke Katalog Produk',
      breadcrumbHome: 'Beranda',
      breadcrumbProducts: 'Produk',
      variantPhotoPrefix: 'Varian',
      bulkStockLabel: 'Kesiapan Stok Grosir per Bal',
      materialDetailLabel: 'Detail Material & Perekat',
      collection8ColorsLabel: 'Koleksi 8 Warna',
      mainPhotoPrefix: 'Foto Utama',
      rollPrefix: 'Gulungan',
      finishPickerHeading: 'Pilihan Varian Permukaan',
      colorPickerHeading: 'Pilihan Warna Tersedia',
      selectedPrefix: 'Dipilih:',
      viewCatalogPdf: 'Lihat Katalog (PDF)',
      downloadPdf: 'Unduh PDF',
      downloading: 'Mengunduh...',
      pdfDownloaded: 'PDF Terunduh',
      orderViaWhatsapp: 'Order via WhatsApp',
      orFillForm: 'Atau isi Formulir Layanan & Pertanyaan',
      specsHeading: 'Spesifikasi & Informasi Grosir',
      officialCatalogBadge: 'Katalog Resmi HG POLY',
      idealForHeading: 'Cocok untuk Kebutuhan Bisnis',
      otherCategoriesHeading: 'Lihat Kategori Packaging Lainnya',
      downloadErrorFallback:
        'Gagal mengunduh file PDF. Silakan klik Lihat Katalog.',
    },
    pdfModal: {
      titlePrefix: 'Katalog Harga',
      pagesSuffix: 'Halaman',
      closeAria: 'Tutup pratinjau katalog',
      zoomOutAria: 'Perkecil tampilan katalog',
      zoomInAria: 'Perbesar tampilan katalog',
      downloading: 'Mengunduh...',
      pdfDownloaded: 'PDF Terunduh',
      downloadPdf: 'Unduh PDF',
      orderWa: 'Order WA',
      loadingPrefix: 'Memuat katalog harga resmi',
      errorHeading: 'Katalog Belum Dapat Dimuat',
      errorFallback: 'Gagal memuat file katalog PDF. Silakan coba lagi.',
      retryButton: 'Coba Muat Ulang',
      requestViaWa: 'Minta Katalog via WA',
      pageLabel: (page, total) => `Halaman ${page} dari ${total}`,
      footerCatalogPrefix: 'Katalog Harga Resmi',
      footerOrderPrefix: 'Pemesanan',
    },
    about: {
      eyebrow: 'Tentang Kami · Infrastruktur Produksi & Distribusi',
      heading: 'Kapasitas Pabrik Modern & Gudang Stok Grosir Skala Besar',
      description:
        'Sebagai supplier dan distributor kemasan langsung dari pabrik, HG POLY menggabungkan teknologi produksi modern untuk Polymailer, Bubble Mailer, dan Zipper Bag dengan pengelolaan stok gudang per karung/bal agar bisnis Anda memperoleh pasokan yang stabil, rapi, dan kompetitif.',
      factoryEyebrow: 'Fasilitas Produksi · Mesin Ekstrusi & Pembuatan Kemasan',
      factoryTitle: 'Lini Produksi Polymailer Berteknologi Modern',
      factoryDescription:
        'Proses produksi terotomatisasi menjaga konsistensi warna, kerapian lipatan, dan kekuatan segel di berbagai pilihan ukuran serta warna kemasan.',
      factoryAlt:
        'Ilustrasi pabrik modern dengan mesin produksi polymailer berteknologi canggih',
      factoryFallback: 'Fasilitas Produksi Polymailer Modern',
      warehouseEyebrow: 'Gudang Distribusi · Kesiapan Stok per Karung / Bal',
      warehouseTitle: 'Gudang Stok Karung / Bal Siap Kirim Grosir',
      warehouseDescription:
        'Dikemas rapi dalam karung pelindung standar grosir per bal untuk memudahkan pengiriman volume besar ke distributor, reseller, dan gudang e-commerce di seluruh Indonesia.',
      warehouseAlt:
        'Ilustrasi gudang distribusi besar berisi tumpukan stok karung grosir per bal',
      warehouseFallback: 'Gudang Stok Grosir per Karung / Bal',
      segmentsEyebrow: 'Mitra & Segmen Pelanggan Kami',
      segmentsHeading: 'Melayani Berbagai Skala Kebutuhan Kemasan Bisnis',
      segments: TARGET_CUSTOMERS,
    },
    whyUs: {
      eyebrow: 'Keunggulan Kami',
      heading:
        'Dirancang untuk Skala Bisnis Grosir & Kemitraan Jangka Panjang',
      description:
        'HG POLY berfokus pada keandalan pasokan kemasan skala besar dengan struktur harga langsung pabrik, variasi lengkap, dan standar kualitas yang terjaga di setiap pengiriman karung/bal.',
      cta: 'Pesan / Order Grosir',
      items: WHY_CHOOSE_US_ITEMS,
    },
    orderSamples: {
      eyebrow: 'WhatsApp & Pengiriman Barang',
      heading: 'Contoh Pengorderan',
      description:
        'Contoh pemesanan grosir pelanggan via WhatsApp serta foto pengiriman barang dan surat jalan yang sudah diterima langsung oleh customer kami. Klik foto untuk memperbesar.',
      filterGroupAria: 'Filter contoh pengorderan',
      tabAll: 'Semua',
      tabDelivery: 'Pengiriman',
      tabWa: 'Chat Order WA',
      deliveryGroupHeading: 'Pengiriman & Surat Jalan',
      waGroupHeading: 'Contoh Chat Order Pelanggan via WhatsApp',
      zoomLabel: 'Perbesar',
      viewChatLabel: 'Lihat Chat',
      zoomDeliveryAriaPrefix: 'Perbesar foto pengiriman:',
      zoomWaAriaPrefix: 'Perbesar chat order WA:',
      lightboxAriaPrefix: 'Pratinjau penuh:',
      closeLightboxAria: 'Tutup pratinjau foto',
      prevPhotoAria: 'Foto sebelumnya',
      nextPhotoAria: 'Foto berikutnya',
      keyboardHint: 'Gunakan tombol panah atau Esc',
    },
    contact: {
      eyebrow: 'Pemesanan & Order Grosir · Hubungi Kami',
      heading: 'Siap Order Kemasan Grosir Langsung dari Pabrik?',
      description:
        'Lakukan pemesanan grosir Polymailer, Bubble Mailer, atau Zipper Bag langsung ke tim HG POLY untuk konfirmasi stok, pilihan warna, dan jadwal pengiriman per karung/ball.',
      waCardEyebrow: `WhatsApp Pemesanan Resmi HG POLY (${SITE_CONFIG.salesContactName})`,
      waCardTitle: 'Pemesanan / Order Langsung via WhatsApp',
      waCardDescription:
        'Hubungi tim pemesanan grosir kami secara langsung untuk order cepat, cek ketersediaan warna & grade, serta estimasi ongkos kirim per ball.',
      waCardCta: 'Order via WhatsApp',
      metaWaLabel: `WhatsApp Pemesanan / Order (${SITE_CONFIG.salesContactName})`,
      metaEmailLabel: 'Email Pemesanan Grosir',
      metaHoursLabel: 'Jam Operasional',
      formAria:
        'Formulir Komplain, Pertanyaan Produk, dan Kebutuhan Khusus',
      formEyebrow:
        'Layanan Pelanggan · Komplain, Pertanyaan & Kebutuhan Khusus',
      formTitle: 'Formulir Layanan & Bantuan Pelanggan',
      formDescription:
        'Memiliki komplain pesanan, pertanyaan tentang produk, atau kebutuhan packaging khusus? Isi formulir di bawah ini agar tim HG POLY dapat segera membantu Anda.',
      topicLegend: 'Kategori Pesan',
      topics: [
        {
          value: 'Komplain Pesanan',
          label: 'Komplain',
          caption: 'Kendala barang, jumlah, atau pengiriman',
          referenceLabel: 'Nomor Nota / Tanggal Order (Opsional)',
          referencePlaceholder: 'Contoh: Nota #1024 / Order 20 Nov',
          messageLabel: 'Detail Komplain',
          messagePlaceholder:
            'Jelaskan kendala pesanan Anda, jumlah terdampak, dan kondisi yang diterima...',
        },
        {
          value: 'Pertanyaan Produk',
          label: 'Pertanyaan Produk',
          caption: 'Info ukuran, bahan, warna & stok',
          referenceLabel: 'Ukuran / Varian Ditanyakan (Opsional)',
          referencePlaceholder: 'Contoh: Polymailer 25×35 warna Hitam',
          messageLabel: 'Pertanyaan Anda',
          messagePlaceholder:
            'Tuliskan pertanyaan Anda seputar produk, ukuran, grade, warna, atau stok...',
        },
        {
          value: 'Kebutuhan Khusus',
          label: 'Kebutuhan Khusus',
          caption: 'Permintaan khusus di luar katalog',
          referenceLabel: 'Estimasi Volume / Spesifikasi (Opsional)',
          referencePlaceholder:
            'Contoh: Custom ukuran / pengiriman ekspedisi khusus',
          messageLabel: 'Detail Kebutuhan Khusus',
          messagePlaceholder:
            'Jelaskan kebutuhan packaging khusus, spesifikasi, atau jadwal pengiriman Anda...',
        },
      ],
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Nama lengkap Anda',
      whatsappLabel: 'Nomor WhatsApp',
      whatsappPlaceholder: '0812-xxxx-xxxx',
      companyLabel: 'Nama Toko / Perusahaan',
      optionalTag: '(Opsional)',
      companyPlaceholder: 'Contoh: Nama Toko / PT / CV',
      productLabel: 'Produk Terkait',
      productPlaceholder: 'Pilih produk terkait...',
      productOptions: [
        { value: 'Polymailer Hitam', label: 'Polymailer Hitam' },
        { value: 'Polymailer Warna', label: 'Polymailer Warna' },
        {
          value: 'Bubble Mailer (Warna / Putih)',
          label: 'Bubble Mailer (Warna / Putih)',
        },
        {
          value: 'Zipper Bag (Bening / Doff)',
          label: 'Zipper Bag (Bening / Doff)',
        },
        {
          value: 'Beberapa Produk / Lainnya',
          label: 'Beberapa Produk / Lainnya',
        },
      ],
      formFooterNote:
        'Pesan Anda akan langsung ditangani tim layanan pelanggan HG POLY melalui WhatsApp.',
      submitButton: 'Kirim Pesan',
      confirmHeading: 'Pesan Layanan Pelanggan Siap Dikirim',
      confirmIntro: (name, topicLabel) =>
        `Terima kasih, ${name}. Laporan ${topicLabel} Anda telah dirangkum. Klik tombol di bawah untuk mengirim langsung ke WhatsApp tim HG POLY agar segera kami tindak lanjuti.`,
      confirmCategory: 'Kategori Pesan',
      confirmName: 'Nama',
      confirmCompany: 'Toko / Perusahaan',
      confirmWhatsapp: 'Nomor WhatsApp',
      confirmProduct: 'Produk Terkait',
      confirmSendWa: 'Kirim ke WhatsApp HG POLY',
      confirmNewMessage: 'Buat Pesan Baru',
    },
    footer: {
      brandBackAria: 'HG POLY — Kembali ke Beranda',
      description:
        'Supplier dan distributor kemasan packaging langsung dari pabrik untuk kebutuhan e-commerce, online shop, reseller, dan industri di Indonesia.',
      navHeading: 'Navigasi',
      productsHeading: 'Produk Utama',
      contactHeading: 'Pemesanan & Kontak',
      waOrderPrefix: 'WA Order',
      copyrightSuffix: 'Seluruh hak cipta dilindungi.',
      bottomTagline:
        'Supplier Grosir Polymailer · Bubble Mailer · Zipper Bag Indonesia',
    },
    floatingWa: {
      ariaLabel: 'Pesan atau order grosir HG POLY via WhatsApp',
      label: 'Order via WhatsApp',
    },
    themeSwitcher: {
      buttonLabel: 'Tema Desain',
      buttonAria: 'Pilih tema desain website',
      panelHeading: 'Pilih Tema Website',
      panelSubtitle:
        'Klik salah satu tema untuk melihat perubahan langsung di seluruh halaman.',
      activeLabel: 'Aktif',
      closeAria: 'Tutup pilihan tema',
      modeDark: 'Gelap',
      modeLight: 'Terang',
      themes: {
        'cobalt-industrial': {
          name: 'Midnight Cobalt',
          tagline: 'Navy industrial modern dengan aksen biru elektrik',
        },
        'nordic-studio': {
          name: 'Nordic Studio',
          tagline: 'Editorial terang & bersih agar warna produk lebih menonjol',
        },
        'carbon-amber': {
          name: 'Obsidian Signal',
          tagline: 'Grafit karbon tegas dengan aksen kuning amber kontras tinggi',
        },
      },
    },
  },

  en: {
    site: {
      businessHours: 'Monday – Saturday, 08:30 – 17:00 WIB (GMT+7)',
      locationLabel: 'Indonesia — Nationwide & Bulk Export-Ready Supply',
      defaultWhatsAppGreeting:
        'Hello Hans / HG POLY Team, I would like to inquire about wholesale packaging orders. Could you share stock availability and ordering details?',
    },
    nav: {
      brandAria: 'HG POLY — Home',
      mainAria: 'Main Navigation',
      mobileAria: 'Mobile Navigation',
      links: {
        home: 'Home',
        products: 'Products',
        about: 'About Us',
        'why-us': 'Advantages',
        testimonials: 'Order Samples',
        contact: 'Contact',
      },
      cta: 'Wholesale Order',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageGroupAria: 'Select language',
      switchToIdAria: 'Switch language to Indonesian',
      switchToEnAria: 'Switch language to English',
    },
    hero: {
      eyebrow: 'Factory-Direct Packaging Manufacturer & Supplier · Indonesia',
      headline: 'Premium Packaging, Factory-Direct Pricing.',
      description:
        'Reliable wholesale packaging solutions built for growing businesses. Polymailers, Bubble Mailers, and Zipper Bags available in complete sizes and color options direct from our factory.',
      primaryCta: 'View Catalog & Pricing',
      whatsappCta: 'Order via WhatsApp',
      stripBulk: 'Wholesale by Sack / Bale',
      imageAlt:
        'Collection of eight factory-direct wholesale Polymailer colors by HG POLY',
      imageFallback: 'HG POLY Packaging Product Collection',
    },
    trust: {
      sectionAria: 'Supplier Trust Standards',
      pillars: [
        {
          id: 'direct-factory',
          title: 'Factory-Direct Supplier',
          subtitle:
            'Supplied straight from our manufacturing line with no middlemen.',
        },
        {
          id: 'wholesale-specialist',
          title: 'Wholesale Specialist',
          subtitle:
            'Focused on high-volume bulk orders packaged per sack / bale.',
        },
        {
          id: 'quality-focused',
          title: 'Consistent Quality Control',
          subtitle:
            'Strict material checks, clean folds, and reliable adhesive seals.',
        },
        {
          id: 'complete-variations',
          title: 'Complete Product Range',
          subtitle:
            'Full palette of colors, surface finishes, and wholesale sizes.',
        },
      ],
    },
    catalog: {
      eyebrow: 'Wholesale Product Catalog',
      heading: 'Three Core Packaging Lines',
      description:
        'Click View Catalog to read the official price list directly on screen, use the download button to save the PDF file, or click Order WA for wholesale orders.',
      detailButton: 'Details',
      colorLabelPrefix: 'Color:',
      allColorsButton: 'All Colors',
      sizesAndPdfLabel: 'Size Range & PDF Catalog',
      viewCatalogButton: 'View Catalog',
      orderWaButton: 'Order WA',
      viewDetailAriaPrefix: 'View product details for',
      viewCatalogAriaPrefix: 'View PDF price catalog for',
      downloadPdfAriaPrefix: 'Download PDF catalog for',
      downloadPdfTitlePrefix: 'Download',
      orderWaAriaPrefix: 'Order via WhatsApp:',
      variantTitlePrefix: 'Preview variant',
      colorClickTitlePrefix: 'Click to preview color',
      downloadErrorFallback:
        'Failed to download PDF. Please click View Catalog instead.',
      searchLabel: 'Search products in catalog',
      searchPlaceholder: 'Search products, colors, or sizes...',
      searchClearAria: 'Clear search query',
      searchResultCount: (shown, total) =>
        `Showing ${shown} of ${total} products`,
      searchEmptyHeading: 'No matching products found',
      searchEmptyDescription: (query) =>
        `No products match "${query}". Try another keyword such as Polymailer, Bubble Mailer, Zipper Bag, or a color/size.`,
      searchResetButton: 'Reset Search',
    },
    pdp: {
      backToCatalog: 'Back to Product Catalog',
      breadcrumbHome: 'Home',
      breadcrumbProducts: 'Products',
      variantPhotoPrefix: 'Variant',
      bulkStockLabel: 'Wholesale Bale Stock Readiness',
      materialDetailLabel: 'Material & Adhesive Detail',
      collection8ColorsLabel: '8-Color Collection',
      mainPhotoPrefix: 'Main Photo',
      rollPrefix: 'Roll',
      finishPickerHeading: 'Available Surface Finishes',
      colorPickerHeading: 'Available Colors',
      selectedPrefix: 'Selected:',
      viewCatalogPdf: 'View Catalog (PDF)',
      downloadPdf: 'Download PDF',
      downloading: 'Downloading...',
      pdfDownloaded: 'PDF Downloaded',
      orderViaWhatsapp: 'Order via WhatsApp',
      orFillForm: 'Or fill out the Customer Support & Inquiry Form',
      specsHeading: 'Specifications & Wholesale Information',
      officialCatalogBadge: 'Official HG POLY Catalog',
      idealForHeading: 'Ideal Business Applications',
      otherCategoriesHeading: 'Explore Other Packaging Categories',
      downloadErrorFallback:
        'Failed to download PDF file. Please click View Catalog.',
    },
    pdfModal: {
      titlePrefix: 'Price Catalog',
      pagesSuffix: 'Pages',
      closeAria: 'Close catalog preview',
      zoomOutAria: 'Zoom out catalog',
      zoomInAria: 'Zoom in catalog',
      downloading: 'Downloading...',
      pdfDownloaded: 'PDF Downloaded',
      downloadPdf: 'Download PDF',
      orderWa: 'Order WA',
      loadingPrefix: 'Loading official price catalog for',
      errorHeading: 'Unable to Load Catalog',
      errorFallback: 'Failed to load PDF catalog file. Please try again.',
      retryButton: 'Try Again',
      requestViaWa: 'Request Catalog via WA',
      pageLabel: (page, total) => `Page ${page} of ${total}`,
      footerCatalogPrefix: 'Official Price Catalog',
      footerOrderPrefix: 'Orders',
    },
    about: {
      eyebrow: 'About Us · Production & Distribution Infrastructure',
      heading: 'Modern Factory Capacity & Large-Scale Wholesale Warehouse',
      description:
        'As a factory-direct packaging manufacturer and distributor in Indonesia, HG POLY combines modern automated production for Polymailers, Bubble Mailers, and Zipper Bags with organized bulk bale warehousing to keep your supply chain steady, clean, and cost-effective.',
      factoryEyebrow: 'Production Facility · Extrusion & Bag-Making Machines',
      factoryTitle: 'Modern Automated Polymailer Production Line',
      factoryDescription:
        'Automated manufacturing ensures consistent color accuracy, clean edge folding, and strong adhesive seals across every size and color variant.',
      factoryAlt:
        'Modern factory facility equipped with automated polymailer production machines',
      factoryFallback: 'Modern Polymailer Production Facility',
      warehouseEyebrow: 'Distribution Warehouse · Bulk Sack / Bale Readiness',
      warehouseTitle: 'Ready-to-Ship Bulk Bale Wholesale Warehouse',
      warehouseDescription:
        'Neatly packed in protective wholesale bales for efficient high-volume fulfillment to distributors, resellers, and e-commerce warehouses across Indonesia.',
      warehouseAlt:
        'Large distribution warehouse stocked with stacked wholesale packaging bales',
      warehouseFallback: 'Bulk Wholesale Bale Warehouse',
      segmentsEyebrow: 'Our Partners & Customer Segments',
      segmentsHeading: 'Serving Every Scale of Business Packaging Needs',
      segments: [
        {
          id: 'marketplace-sellers',
          title: 'Marketplace & Online Shop Sellers',
          description:
            'Neat, lightweight, and reliable daily packaging supply for smooth routine order fulfillment.',
        },
        {
          id: 'ecommerce-brands',
          title: 'E-Commerce Brands',
          description:
            'High-volume ready stock built to handle heavy daily shipments and peak shopping campaigns.',
        },
        {
          id: 'distributors-resellers',
          title: 'Packaging Distributors & Resellers',
          description:
            'Factory-direct pricing per sack/bale designed to protect competitive distribution margins.',
        },
        {
          id: 'factories-enterprise',
          title: 'Factories & Large Enterprises',
          description:
            'Dependable industrial packaging inventory for internal production lines and logistics teams.',
        },
        {
          id: 'routine-businesses',
          title: 'Recurring B2B Buyers',
          description:
            'Long-term supply partnerships with streamlined, predictable wholesale reordering.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Why Choose HG POLY',
      heading:
        'Built for Wholesale Scale & Long-Term Supply Partnerships',
      description:
        'HG POLY focuses on dependable bulk packaging supply with factory-direct pricing, complete product variants, and consistent quality in every bale shipped.',
      cta: 'Wholesale Order',
      items: [
        {
          number: '01.',
          title: 'Factory-Direct Pricing',
          description:
            'Competitive pricing straight from our factory with zero middlemen, maximizing procurement efficiency for businesses and resellers.',
        },
        {
          number: '02.',
          title: 'Consistent Quality',
          description:
            'Every production batch is inspected for uniform thickness, clean seals, and dependable tear resistance.',
        },
        {
          number: '03.',
          title: 'Complete Product Variations',
          description:
            'Extensive sizes and finishes—including eight signature colors for Polymailers & Bubble Mailers plus Clear & Frosted Matte Zipper Bags.',
        },
        {
          number: '04.',
          title: 'Bulk Wholesale by Bale',
          description:
            'Purpose-built for wholesale purchasing by the bale (sack) backed by high-capacity warehouse stock.',
        },
        {
          number: '05.',
          title: 'Long-Term Partnership',
          description:
            'Responsive communication and reliable stock continuity so your business can scale without packaging bottlenecks.',
        },
      ],
    },
    orderSamples: {
      eyebrow: 'WhatsApp & Freight Dispatch',
      heading: 'Order Samples',
      description:
        'Real examples of wholesale customer orders via WhatsApp alongside actual dispatch photos and signed delivery notes received by our customers. Click any photo to enlarge.',
      filterGroupAria: 'Filter order samples',
      tabAll: 'All',
      tabDelivery: 'Deliveries',
      tabWa: 'WA Order Chats',
      deliveryGroupHeading: 'Deliveries & Delivery Notes',
      waGroupHeading: 'Customer WhatsApp Order Samples',
      zoomLabel: 'Enlarge',
      viewChatLabel: 'View Chat',
      zoomDeliveryAriaPrefix: 'Enlarge delivery photo:',
      zoomWaAriaPrefix: 'Enlarge WhatsApp order chat:',
      lightboxAriaPrefix: 'Full preview:',
      closeLightboxAria: 'Close photo preview',
      prevPhotoAria: 'Previous photo',
      nextPhotoAria: 'Next photo',
      keyboardHint: 'Use arrow keys or Esc',
    },
    contact: {
      eyebrow: 'Wholesale Ordering · Contact Us',
      heading: 'Ready to Order Wholesale Packaging Direct from the Factory?',
      description:
        'Place bulk orders for Polymailers, Bubble Mailers, or Zipper Bags directly with the HG POLY team to confirm stock, color options, and bale shipping schedules.',
      waCardEyebrow: `Official HG POLY Wholesale WhatsApp (${SITE_CONFIG.salesContactName})`,
      waCardTitle: 'Direct Ordering via WhatsApp',
      waCardDescription:
        'Connect directly with our wholesale sales desk for fast orders, color & grade availability checks, and per-bale shipping estimates.',
      waCardCta: 'Order via WhatsApp',
      metaWaLabel: `Wholesale Order WhatsApp (${SITE_CONFIG.salesContactName})`,
      metaEmailLabel: 'Wholesale Email',
      metaHoursLabel: 'Business Hours',
      formAria:
        'Customer Complaints, Product Questions, and Special Requests Form',
      formEyebrow:
        'Customer Care · Complaints, Questions & Special Requests',
      formTitle: 'Customer Support & Inquiry Form',
      formDescription:
        'Have an order complaint, product question, or custom packaging requirement? Complete the form below so the HG POLY team can assist you promptly.',
      topicLegend: 'Inquiry Category',
      topics: [
        {
          value: 'Komplain Pesanan',
          label: 'Order Complaint',
          caption: 'Item condition, quantity, or shipping issues',
          referenceLabel: 'Invoice Number / Order Date (Optional)',
          referencePlaceholder: 'Example: Invoice #1024 / Order 20 Nov',
          messageLabel: 'Complaint Details',
          messagePlaceholder:
            'Describe the issue with your order, affected quantity, and received condition...',
        },
        {
          value: 'Pertanyaan Produk',
          label: 'Product Question',
          caption: 'Sizing, material, colors & stock info',
          referenceLabel: 'Size / Variant in Question (Optional)',
          referencePlaceholder: 'Example: Polymailer 25×35 Black',
          messageLabel: 'Your Question',
          messagePlaceholder:
            'Ask us about products, dimensions, grades, color availability, or bulk stock...',
        },
        {
          value: 'Kebutuhan Khusus',
          label: 'Special Request',
          caption: 'Custom requirements outside catalog',
          referenceLabel: 'Estimated Volume / Specification (Optional)',
          referencePlaceholder:
            'Example: Custom sizing / dedicated freight forwarder',
          messageLabel: 'Special Request Details',
          messagePlaceholder:
            'Describe your custom packaging requirements, specifications, or delivery schedule...',
        },
      ],
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '+62 812-xxxx-xxxx',
      companyLabel: 'Store / Company Name',
      optionalTag: '(Optional)',
      companyPlaceholder: 'Example: Company / Store Name',
      productLabel: 'Related Product',
      productPlaceholder: 'Select related product...',
      productOptions: [
        { value: 'Polymailer Hitam', label: 'Black Polymailer' },
        { value: 'Polymailer Warna', label: 'Colored Polymailer' },
        {
          value: 'Bubble Mailer (Warna / Putih)',
          label: 'Bubble Mailer (Colored / White)',
        },
        {
          value: 'Zipper Bag (Bening / Doff)',
          label: 'Zipper Bag (Clear / Frosted Matte)',
        },
        {
          value: 'Beberapa Produk / Lainnya',
          label: 'Multiple Products / Other',
        },
      ],
      formFooterNote:
        'Your inquiry will be handled directly by the HG POLY customer care team via WhatsApp.',
      submitButton: 'Send Message',
      confirmHeading: 'Customer Inquiry Ready to Send',
      confirmIntro: (name, topicLabel) =>
        `Thank you, ${name}. Your ${topicLabel} summary is ready. Click the button below to send it directly to the HG POLY WhatsApp team for prompt follow-up.`,
      confirmCategory: 'Category',
      confirmName: 'Name',
      confirmCompany: 'Store / Company',
      confirmWhatsapp: 'WhatsApp Number',
      confirmProduct: 'Related Product',
      confirmSendWa: 'Send to HG POLY WhatsApp',
      confirmNewMessage: 'Create New Message',
    },
    footer: {
      brandBackAria: 'HG POLY — Back to Home',
      description:
        'Factory-direct packaging manufacturer and wholesale distributor serving e-commerce brands, online shops, resellers, and industrial buyers in Indonesia.',
      navHeading: 'Navigation',
      productsHeading: 'Core Products',
      contactHeading: 'Orders & Contact',
      waOrderPrefix: 'WA Orders',
      copyrightSuffix: 'All rights reserved.',
      bottomTagline:
        'Wholesale Supplier of Polymailers · Bubble Mailers · Zipper Bags · Indonesia',
    },
    floatingWa: {
      ariaLabel: 'Order wholesale packaging from HG POLY via WhatsApp',
      label: 'Order via WhatsApp',
    },
    themeSwitcher: {
      buttonLabel: 'Design Theme',
      buttonAria: 'Choose website design theme',
      panelHeading: 'Website Design Themes',
      panelSubtitle:
        'Click any theme below to preview it live across the entire website.',
      activeLabel: 'Active',
      closeAria: 'Close theme picker',
      modeDark: 'Dark',
      modeLight: 'Light',
      themes: {
        'cobalt-industrial': {
          name: 'Midnight Cobalt',
          tagline: 'Modern deep-navy industrial flagship with electric cobalt',
        },
        'nordic-studio': {
          name: 'Nordic Studio',
          tagline: 'Crisp daylight editorial showroom that makes product colors pop',
        },
        'carbon-amber': {
          name: 'Obsidian Signal',
          tagline: 'Bold matte carbon graphite paired with high-contrast amber gold',
        },
      },
    },
  },
};

const EN_COLOR_NAMES: Record<string, string> = {
  yellow: 'Yellow',
  pink: 'Soft Pink',
  orange: 'Orange',
  green: 'Lime Green',
  'sky-blue': 'Sky Blue',
  purple: 'Purple',
  white: 'White / Silver',
  black: 'Black',
  clear: 'Clear (Transparent)',
  doff: 'Frosted Matte (Doff)',
};

const EN_PRODUCT_OVERRIDES: Record<
  ProductCategoryId,
  Pick<
    ProductItem,
    | 'categoryLabel'
    | 'shortDescription'
    | 'detailedOverview'
    | 'imageAlt'
    | 'colorSummaryLabel'
    | 'sizeSummary'
    | 'bulkUnitLabel'
    | 'pricingNote'
    | 'pdfLabel'
    | 'specifications'
    | 'idealFor'
  >
> = {
  polymailer: {
    categoryLabel: 'Shipping Envelopes',
    shortDescription:
      'Practical, lightweight, tear-resistant shipping bags tailored for online shops and high-volume e-commerce fulfillment.',
    detailedOverview:
      'Engineered for fast, high-volume dispatch operations. Available in 8 signature colors with official wholesale price catalogs for Black Polymailers (Grades A–D) and Colored Polymailers (Grades A–B) ready to view or download as PDF.',
    imageAlt:
      'Collection of eight wholesale Polymailer colors: yellow, soft pink, orange, lime green, sky blue, purple, white, and black',
    colorSummaryLabel: '8 Colors Available',
    sizeSummary: '15 sizes (10×20 cm to 50×60 cm) · Black & Colored Catalog',
    bulkUnitLabel: 'Sold per Sack (Bale)',
    pricingNote:
      'Full list of 15 sizes, pieces per bale, grades, and updated wholesale pricing (incl. VAT + 8% discount) is available in the official Polymailer PDF catalog.',
    pdfLabel: 'View Polymailer PDF Catalog',
    specifications: [
      {
        label: 'Size Options',
        value: '15 complete sizes: 10×20 cm up to 50×60 cm',
      },
      {
        label: 'Official Catalog (PDF)',
        value:
          'Black Polymailer (Grades A–D) & Colored Polymailer (Grades A–B) · Incl. VAT + 8% Discount',
      },
      {
        label: 'Color Selection',
        value:
          'Black, Yellow, Soft Pink, Orange, Lime Green, Sky Blue, Purple, White/Silver',
      },
      {
        label: 'Wholesale Packaging',
        value: 'Ready-to-ship bulk sacks / bales',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Wholesale Sack (Bale)',
      },
      {
        label: 'Order Contact',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Daily apparel, accessories, and e-commerce parcel shipping',
      'High-volume marketplace sellers and fulfillment hubs',
      'Regional packaging distributors and wholesale resellers',
    ],
  },
  'bubble-mailer': {
    categoryLabel: 'Padded Bubble Envelopes',
    shortDescription:
      'Protective padded mailers lined with interior bubble cushioning to keep fragile goods safe during transit.',
    detailedOverview:
      'Bubble Mailers combine a clean water-resistant exterior with protective interior bubble cushioning. Available in Colored and White series with full wholesale size and bale pricing in the official PDF catalog.',
    imageAlt:
      'Collection of Bubble Mailers with interior bubble cushioning in eight vibrant colors',
    colorSummaryLabel: '8 Colors Available',
    sizeSummary: 'Colored (8 sizes) & White (11 sizes) · Sold per Bale',
    bulkUnitLabel: 'Sold per Bale',
    pricingNote:
      'Full size matrix, pieces per bale, and wholesale pricing are listed in the official Bubble Mailer PDF catalog.',
    pdfLabel: 'View Bubble Mailer PDF Catalog',
    specifications: [
      {
        label: 'Size Options',
        value: '11×15+4 cm up to 30×38+4 cm (Colored & White series)',
      },
      {
        label: 'Color Selection',
        value:
          'White/Silver, Yellow, Soft Pink, Orange, Lime Green, Sky Blue, Purple, Black',
      },
      {
        label: 'Protective Layer',
        value: 'Interior bubble lining for extra impact protection',
      },
      {
        label: 'Wholesale Packaging',
        value: 'Ready-to-ship wholesale bales',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Wholesale Bale',
      },
      {
        label: 'Order Contact',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Cosmetics, small electronics, and impact-sensitive accessories',
      'E-commerce brands seeking safe protection without extra wrap layers',
      'Protective shipping packaging distributors',
    ],
  },
  'zipper-bag': {
    categoryLabel: 'Flexible Zipper Pouches',
    shortDescription:
      'Resealable flexible zipper pouches that are easy to open and close, suited for clean retail and garment packaging.',
    detailedOverview:
      'Zipper Bags deliver crisp product presentation with standard 0.6 thickness and a smooth resealable track. Available in Clear (transparent) and Frosted Matte (Doff) finishes across 16 sizes in the official PDF catalog.',
    imageAlt:
      'Flexible Zipper Bag pouches in Clear transparent and Frosted Matte (Doff) variants with clean zipper locks',
    colorSummaryLabel: 'Clear & Frosted Matte Variants',
    sizeSummary:
      '16 sizes in Clear & Matte (12×15 cm to 45×35 cm) · 0.6 Thickness',
    bulkUnitLabel: 'Sold per Bale / Bag',
    pricingNote:
      'Complete dimensions, rolls per bag, and wholesale pricing are available in the official Zipper Bag PDF catalog.',
    pdfLabel: 'View Zipper Bag PDF Catalog',
    specifications: [
      {
        label: 'Size Options',
        value:
          '16 complete sizes (vertical & horizontal): 12×15 cm up to 45×35 cm',
      },
      {
        label: 'Surface Finishes',
        value: 'Clear (Transparent) & Doff (Frosted Matte)',
      },
      {
        label: 'Material Thickness',
        value: '0.6 across all Clear & Frosted Matte sizes',
      },
      {
        label: 'Closure System',
        value: 'Resealable zipper track (smooth open & close)',
      },
      {
        label: 'Minimum Order (MOQ)',
        value: '1 Wholesale Bale / Bag',
      },
      {
        label: 'Order Contact',
        value: 'HANS — WhatsApp +62 813-1309-3846',
      },
    ],
    idealFor: [
      'Apparel, fashion, hijab, and retail product presentation',
      'Reusable, clean-looking inner packaging for branded goods',
      'Garment factories, textile workshops, and packaging resellers',
    ],
  },
};

export function getLocalizedProducts(lang: Language): ProductItem[] {
  if (lang === 'id') return PRODUCTS;
  return PRODUCTS.map((product) => {
    const override = EN_PRODUCT_OVERRIDES[product.id];
    return {
      ...product,
      ...override,
      colors: product.colors.map((c) => ({
        ...c,
        name: EN_COLOR_NAMES[c.id] || c.name,
      })),
    };
  });
}

const EN_ORDER_PROOF_OVERRIDES: Record<
  string,
  Pick<OrderProofItem, 'badge' | 'title' | 'summary' | 'imageAlt'>
> = {
  'proof-surat-jalan-orange-10bal': {
    badge: 'Delivery Note & Goods',
    title: 'Dispatch of 10 Bales Orange PE Polymailers',
    summary:
      'Orange Grade B Polymailers 20×30 cm (10 bales / 50,000 pcs) complete with warehouse & driver signed Delivery Note.',
    imageAlt:
      'Stacked bales of Orange Grade B 20x30 cm Polymailers accompanied by official signed Delivery Note for 10 bales',
  },
  'proof-serah-terima-gudang': {
    badge: 'Delivered',
    title: 'Handover at Customer Warehouse',
    summary:
      'Customer confirmation ("Goods received safely") — palletized bales delivered intact with signed delivery note on-site.',
    imageAlt:
      'Pallet of polymailer bales and signed delivery handover at customer warehouse',
  },
  'proof-surat-jalan-26bal': {
    badge: '26-Bale Delivery Note',
    title: 'Mixed 26-Bale Wholesale Delivery Note',
    summary:
      'Fulfillment of 26 bales covering Colored & Black Polymailers (Purple, Blue, 15 bales Pink, Black Grade D) and 6 sizes of Glossy White Bubble Mailers.',
    imageAlt:
      'Official delivery note for 26 wholesale bales of Polymailers and Glossy White Bubble Mailers',
  },
  'proof-tiba-2bal-hitam': {
    badge: 'Arrival Photo',
    title: '2 Bales Black Polymailer 15×25 Grade D',
    summary:
      'Two wholesale bales of Black Grade D Polymailers 15×25 cm (100 pcs × 100 rolls) arrived neatly at the customer location.',
    imageAlt:
      'Two bales of Black Grade D 15x25 cm Polymailers delivered to customer premises',
  },
  'proof-terima-3bal-hitam': {
    badge: 'Arrival Photo',
    title: '3 Bales Black Polymailer 15×25 Received',
    summary:
      'Three wholesale bales of Black Polymailers 15×25 cm (100 pcs × 100 rolls) received intact directly by the customer.',
    imageAlt:
      'Three stacked bales of Black 15x25 cm Polymailers received by the customer',
  },
  'wa-order-27bal-tgl-kembar': {
    badge: 'Repeat Order · 27 Bales',
    title: '27-Bale Order for Peak Sale Campaign',
    summary:
      '4 bales White Bubble Mailers, 14 bales Black Grade D Polymailers, and 9 bales Pink Grade B Polymailers.',
    imageAlt:
      'WhatsApp repeat order chat screenshot for 27 bales of White Bubble Mailers and Black & Pink Polymailers',
  },
  'wa-order-25bal-campuran': {
    badge: 'WA Order · 24 Bales',
    title: '24-Bale Polymailer & Bubble Mailer Order',
    summary:
      '12 bales Black Grade D Polymailers, 7 bales Pink Grade B Polymailers, and 5 bales Bubble Mailers across 5 sizes.',
    imageAlt:
      'WhatsApp wholesale order chat screenshot for 24 bales of Black & Pink Polymailers and Bubble Mailers',
  },
  'wa-order-24bal-pink15': {
    badge: 'WA Order · 24 Bales',
    title: '24-Bale Order (15 Bales Pink + Bubble Mailers)',
    summary:
      '6 bales Bubble Mailers across 6 sizes plus Purple, Blue, Black, and 15 bales of Pink 10×20 Polymailers.',
    imageAlt:
      'WhatsApp order chat screenshot for 6 bales Bubble Mailers and 18 bales Polymailers including 15 bales Pink 10x20',
  },
  'wa-order-17bal-repeat': {
    badge: 'Repeat Order · 17 Bales',
    title: '17-Bale Repeat Order via WhatsApp',
    summary:
      'Routine restock order of 4 bales White Bubble Mailers, 11 bales Black Grade D Polymailers, and 2 bales Pink Grade B.',
    imageAlt:
      'WhatsApp repeat order chat screenshot for 17 bales of White Bubble Mailers and Black & Pink Polymailers',
  },
  'wa-order-7bal-orange': {
    badge: 'WA Order · 7 Bales',
    title: '7-Bale Orange Polymailer Order',
    summary:
      'Direct WhatsApp order confirmation for 7 bales of Orange Polymailers (8,000 pcs per bale).',
    imageAlt:
      'WhatsApp order chat screenshot for 7 bales of Orange Polymailers at 8,000 pcs per bale',
  },
  'wa-order-3bal-grade-d': {
    badge: 'WA Order · 3 Bales',
    title: '3-Bale Grade D Polymailer Order',
    summary:
      'Quick order of 1 bale 17×30, 1 bale 10×20, and 1 bale 30×40 Grade D with instant stock confirmation.',
    imageAlt:
      'WhatsApp order chat screenshot for 3 bales of Grade D Polymailers in 17x30, 10x20, and 30x40 sizes',
  },
  'wa-order-2bal-grade-d': {
    badge: 'WA Order · 2 Bales',
    title: '2-Bale Polymailer 17×30 & 30×40 Order',
    summary:
      'Sample wholesale order for 2 bales of Grade D Polymailers (17×30 and 30×40) placed directly with HG POLY sales admin.',
    imageAlt:
      'WhatsApp order chat screenshot for 2 bales of Grade D Polymailers in 17x30 and 30x40 sizes',
  },
};

export function getLocalizedOrderProofs(lang: Language): OrderProofItem[] {
  if (lang === 'id') return ORDER_PROOF_ITEMS;
  return ORDER_PROOF_ITEMS.map((item) => {
    const override = EN_ORDER_PROOF_OVERRIDES[item.id];
    return override ? { ...item, ...override } : item;
  });
}
