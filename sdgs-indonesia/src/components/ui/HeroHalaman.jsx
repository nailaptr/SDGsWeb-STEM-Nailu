// File: HeroHalaman.jsx
// Fungsi: Header standar untuk halaman selain Home.
// Menampilkan breadcrumb, judul, dan deskripsi halaman.
// Terinspirasi dari header halaman /overview di sustainability.unj.ac.id

import { Link } from 'react-router-dom'

export default function HeroHalaman({
  judul,       // string — judul halaman
  subjudul,    // string — deskripsi halaman
  breadcrumb,  // array of { label, ke } — 'ke' opsional untuk link
}) {
  return (
    <section className="bg-permukaan border-b border-gray-200">
      <div className="container-standar py-12 md:py-16">

        {/* Breadcrumb — jejak navigasi */}
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-teks-abu mb-4">
            {breadcrumb.map((item, index) => {
              // Apakah ini item terakhir?
              const adalahTerakhir = index === breadcrumb.length - 1

              return (
                <span key={index} className="flex items-center gap-2">
                  {/* Separator "/" — tidak ditampilkan di item pertama */}
                  {index > 0 && (
                    <span className="text-gray-300">/</span>
                  )}

                  {/* Item terakhir: teks biasa (bukan link) */}
                  {adalahTerakhir ? (
                    <span className="text-biru-navy-700 font-medium">
                      {item.label}
                    </span>
                  ) : (
                    // Item lainnya: link yang bisa diklik
                    <Link
                      to={item.ke || '/'}
                      className="hover:text-biru-navy-700 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </span>
              )
            })}
          </nav>
        )}

        {/* Judul halaman */}
        <h1 className="text-3xl md:text-4xl font-bold text-biru-navy-700 mb-3">
          {judul}
        </h1>

        {/* Subjudul — deskripsi singkat halaman */}
        {subjudul && (
          <p className="text-base md:text-lg text-teks-abu max-w-2xl leading-relaxed">
            {subjudul}
          </p>
        )}
      </div>
    </section>
  )
}
