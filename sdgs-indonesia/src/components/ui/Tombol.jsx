// File: Tombol.jsx
// Fungsi: Tombol dengan berbagai varian visual.
// Jika ada prop 'ke', render sebagai Link navigasi internal.
// Jika ada prop 'href', render sebagai anchor link eksternal.
// Jika tidak ada keduanya, render sebagai <button>.

import { Link } from 'react-router-dom'

// Mapping varian ke kelas Tailwind
const kelasVarian = {
  utama:    'bg-biru-navy-700 text-white hover:bg-biru-navy-800',
  sekunder: 'bg-sdg3-hijau text-white hover:bg-green-700',
  outline:  'border-2 border-biru-navy-700 text-biru-navy-700 hover:bg-biru-navy-50',
  ghost:    'text-biru-navy-700 hover:bg-permukaan',
}

// Mapping ukuran ke kelas Tailwind
const kelasUkuran = {
  kecil:  'text-sm px-4 py-2 rounded-lg',
  sedang: 'text-sm px-6 py-2.5 rounded-lg',
  besar:  'text-base px-8 py-3 rounded-xl',
}

export default function Tombol({
  varian = 'utama',     // 'utama' | 'sekunder' | 'outline' | 'ghost'
  ukuran = 'sedang',    // 'kecil' | 'sedang' | 'besar'
  children,             // konten tombol (teks, ikon, dll)
  onClick,              // function — handler klik
  ke,                   // string — path navigasi internal (pakai Link)
  href,                 // string — URL eksternal (pakai <a>)
  disabled = false,     // boolean — nonaktifkan tombol
  className = '',       // string — class tambahan
}) {
  // Gabungkan semua class
  const semuaClass = `
    font-medium transition-all duration-200 inline-flex items-center gap-2
    focus:outline-none focus:ring-2 focus:ring-biru-navy-200 focus:ring-offset-2
    ${kelasVarian[varian]}
    ${kelasUkuran[ukuran]}
    ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
    ${className}
  `.trim()

  // Render sebagai Link (navigasi internal)
  if (ke) {
    return (
      <Link to={ke} className={semuaClass}>
        {children}
      </Link>
    )
  }

  // Render sebagai anchor (link eksternal)
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={semuaClass}
      >
        {children}
      </a>
    )
  }

  // Render sebagai button biasa
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={semuaClass}
    >
      {children}
    </button>
  )
}
