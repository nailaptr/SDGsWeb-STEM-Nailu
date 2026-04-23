// File: Home.jsx
// Fungsi: Halaman pertama yang dikunjungi pengguna.
//         Berisi overview SDGs, statistik Indonesia, dan navigasi ke seluruh isi website.

import { WrapperSection, KartuStatistik, KartuInfo, Tombol } from '../components/ui'
import HeroUtama from '../components/sections/HeroUtama'
import GridSDG from '../components/sections/GridSDG'
import { DATA_STATISTIK } from '../data/dataStatistik'
import useAnimasiScroll from '../hooks/useAnimasiScroll'

export default function Home() {
  // Ref animasi scroll — delay bertambah per section agar muncul berurutan
  const refSection1 = useAnimasiScroll(0)
  const refSection2 = useAnimasiScroll(100)
  const refSection3 = useAnimasiScroll(200)
  const refSection4 = useAnimasiScroll(300)
  const refSection5 = useAnimasiScroll(400)

  return (
    <>
      {/* SECTION: Hero Utama */}
      <HeroUtama />

      {/* SECTION: 17 SDG Grid */}
      <div ref={refSection1} className="animasi-scroll">
        <WrapperSection
          judul="17 Tujuan Pembangunan Berkelanjutan"
          eyebrow="SDGs Overview"
          altBackground={true}
          subjudul="Program pembangunan global PBB yang diadopsi Indonesia. Klik salah satu SDG untuk melihat keterangan singkatnya."
        >
          <GridSDG />
        </WrapperSection>
      </div>

      {/* SECTION: Fakta & Data */}
      <div ref={refSection2} className="animasi-scroll">
        <WrapperSection
          judul="Fakta & Data Kondisi Indonesia"
          eyebrow="Mengapa Ini Penting"
          subjudul="Data terkini yang menunjukkan urgensi masalah pendidikan dan kesehatan pelajar Indonesia"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {DATA_STATISTIK.map((item) => (
              <KartuStatistik
                key={item.id}
                angka={item.angka}
                label={item.label}
                sumber={item.sumber}
                warnaAksen={item.warnaAksen}
              />
            ))}
          </div>
          <p className="text-center text-xs text-teks-abu italic mt-6">
            Data bersumber dari: BPS, Kemenkes RI, UNICEF Indonesia, Kemendikbud, I-NAMHS (2022–2023)
          </p>
        </WrapperSection>
      </div>

      {/* SECTION: Keterkaitan SDG 4 dan SDG 3 */}
      <div ref={refSection3} className="animasi-scroll">
        <WrapperSection
          judul="Keterkaitan SDG 4 dan SDG 3"
          eyebrow="Koneksi Antar Goals"
          altBackground={true}
          subjudul="Dua SDGs yang saling mempengaruhi — pelajar sehat belajar lebih baik, pelajar berpendidikan lebih memahami pentingnya kesehatan"
        >
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {/* Kartu SDG 4 */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="bg-sdg4-merah p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">SDG 4</p>
                <p className="text-xl font-black mt-1">Quality Education</p>
              </div>
              <div className="bg-white p-5 space-y-3">
                {['Akses pendidikan merata untuk semua', 'Kualitas belajar yang terstandar', 'Fasilitas sekolah yang memadai'].map((t) => (
                  <p key={t} className="text-sm text-teks-abu flex items-start gap-2">
                    <span className="text-sdg3-hijau flex-shrink-0">✅</span> {t}
                  </p>
                ))}
              </div>
            </div>

            {/* Konektor visual tengah */}
            <div className="flex flex-col items-center justify-center text-center gap-4 py-6">
              <span className="text-4xl text-gray-300">⟷</span>
              <span className="font-bold text-biru-navy-700">Saling Mempengaruhi</span>
              {['Sehat → Fokus Belajar', 'Sekolah → Literasi Kesehatan', 'Gizi Baik → Prestasi Meningkat'].map((t) => (
                <span key={t} className="bg-biru-navy-50 text-biru-navy-700 text-xs rounded-full px-3 py-1.5 font-medium">
                  {t}
                </span>
              ))}
            </div>

            {/* Kartu SDG 3 */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="bg-sdg3-hijau p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider opacity-80">SDG 3</p>
                <p className="text-xl font-black mt-1">Good Health</p>
              </div>
              <div className="bg-white p-5 space-y-3">
                {['Kesehatan fisik dan mental pelajar', 'Akses layanan kesehatan sekolah', 'Gizi dan tumbuh kembang optimal'].map((t) => (
                  <p key={t} className="text-sm text-teks-abu flex items-start gap-2">
                    <span className="text-sdg3-hijau flex-shrink-0">✅</span> {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </WrapperSection>
      </div>

      {/* SECTION: Target SDG 4 Fokus */}
      <div ref={refSection4} className="animasi-scroll">
        <WrapperSection
          judul="Target SDG 4 yang Kami Pilih"
          eyebrow="Fokus Proyek"
          subjudul="Dari 10 target SDG 4, proyek ini berfokus pada 3 target yang paling relevan dengan kondisi pelajar Indonesia"
        >
          <div className="grid md:grid-cols-3 gap-6">
            <KartuInfo judul="Target 4.1" ikon="📚" warnaAksen="#c5192d"
              deskripsi="Pada 2030, memastikan semua anak menyelesaikan pendidikan dasar dan menengah yang bebas biaya, setara, dan berkualitas — menghasilkan output belajar yang relevan." />
            <KartuInfo judul="Target 4.2" ikon="🌱" warnaAksen="#e8731a"
              deskripsi="Memastikan semua anak memiliki akses ke pengembangan anak usia dini yang berkualitas — kesiapan memasuki pendidikan dasar." />
            <KartuInfo judul="Target 4.a" ikon="🏫" warnaAksen="#8B5CF6"
              deskripsi="Membangun dan meningkatkan fasilitas pendidikan inklusif dan efektif — termasuk fasilitas kesehatan dan air bersih di sekolah." />
          </div>
        </WrapperSection>
      </div>

      {/* SECTION: CTA — Mulai Jelajahi */}
      <div ref={refSection5} className="animasi-scroll">
        <WrapperSection altBackground={true}>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-biru-navy-700 mb-4">
              Pelajari Permasalahannya, Temukan Solusinya
            </h2>
            <p className="text-teks-abu mb-8">
              Dari analisis empati mendalam hingga solusi final terukur
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Tombol varian="utama" ke="/empathy">Lihat Analisis Empati →</Tombol>
              <Tombol varian="outline" ke="/ideation">Lihat Ideasi</Tombol>
            </div>
          </div>
        </WrapperSection>
      </div>
    </>
  )
}
