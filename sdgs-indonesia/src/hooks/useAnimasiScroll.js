// File: useAnimasiScroll.js
// Fungsi: Hook untuk mendeteksi apakah elemen sudah terlihat di layar
//         Digunakan untuk animasi fade-in saat scroll

import { useEffect, useRef } from 'react'

export default function useAnimasiScroll(delay = 0) {
  // ref = penunjuk ke elemen HTML yang ingin dianimasikan
  const ref = useRef(null)

  useEffect(() => {
    // IntersectionObserver = API browser untuk deteksi elemen masuk viewport
    const pengamat = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Elemen masuk layar → tambahkan class 'terlihat' setelah delay
            setTimeout(() => {
              entry.target.classList.add('terlihat')
            }, delay)
            // Berhenti mengamati setelah animasi dijalankan
            pengamat.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    if (ref.current) {
      pengamat.observe(ref.current)
    }

    // Cleanup saat komponen dihapus dari DOM
    return () => pengamat.disconnect()
  }, [delay])

  return ref
}
