// File: dataEmpati.js
// Fungsi: Data untuk analisis 4W1H, empathy matrix, studi kasus,
//         dan perbandingan global
// Digunakan di: halaman Empathy

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ANALISIS 4W1H (Who, What, When, Where, Why, How)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const DATA_4W1H = {
  who: {
    id: 'who',
    label: 'Who — Siapa',
    ikon: '👥',
    warna: '#c5192d',
    angkaSorotan: '15 Juta Pelajar Terdampak di Daerah 3T',
    poin: [
      'Pelajar SMP–SMA usia 12–18 tahun di seluruh Indonesia',
      'Pelajar di daerah 3T (Terdepan, Terluar, Tertinggal)',
      'Keluarga dengan pendapatan di bawah garis kemiskinan nasional',
      'Pelajar perempuan — 1.3x lebih berisiko putus sekolah (UNICEF, 2023)',
      'Pelajar dengan kondisi malnutrisi atau kesehatan kronis',
    ],
    insightKunci: 'Masalah tidak merata — pelajar di daerah 3T menanggung beban berlipat: akses sekolah terbatas sekaligus akses kesehatan minim.',
  },
  what: {
    id: 'what',
    label: 'What — Apa',
    ikon: '📌',
    warna: '#fd6925',
    angkaSorotan: '3 Masalah Utama yang Saling Berkaitan',
    poin: [
      'Angka putus sekolah: 2.6 juta anak tidak bersekolah (UNICEF, 2023)',
      'Stunting mempengaruhi kemampuan kognitif pelajar jangka panjang',
      'Krisis kesehatan mental: 52.5% pelajar alami gangguan (I-NAMHS, 2022)',
      'Keterbatasan akses internet memperparah kesenjangan belajar',
      'UKS (Unit Kesehatan Sekolah) banyak yang tidak berfungsi optimal',
    ],
    insightKunci: 'Masalah kesehatan dan pendidikan tidak berdiri sendiri — keduanya memperkuat satu sama lain dalam lingkaran yang perlu diputus.',
  },
  when: {
    id: 'when',
    label: 'When — Kapan',
    ikon: '📅',
    warna: '#fcc30b',
    angkaSorotan: 'Memburuk Sejak Pandemi COVID-19 (2020–kini)',
    poin: [
      'Pandemi 2020–2022 menyebabkan learning loss masif pada pelajar Indonesia',
      'Angka putus sekolah meningkat 10.8% pasca pandemi (Kemendikbud, 2022)',
      'Gangguan kesehatan mental melonjak saat dan setelah pandemi',
      'Masa remaja (12–18 tahun) adalah periode kritis pembentukan kebiasaan',
      'Tahun ajaran baru = titik kritis risiko dropout bagi keluarga ekonomi lemah',
    ],
    insightKunci: 'Intervensi paling efektif dilakukan di awal masa SMP — sebelum pola negatif mengakar dan risiko dropout meningkat tajam.',
  },
  where: {
    id: 'where',
    label: 'Where — Di Mana',
    ikon: '📍',
    warna: '#4c9f38',
    angkaSorotan: 'Paling Kritis: Papua, NTT, Kalimantan Utara',
    poin: [
      'Papua: angka putus sekolah tertinggi nasional, akses kesehatan sangat terbatas',
      'NTT: prevalensi stunting 35.3% — jauh di atas rata-rata nasional 24.4%',
      'Kalimantan Utara: daerah perbatasan, minim tenaga pendidik dan kesehatan',
      'Maluku: banyak sekolah kepulauan tanpa listrik dan internet stabil',
      'Namun masalah juga ada di perkotaan — terutama untuk kesehatan mental',
    ],
    insightKunci: 'Solusi harus mempertimbangkan keterbatasan infrastruktur daerah terpencil, terutama koneksi internet yang tidak stabil.',
  },
  why: {
    id: 'why',
    label: 'Why — Mengapa',
    ikon: '🔍',
    warna: '#dd1367',
    angkaSorotan: '4 Akar Masalah Struktural',
    poin: [
      'Kemiskinan struktural — keluarga memilih kerja daripada sekolah untuk anak',
      'Infrastruktur tidak merata — sekolah dan puskesmas jauh dari pemukiman',
      'Literasi kesehatan rendah — orang tua tidak mengenali tanda-tanda masalah',
      'Anggaran UKS minim — rata-rata Rp 500 ribu/tahun per sekolah',
      'Kurikulum belum mengintegrasikan pendidikan kesehatan secara bermakna',
    ],
    insightKunci: 'Masalah bersifat sistemik — butuh solusi yang menyentuh beberapa lapisan sekaligus, bukan sekedar program satu aspek.',
  },
  how: {
    id: 'how',
    label: 'How — Dampak',
    ikon: '📊',
    warna: '#0a97d9',
    angkaSorotan: 'Pelajar Sakit = Pelajar yang Tertinggal',
    poin: [
      'Anak stunting memiliki IQ rata-rata 5–11 poin lebih rendah (WHO, 2020)',
      'Pelajar dengan masalah kesehatan mental absen 3x lebih sering',
      'Putus sekolah di usia 15 tahun berdampak pada penghasilan seumur hidup',
      'Kesenjangan prestasi antara daerah 3T vs kota terus melebar',
      'Indonesia terancam gagal capai target SDG 4 pada 2030',
    ],
    insightKunci: 'Investasi pada kesehatan pelajar adalah investasi pada masa depan pendidikan dan produktivitas bangsa.',
  },
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EMPATHY MATRIX (Says, Thinks, Does, Feels)
// Persona fiktif berbasis data nyata
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const EMPATHY_MATRIX = {
  persona: {
    nama: 'Budi Santoso',
    usia: '15 tahun',
    lokasi: 'Kabupaten TTU, Nusa Tenggara Timur',
    konteks: 'Pelajar SMP kelas 9, anak sulung dari 4 bersaudara, keluarga petani',
    avatar: '👦',
  },
  says: {
    label: 'Says — Berkata',
    warnaBg: 'bg-blue-50',
    warnaBorder: 'border-blue-200',
    warnaHeader: 'text-blue-700',
    ikon: '💬',
    poin: [
      '"Saya sering sakit kepala pas belajar, mungkin karena lapar"',
      '"Sekolah saya jauh, harus jalan 5 km setiap hari"',
      '"Saya ingin lanjut sekolah tapi bapak bilang lebih baik kerja"',
      '"Di sekolah tidak ada dokter, kalau sakit pulang saja"',
    ],
  },
  thinks: {
    label: 'Thinks — Berpikir',
    warnaBg: 'bg-purple-50',
    warnaBorder: 'border-purple-200',
    warnaHeader: 'text-purple-700',
    ikon: '💭',
    poin: [
      'Apakah sekolah benar-benar akan mengubah nasibnya?',
      'Rasa bersalah karena tidak bisa bantu orang tua secara ekonomi',
      'Bertanya-tanya apakah teman-teman di kota belajarnya lebih mudah',
      'Khawatir tidak bisa lulus ujian karena sering tidak masuk',
    ],
  },
  does: {
    label: 'Does — Melakukan',
    warnaBg: 'bg-green-50',
    warnaBorder: 'border-green-200',
    warnaHeader: 'text-green-700',
    ikon: '🏃',
    poin: [
      'Berangkat sekolah meski perut kosong karena tidak ada sarapan',
      'Membantu orang tua di sawah sepulang sekolah hingga malam',
      'Sering tidak masuk sekolah saat musim panen atau cuaca buruk',
      'Mengobati diri sendiri dengan obat warung saat sakit',
    ],
  },
  feels: {
    label: 'Feels — Merasakan',
    warnaBg: 'bg-orange-50',
    warnaBorder: 'border-orange-200',
    warnaHeader: 'text-orange-700',
    ikon: '❤️',
    poin: [
      'Lelah — secara fisik maupun mental setiap harinya',
      'Tidak percaya diri karena sering ketinggalan pelajaran',
      'Sedih dan malu saat tidak bisa bayar biaya sekolah tepat waktu',
      'Takut masa depannya tidak akan berbeda dari kehidupan sekarang',
    ],
  },
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STUDI KASUS
// Kasus nyata dari lapangan yang mendukung analisis empati
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const DATA_STUDI_KASUS = [
  {
    id: 1,
    judul: 'Hubungan Stunting dan Prestasi Belajar di NTT',
    tag: 'Studi Kasus',
    warnaTag: '#c5192d',
    lokasi: 'Nusa Tenggara Timur',
    tahun: '2022',
    ringkasan: 'Penelitian terhadap 240 siswa SD di Kabupaten TTU menunjukkan korelasi signifikan antara status gizi dengan prestasi belajar. Siswa stunting memiliki nilai rata-rata 23% lebih rendah dibanding teman sebaya.',
    temuanUtama: [
      '62% siswa stunting di NTT mengalami kesulitan konsentrasi belajar',
      'Siswa stunting absen rata-rata 8 hari lebih banyak per semester',
      'Intervensi gizi selama 6 bulan meningkatkan nilai rata-rata 15%',
    ],
    sumber: 'Jurnal Gizi dan Pangan, Vol. 17 No. 2, 2022',
    sumberAPA: 'Melo, S., & Naisali, Y. (2022). Korelasi status gizi dan prestasi belajar siswa SD di Kabupaten TTU. Jurnal Gizi dan Pangan, 17(2), 112–121.',
  },
  {
    id: 2,
    judul: 'Lonjakan Putus Sekolah Pasca Pandemi di Daerah 3T',
    tag: 'Data Statistik',
    warnaTag: '#1e3a5f',
    lokasi: 'Nasional (fokus daerah 3T)',
    tahun: '2022',
    ringkasan: 'Data Kemendikbud 2022 menunjukkan kenaikan angka putus sekolah sebesar 10.8% pasca pandemi, dengan daerah 3T mengalami kenaikan hampir 3 kali lebih tinggi dibanding rata-rata nasional.',
    temuanUtama: [
      'Daerah 3T: angka putus sekolah naik 28.4% dibanding pra-pandemi',
      'Alasan utama: ekonomi keluarga memburuk (68%) dan sakit (22%)',
      'Pelajar perempuan 1.6x lebih rentan putus sekolah di daerah terdampak',
    ],
    sumber: 'Kemendikbud RI, 2022',
    sumberAPA: 'Kementerian Pendidikan dan Kebudayaan RI. (2022). Laporan angka putus sekolah pasca pandemi COVID-19. Kemendikbud.',
  },
  {
    id: 3,
    judul: 'Krisis Kesehatan Mental Pelajar Indonesia',
    tag: 'Laporan Nasional',
    warnaTag: '#8B5CF6',
    lokasi: 'Nasional',
    tahun: '2022',
    ringkasan: 'I-NAMHS 2022 — survei kesehatan mental remaja terbesar di Indonesia — menemukan bahwa 1 dari 3 remaja usia 10–17 tahun mengalami masalah kesehatan mental, namun hanya 2.6% yang pernah mengakses layanan profesional.',
    temuanUtama: [
      '52.5% remaja memiliki satu atau lebih masalah kesehatan mental',
      'Gangguan kecemasan (cemas berlebihan) paling umum: 3.7 juta kasus',
      'Hanya 2.6% yang mengakses layanan kesehatan mental profesional',
    ],
    sumber: 'I-NAMHS, 2022',
    sumberAPA: 'Indonesia National Adolescent Mental Health Survey. (2022). Key findings from the Indonesia National Adolescent Mental Health Survey. Into The Light Indonesia & UNICEF.',
  },
]
