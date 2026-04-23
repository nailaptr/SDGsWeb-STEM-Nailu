// File: Navbar.jsx
// Fungsi: Navigasi utama website, sticky di atas,
//         responsive dengan hamburger menu di mobile

import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

// Daftar semua link navigasi (dipisahkan agar mudah ditambah/diubah)
const daftarNavigasi = [
  { nama: 'Beranda',   path: '/' },
  { nama: 'Empati',    path: '/empathy' },
  { nama: 'Ideasi',    path: '/ideation' },
  { nama: 'Prototipe', path: '/prototype' },
  { nama: 'Pengujian', path: '/testing' },
  { nama: 'Refleksi',  path: '/reflection' },
]

export default function Navbar() {
  // State: apakah menu mobile sedang terbuka
  const [menuTerbuka, setMenuTerbuka] = useState(false)
  // State: apakah halaman sudah di-scroll (untuk efek shadow)
  const [sudahScroll, setSudahScroll] = useState(false)

  // Deteksi scroll untuk menambah shadow saat user scroll ke bawah
  useEffect(() => {
    const handleScroll = () => {
      setSudahScroll(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    // Cleanup: hapus listener saat komponen dihapus dari DOM
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Style untuk NavLink aktif vs tidak aktif
  const styleNavLink = ({ isActive }) =>
    isActive
      ? 'px-3 py-2 text-sm font-semibold text-biru-navy-700 bg-permukaan rounded-lg transition-colors duration-200'
      : 'px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-permukaan hover:text-biru-navy-700 transition-colors duration-200'

  // Style untuk NavLink aktif di mobile
  const styleNavMobile = ({ isActive }) =>
    isActive
      ? 'block px-6 py-3.5 text-sm font-semibold text-biru-navy-700 bg-permukaan border-b border-gray-50 transition-colors'
      : 'block px-6 py-3.5 text-sm text-gray-600 border-b border-gray-50 hover:bg-permukaan transition-colors'

  return (
    <nav
      className={`sticky top-0 z-50 bg-white border-b border-gray-200 transition-shadow duration-300 ${
        sudahScroll ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="container-standar">
        <div className="flex items-center justify-between h-16">

          {/* ========== LOGO (sisi kiri) ========== */}
          <Link to="/" className="flex items-center">
            <div className="bg-biru-navy-700 rounded-lg p-1.5">
              <span className="text-white text-lg">🌱</span>
            </div>
            <span className="ml-2 font-bold text-biru-navy-700">
              SDGs Indonesia
            </span>
          </Link>

          {/* ========== NAVIGASI DESKTOP (tersembunyi di mobile) ========== */}
          <div className="hidden md:flex items-center gap-1">
            {daftarNavigasi.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={styleNavLink}
              >
                {item.nama}
              </NavLink>
            ))}
          </div>

          {/* ========== TOMBOL HAMBURGER (muncul di mobile) ========== */}
          <button
            className="md:hidden flex flex-col gap-1 p-2"
            onClick={() => setMenuTerbuka(!menuTerbuka)}
            aria-label="Toggle menu navigasi"
          >
            {/* Tiga garis hamburger dengan animasi transformasi */}
            <div
              className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                menuTerbuka ? 'rotate-45 translate-y-1.5' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                menuTerbuka ? 'opacity-0' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                menuTerbuka ? '-rotate-45 -translate-y-1.5' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* ========== MOBILE MENU (dropdown) ========== */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuTerbuka ? 'max-h-96 border-b border-gray-200 shadow-lg' : 'max-h-0'
        }`}
      >
        {daftarNavigasi.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={styleNavMobile}
            onClick={() => setMenuTerbuka(false)}
          >
            {item.nama}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
