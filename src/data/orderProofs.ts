export type OrderProofCategory = 'delivery-proof' | 'wa-order';
export type OrderProofFilter = 'all' | OrderProofCategory;

export interface OrderProofItem {
  id: string;
  category: OrderProofCategory;
  badge: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Optional CSS object-position tuning so thumbnail cards focus cleanly on the subject */
  cropClass?: string;
}

export const ORDER_PROOF_ITEMS: OrderProofItem[] = [
  // ── 5 Bukti Pengiriman & Surat Jalan ──
  {
    id: 'proof-surat-jalan-orange-10bal',
    category: 'delivery-proof',
    badge: 'Surat Jalan & Barang',
    title: 'Pengiriman 10 Bal Plastik PE Orange',
    summary:
      'Plastik PE Orange Grade B ukuran 20×30 cm (10 bal / 50.000 pcs) lengkap dengan Surat Jalan bertanda tangan gudang & supir.',
    image: '/assets/aistudio/Screenshot_20261127_183031_WhatsApp_941dd447.jpg',
    imageAlt:
      'Foto tumpukan karung bal Plastik PE Orange Grade B 20x30 cm bersama Surat Jalan resmi total 10 bal',
    cropClass: 'object-center',
  },
  {
    id: 'proof-serah-terima-gudang',
    category: 'delivery-proof',
    badge: 'Barang Diterima',
    title: 'Serah Terima di Gudang Customer',
    summary:
      'Konfirmasi "Barang sudah di terima ya bang" — palet bal tiba aman lengkap dengan tanda tangan surat jalan di lokasi penerima.',
    image: '/assets/aistudio/Screenshot_20261127_183041_WhatsApp_1f5ee994.jpg',
    imageAlt:
      'Bukti foto bal polymailer di atas palet dan proses serah terima tanda tangan surat jalan di gudang customer',
    cropClass: 'object-[50%_22%]',
  },
  {
    id: 'proof-surat-jalan-26bal',
    category: 'delivery-proof',
    badge: 'Surat Jalan 26 Bal',
    title: 'Surat Jalan Pengiriman 26 Bal Campuran',
    summary:
      'Pengiriman 26 bal Polymailer (Ungu, Biru, Pink 15 bal, Hitam Grade D) dan Bubble Mailer Putih Glossy 6 ukuran.',
    image: '/assets/aistudio/Screenshot_20261127_182146_WhatsApp_ebf4e8ea.jpg',
    imageAlt:
      'Surat Jalan resmi pengiriman 26 bal Plastik PE warna, hitam, dan Bubble Mailer Putih Glossy berbagai ukuran',
    cropClass: 'object-center',
  },
  {
    id: 'proof-tiba-2bal-hitam',
    category: 'delivery-proof',
    badge: 'Bukti Tiba',
    title: '2 Bal Polymailer Hitam 15×25 Grade D',
    summary:
      'Dua bal karung Polymailer Hitam Grade D ukuran 15×25 cm (100 pcs × 100 roll) tiba rapi di lokasi pelanggan.',
    image: '/assets/aistudio/Screenshot_20261127_184349_Messenger_8677ebfc.jpg',
    imageAlt:
      'Foto bukti dua bal karung Polymailer Hitam Grade D ukuran 15x25 cm sudah tiba di lokasi customer',
    cropClass: 'object-center',
  },
  {
    id: 'proof-terima-3bal-hitam',
    category: 'delivery-proof',
    badge: 'Bukti Tiba',
    title: '3 Bal Polymailer Hitam 15×25 Diterima',
    summary:
      'Tiga bal Polymailer Hitam 15×25 cm (100 pcs × 100 roll) diterima utuh dan rapi langsung oleh customer.',
    image: '/assets/aistudio/Screenshot_20261127_184514_WhatsApp_27d6040b.jpg',
    imageAlt:
      'Foto tumpukan tiga bal karung Polymailer Hitam 15x25 cm yang sudah diterima oleh pelanggan',
    cropClass: 'object-center',
  },

  // ── 7 Contoh Chat Order Grosir via WhatsApp ──
  {
    id: 'wa-order-27bal-tgl-kembar',
    category: 'wa-order',
    badge: 'Repeat Order · 27 Bal',
    title: 'Order 27 Bal Persiapan Tanggal Kembar',
    summary:
      'Bubble Mailer Putih 4 bal, Polymailer Hitam Grade D 14 bal, dan Polymailer Pink Grade B 9 bal.',
    image: '/assets/aistudio/Screenshot_20261127_182240_WhatsApp_c3b3c14d.jpg',
    imageAlt:
      'Screenshot chat WhatsApp repeat order 27 bal Bubble Mailer Putih, Polymailer Hitam Grade D, dan Pink Grade B',
    cropClass: 'object-[50%_58%]',
  },
  {
    id: 'wa-order-25bal-campuran',
    category: 'wa-order',
    badge: 'Order WA · 24 Bal',
    title: 'Order 24 Bal Polymailer & Bubble Mailer',
    summary:
      'Polymailer Hitam Grade D (12 bal), Pink Grade B (7 bal), dan Bubble Mailer 5 ukuran (5 bal).',
    image: '/assets/aistudio/Screenshot_20261127_182255_WhatsApp_6feb7a9a.jpg',
    imageAlt:
      'Screenshot chat WhatsApp order grosir 24 bal Polymailer Hitam, Pink Grade B, dan Bubble Mailer berbagai ukuran',
    cropClass: 'object-[50%_62%]',
  },
  {
    id: 'wa-order-24bal-pink15',
    category: 'wa-order',
    badge: 'Order WA · 24 Bal',
    title: 'Order 24 Bal (Pink 15 Bal + Bubble Mailer)',
    summary:
      'Bubble Mailer 6 ukuran (6 bal) serta Polymailer Ungu, Biru, Hitam, dan Pink 10×20 sebanyak 15 bal.',
    image: '/assets/aistudio/Screenshot_20261127_182200_WhatsApp_0b429856.jpg',
    imageAlt:
      'Screenshot chat WhatsApp order 6 bal Bubble Mailer dan 18 bal Polymailer termasuk 15 bal Pink 10x20',
    cropClass: 'object-[50%_82%]',
  },
  {
    id: 'wa-order-17bal-repeat',
    category: 'wa-order',
    badge: 'Repeat Order · 17 Bal',
    title: 'Repeat Order 17 Bal via WhatsApp',
    summary:
      'Order rutin Bubble Mailer Putih 4 bal, Polymailer Hitam Grade D 11 bal, dan Pink Grade B 2 bal.',
    image: '/assets/aistudio/Screenshot_20261127_182019_WhatsApp_b2d2325b.jpg',
    imageAlt:
      'Screenshot chat WhatsApp repeat order 17 bal Bubble Mailer Putih dan Polymailer Hitam serta Pink',
    cropClass: 'object-[50%_52%]',
  },
  {
    id: 'wa-order-7bal-orange',
    category: 'wa-order',
    badge: 'Order WA · 7 Bal',
    title: 'Order 7 Bal Polymailer Warna Orange',
    summary:
      'Konfirmasi order 7 bal Polymailer warna Orange (isi 8.000 pcs per bal) langsung melalui chat WhatsApp.',
    image: '/assets/aistudio/Screenshot_20261127_183220_WhatsApp_edb67817.jpg',
    imageAlt:
      'Screenshot chat WhatsApp pemesanan 7 bal Polymailer warna Orange isi 8000 pcs per bal',
    cropClass: 'object-[50%_75%]',
  },
  {
    id: 'wa-order-3bal-grade-d',
    category: 'wa-order',
    badge: 'Order WA · 3 Bal',
    title: 'Order 3 Bal Polymailer Grade D',
    summary:
      'Pemesanan cepat 1 bal 17×30, 1 bal 10×20, dan 1 bal 30×40 Grade D dengan konfirmasi stok instan.',
    image: '/assets/aistudio/Screenshot_20261127_181905_WhatsApp_5d587fb1.jpg',
    imageAlt:
      'Screenshot chat WhatsApp pemesanan 3 bal Polymailer Grade D ukuran 17x30, 10x20, dan 30x40',
    cropClass: 'object-[50%_54%]',
  },
  {
    id: 'wa-order-2bal-grade-d',
    category: 'wa-order',
    badge: 'Order WA · 2 Bal',
    title: 'Order 2 Bal Polymailer 17×30 & 30×40',
    summary:
      'Contoh pemesanan grosir 2 bal Polymailer Grade D (ukuran 17×30 dan 30×40) langsung ke admin HG POLY.',
    image: '/assets/aistudio/Screenshot_20261127_182001_WhatsApp_9c1be5e7.jpg',
    imageAlt:
      'Screenshot chat WhatsApp pemesanan 2 bal Polymailer Grade D ukuran 17x30 dan 30x40',
    cropClass: 'object-[50%_58%]',
  },
];

/**
 * Pure filter helper for customer WA order proofs and delivery documentation.
 */
export function filterOrderProofs(
  items: OrderProofItem[],
  filter: OrderProofFilter
): OrderProofItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.category === filter);
}
