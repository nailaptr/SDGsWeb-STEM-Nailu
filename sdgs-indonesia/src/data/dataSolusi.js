// File: dataSolusi.js
// Fungsi: Data alternatif solusi yang dievaluasi dalam proyek
// Digunakan di: halaman Ideation, Testing

export const DATA_SOLUSI = [
  {
    id: 1,
    nama: 'EduHealth App',
    deskripsi: 'Platform digital ringan (mobile & web) untuk pemantauan kesehatan pelajar terintegrasi dengan jadwal belajar adaptif. Dapat diakses via HP biasa, bekerja offline.',
    dipilih: true,
    tools: ['React (Frontend)', 'Node.js (Backend)', 'Progressive Web App', 'Offline-first'],
    kelebihan: [
      'Skalabel — bisa dipakai jutaan pelajar tanpa biaya tinggi per user',
      'Offline-first — bisa dipakai di daerah dengan internet tidak stabil',
      'Integrasi SDG 4 & SDG 3 dalam satu platform',
      'Data terpusat memudahkan monitoring oleh guru dan orang tua',
    ],
    kekurangan: [
      'Butuh pelatihan awal untuk guru dan orang tua',
      'Memerlukan infrastruktur server yang stabil',
      'Bergantung pada kepemilikan perangkat (HP/komputer)',
    ],
    kategori: 'Teknologi Digital',
    ikon: '📱',
    warnaAksen: '#c5192d',
  },
  {
    id: 2,
    nama: 'Revitalisasi UKS Tradisional',
    deskripsi: 'Memperkuat Unit Kesehatan Sekolah (UKS) yang sudah ada dengan menambah tenaga, alat, dan anggaran.',
    dipilih: false,
    tools: ['SDM Kesehatan', 'Peralatan medis dasar', 'Anggaran operasional'],
    kelebihan: ['Tidak butuh teknologi', 'Sudah ada infrastruktur dasar'],
    kekurangan: [
      'Tidak skalabel — membutuhkan biaya besar per sekolah',
      'Tidak menjawab masalah literasi kesehatan di rumah',
      'Sudah terbukti tidak efektif (banyak UKS tidak aktif)',
    ],
    kategori: 'Kesehatan Konvensional',
    ikon: '🏥',
    warnaAksen: '#64748b',
  },
  {
    id: 3,
    nama: 'Kartu Sehat Pelajar Fisik',
    deskripsi: 'Kartu catatan kesehatan fisik yang dibawa pelajar dan diisi oleh guru atau petugas kesehatan.',
    dipilih: false,
    tools: ['Kartu fisik', 'Petugas pencatat', 'Sistem arsip manual'],
    kelebihan: ['Tidak butuh teknologi sama sekali', 'Murah per unit'],
    kekurangan: [
      'Data tidak terintegrasi dan sulit dianalisis',
      'Mudah hilang atau rusak',
      'Tidak realtime — tidak bisa untuk intervensi cepat',
    ],
    kategori: 'Administrasi Manual',
    ikon: '📋',
    warnaAksen: '#64748b',
  },
  {
    id: 4,
    nama: 'Modul Kesehatan PDF Offline',
    deskripsi: 'Modul pembelajaran kesehatan dalam format PDF yang bisa diunduh dan dibagikan tanpa internet.',
    dipilih: false,
    tools: ['PDF', 'Flash drive', 'Printer sekolah'],
    kelebihan: ['Sangat murah', 'Tidak butuh internet saat dipakai'],
    kekurangan: [
      'Satu arah — tidak ada interaktivitas atau feedback',
      'Tidak bisa memantau kondisi kesehatan pelajar',
      'Hanya menjawab SDG 4, tidak terintegrasi dengan SDG 3',
    ],
    kategori: 'Media Cetak Digital',
    ikon: '📄',
    warnaAksen: '#64748b',
  },
]
