// File: Footer.jsx
// Fungsi: Footer website dengan info proyek, navigasi cepat, dan referensi

import { Link } from 'react-router-dom'

// Daftar link navigasi footer (sama dengan Navbar, terpusat agar konsisten)
const daftarHalaman = [
  { nama: 'Beranda', path: '/' },
  { nama: 'Empati', path: '/empathy' },
  { nama: 'Ideasi', path: '/ideation' },
  { nama: 'Prototipe', path: '/prototype' },
  { nama: 'Pengujian', path: '/testing' },
  { nama: 'Refleksi', path: '/reflection' },
]

// Daftar sumber referensi utama
const daftarReferensi = [
  {
    nama: 'UN SDGs Official',
    url: 'https://sdgs.un.org',
    tampilan: 'sdgs.un.org',
  },
  {
    nama: 'UNJ SDGs Center',
    url: 'https://sustainability.unj.ac.id',
    tampilan: 'sustainability.unj.ac.id',
  },
  {
    nama: 'Badan Pusat Statistik',
    url: 'https://bps.go.id',
    tampilan: 'bps.go.id',
  },
]

export default function Footer() {
  return (
    <footer className="bg-biru-navy-900 pt-12 pb-6">
      <div className="container-standar">

        {/* ========== 3 KOLOM UTAMA ========== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* --- Kolom 1: Identitas Proyek --- */}
          <div>
            {/* Logo footer */}
            <div className="flex items-center">
              <div className="bg-white/10 rounded-lg p-2">
                <span className="text-lg">🌱</span>
              </div>
              <span className="font-bold text-white text-lg ml-3">
                SDGs Indonesia
              </span>
            </div>
            {/* Tagline */}
            <p className="text-sm text-white/60 mt-3 max-w-xs leading-relaxed">
              Mewujudkan pelajar Indonesia yang sehat dan berdaya melalui
              integrasi SDG 4 × SDG 3
            </p>
            {/* Badge SDG */}
            <div className="mt-4 flex gap-2">
              <span className="bg-sdg4-merah px-2 py-1 rounded text-xs text-white font-bold">
                SDG 4
              </span>
              <span className="bg-sdg3-hijau px-2 py-1 rounded text-xs text-white font-bold">
                SDG 3
              </span>
            </div>
          </div>

          {/* --- Kolom 2: Navigasi Cepat --- */}
          <div>
            <h4 className="uppercase text-xs font-semibold tracking-widest text-white/40 mb-4">
              Halaman
            </h4>
            <nav className="flex flex-col">
              {daftarHalaman.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-white/70 hover:text-white transition-colors py-1"
                >
                  {item.nama}
                </Link>
              ))}
            </nav>
          </div>

          {/* --- Kolom 3: Referensi Utama --- */}
          <div>
            <h4 className="uppercase text-xs font-semibold tracking-widest text-white/40 mb-4">
              Referensi
            </h4>
            <div className="flex flex-col gap-3">
              {daftarReferensi.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-sm">🔗</span>
                    <div>
                      <p className="text-sm text-white/70 group-hover:text-white transition-colors">
                        {ref.nama}
                      </p>
                      <p className="text-xs text-white/40">{ref.tampilan}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ========== BAGIAN BAWAH ========== */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/40">
            © 2026 Project SDGs Nailu
          </p>
          <p className="text-xs text-white/40">
            Dibuat untuk keperluan pembelajaran STEM
          </p>
        </div>
      </div>
    </footer>
  )
}
