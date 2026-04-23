// File: GridSDG.jsx
// Fungsi: Menampilkan 17 SDG dalam grid kotak berwarna.
// Klik salah satu SDG → muncul panel info di bawah grid.
// Terinspirasi dari grid SDG di sustainability.unj.ac.id

import { useState } from 'react'

// Data 17 SDG dengan warna resmi UN
const DATA_SDG = [
  { id: 1,  nama: 'No Poverty',             warna: '#e5243b', isFokus: false,
    deskripsi: 'Mengakhiri kemiskinan dalam segala bentuknya di semua tempat.' },
  { id: 2,  nama: 'Zero Hunger',            warna: '#dda63a', isFokus: false,
    deskripsi: 'Mengakhiri kelaparan, mencapai ketahanan pangan, dan meningkatkan gizi.' },
  { id: 3,  nama: 'Good Health',            warna: '#4c9f38', isFokus: true,
    deskripsi: 'Memastikan kehidupan sehat dan mendorong kesejahteraan semua orang. Langsung berkaitan dengan proyek ini — kesehatan pelajar mempengaruhi kualitas belajar.' },
  { id: 4,  nama: 'Quality Education',      warna: '#c5192d', isFokus: true,
    deskripsi: 'Memastikan pendidikan berkualitas yang inklusif dan merata. Ini adalah fokus utama proyek kami untuk pelajar Indonesia.' },
  { id: 5,  nama: 'Gender Equality',        warna: '#ff3a21', isFokus: false,
    deskripsi: 'Mencapai kesetaraan gender dan memberdayakan semua perempuan dan anak.' },
  { id: 6,  nama: 'Clean Water',            warna: '#26bde2', isFokus: false,
    deskripsi: 'Memastikan ketersediaan dan pengelolaan air bersih yang berkelanjutan.' },
  { id: 7,  nama: 'Clean Energy',           warna: '#fcc30b', isFokus: false,
    deskripsi: 'Memastikan akses energi yang terjangkau, andal, berkelanjutan, dan modern.' },
  { id: 8,  nama: 'Decent Work',            warna: '#a21942', isFokus: false,
    deskripsi: 'Mendorong pertumbuhan ekonomi inklusif dan pekerjaan layak untuk semua.' },
  { id: 9,  nama: 'Innovation',             warna: '#fd6925', isFokus: false,
    deskripsi: 'Membangun infrastruktur tangguh, mendorong industrialisasi dan inovasi.' },
  { id: 10, nama: 'Reduced Inequalities',   warna: '#dd1367', isFokus: false,
    deskripsi: 'Mengurangi ketimpangan di dalam dan antar negara.' },
  { id: 11, nama: 'Sustainable Cities',     warna: '#fd9d24', isFokus: false,
    deskripsi: 'Menjadikan kota inklusif, aman, tangguh, dan berkelanjutan.' },
  { id: 12, nama: 'Responsible Consumption',warna: '#bf8b2e', isFokus: false,
    deskripsi: 'Memastikan pola konsumsi dan produksi yang berkelanjutan.' },
  { id: 13, nama: 'Climate Action',         warna: '#3f7e44', isFokus: false,
    deskripsi: 'Mengambil tindakan segera untuk memerangi perubahan iklim.' },
  { id: 14, nama: 'Life Below Water',       warna: '#0a97d9', isFokus: false,
    deskripsi: 'Melestarikan dan memanfaatkan samudra, laut, dan sumber daya laut.' },
  { id: 15, nama: 'Life on Land',           warna: '#56c02b', isFokus: false,
    deskripsi: 'Melindungi, memulihkan, dan mendorong ekosistem daratan.' },
  { id: 16, nama: 'Peace & Justice',        warna: '#00689d', isFokus: false,
    deskripsi: 'Mendorong masyarakat damai dan inklusif untuk pembangunan berkelanjutan.' },
  { id: 17, nama: 'Partnerships',           warna: '#19486a', isFokus: false,
    deskripsi: 'Memperkuat sarana pelaksanaan dan merevitalisasi kemitraan global.' },
]

export default function GridSDG() {
  // State: SDG yang sedang dipilih (untuk panel expand di bawah grid)
  const [sdgDipilih, setSdgDipilih] = useState(null)

  // Cari data SDG yang sedang dipilih (untuk panel expand)
  const sdgAktif = DATA_SDG.find((sdg) => sdg.id === sdgDipilih)

  return (
    <div>
      {/* ========== GRID 17 SDG ========== */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-9 gap-2 md:gap-3">
        {DATA_SDG.map((sdg) => (
          <div
            key={sdg.id}
            onClick={() =>
              setSdgDipilih(sdg.id === sdgDipilih ? null : sdg.id)
            }
            style={{ backgroundColor: sdg.warna }}
            className={`aspect-square rounded-lg flex flex-col items-center justify-center
              p-1 cursor-pointer transition-all duration-200 relative
              hover:scale-105 hover:shadow-lg hover:z-10
              ${sdg.isFokus ? 'ring-2 ring-white ring-offset-2' : ''}
              ${sdgDipilih === sdg.id ? 'scale-105 shadow-lg z-10' : ''}`}
          >
            {/* Badge bintang di pojok kanan atas — hanya untuk SDG fokus */}
            {sdg.isFokus && (
              <span className="absolute top-1 right-1 bg-white/25 text-white text-[7px] px-1 py-0.5 rounded font-bold">
                ★
              </span>
            )}

            {/* Nomor SDG */}
            <span className="text-xl md:text-2xl font-black text-white leading-none">
              {sdg.id}
            </span>

            {/* Nama SDG (disingkat agar muat) */}
            <span className="text-[8px] md:text-[9px] font-medium text-white/90 text-center leading-tight mt-1 px-1 line-clamp-2">
              {sdg.nama}
            </span>
          </div>
        ))}
      </div>

      {/* ========== PANEL EXPAND — Info SDG yang dipilih ========== */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: sdgAktif ? '300px' : '0px',
          opacity: sdgAktif ? 1 : 0,
        }}
      >
        {sdgAktif && (
          <div className="mt-4 bg-white border border-gray-200 rounded-xl p-5 md:p-6">
            <div className="flex items-start gap-4">

              {/* Kotak warna kecil dengan nomor SDG */}
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-black text-white flex-shrink-0"
                style={{ backgroundColor: sdgAktif.warna }}
              >
                {sdgAktif.id}
              </div>

              {/* Info SDG */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-biru-navy-700 text-lg">
                      SDG {sdgAktif.id}: {sdgAktif.nama}
                    </h4>
                    <p className="text-sm text-teks-abu mt-1 leading-relaxed">
                      {sdgAktif.deskripsi}
                    </p>

                    {/* Badge fokus — hanya muncul di SDG 3 dan 4 */}
                    {sdgAktif.isFokus && (
                      <span className="bg-biru-navy-50 text-biru-navy-700 text-xs px-3 py-1 rounded-full inline-block mt-2 font-medium">
                        🎯 Fokus Proyek Ini
                      </span>
                    )}
                  </div>

                  {/* Tombol tutup panel */}
                  <button
                    onClick={() => setSdgDipilih(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors text-xl ml-4 flex-shrink-0"
                  >
                    ×
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  )
}
