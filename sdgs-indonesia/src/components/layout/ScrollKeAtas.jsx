// File: ScrollKeAtas.jsx
// Fungsi: Otomatis scroll ke atas setiap kali pindah halaman
//         Mencegah halaman baru muncul di posisi scroll bawah

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollKeAtas() {
  const lokasi = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [lokasi.pathname])

  // Komponen ini tidak merender apapun ke layar
  return null
}
