// File: HeroUtama.jsx
// Fungsi: Section pertama yang dilihat pengunjung di halaman Home.
// Menampilkan judul proyek, deskripsi, badge SDG, tombol CTA, dan 4 statistik utama.
// Bergaya clean seperti hero section sustainability.unj.ac.id

import { BadgeSDG, KartuStatistik, Tombol } from '../ui'

export default function HeroUtama() {
  return (
    <section className="bg-permukaan border-b border-gray-200">
      <div className="container-standar pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ========== KOLOM KIRI — Teks ========== */}
          <div>

            {/* ① Eyebrow — label kecil di atas judul */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-sdg4-merah inline-block" />
              <span className="text-xs font-semibold uppercase tracking-widest text-sdg4-merah">
                Proyek STEM · SDGs Indonesia
              </span>
            </div>

            {/* ② Judul H1 — kata kunci diberi warna SDG */}
            <h1 className="text-4xl md:text-5xl font-black text-biru-navy-700 leading-tight mt-2 mb-6">
              Pendidikan{' '}
              <span className="text-sdg4-merah">Berkualitas</span>
              <br />
              untuk Indonesia{' '}
              <span className="text-sdg3-hijau">Sehat</span>
            </h1>

            {/* ③ Deskripsi proyek */}
            <p className="text-base md:text-lg text-teks-abu leading-relaxed max-w-lg mb-6">
              Mewujudkan pelajar Indonesia yang sehat, cerdas, dan berdaya
              melalui integrasi SDG 4 (Quality Education) dan
              SDG 3 (Good Health and Well-being)
            </p>

            {/* ④ Badge SDG */}
            <div className="flex gap-3 flex-wrap mb-8">
              <BadgeSDG nomor={4} nama="Quality Education" warna="#c5192d" ukuran="sedang" />
              <BadgeSDG nomor={3} nama="Good Health" warna="#4c9f38" ukuran="sedang" />
            </div>

            {/* ⑤ Tombol CTA */}
            <div className="flex gap-3 flex-wrap">
              <Tombol varian="utama" ke="/empathy">
                Jelajahi Masalah →
              </Tombol>
              <Tombol varian="outline" ke="/testing">
                Lihat Solusi
              </Tombol>
            </div>
          </div>

          {/* ========== KOLOM KANAN — 4 Statistik ========== */}
          <div className="grid grid-cols-2 gap-4">
            <KartuStatistik
              angka="54 Juta"
              label="Pelajar Indonesia"
              sumber="BPS, 2023"
              warnaAksen="#c5192d"
            />
            <KartuStatistik
              angka="24.4%"
              label="Prevalensi Stunting"
              sumber="Kemenkes, 2022"
              warnaAksen="#4c9f38"
            />
            <KartuStatistik
              angka="31.8%"
              label="Sekolah Tanpa Internet"
              sumber="Kemendikbud, 2023"
              warnaAksen="#1e3a5f"
            />
            <KartuStatistik
              angka="2.6 Juta"
              label="Anak Putus Sekolah"
              sumber="UNICEF, 2023"
              warnaAksen="#F59E0B"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
