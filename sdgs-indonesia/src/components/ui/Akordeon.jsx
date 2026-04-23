// File: Akordeon.jsx
// Fungsi: Komponen collapsible untuk menampilkan konten tersembunyi.
// Dipakai di beberapa halaman untuk menghemat ruang.

import { useState } from 'react'

export default function Akordeon({
  items,                       // array of { id, judul, ikon, konten: string | JSX }
  izinkanBeberapa = false,    // boolean — jika false hanya 1 item terbuka
}) {
  // State: menyimpan ID item yang sedang terbuka
  // Jika izinkanBeberapa=true: array of IDs, jika false: satu ID atau null
  const [terbuka, setTerbuka] = useState(izinkanBeberapa ? [] : null)

  // Cek apakah item tertentu sedang terbuka
  const apakahTerbuka = (id) => {
    if (izinkanBeberapa) {
      return terbuka.includes(id)
    }
    return terbuka === id
  }

  // Toggle buka/tutup item
  const toggleItem = (id) => {
    if (izinkanBeberapa) {
      // Mode beberapa: tambah/hapus dari array
      setTerbuka((prev) =>
        prev.includes(id)
          ? prev.filter((item) => item !== id)
          : [...prev, id]
      )
    } else {
      // Mode tunggal: toggle atau tutup
      setTerbuka((prev) => (prev === id ? null : id))
    }
  }

  return (
    <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
      {items.map((item) => {
        const sedangTerbuka = apakahTerbuka(item.id)

        return (
          <div key={item.id}>
            {/* Header — tombol untuk buka/tutup */}
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between p-4 md:p-5 bg-white hover:bg-permukaan transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center">
                {/* Ikon kiri (opsional) */}
                {item.ikon && (
                  <span className="text-xl mr-3 flex-shrink-0">{item.ikon}</span>
                )}
                {/* Judul item */}
                <span className="text-sm md:text-base font-medium text-biru-navy-700">
                  {item.judul}
                </span>
              </div>

              {/* Chevron kanan — rotasi saat terbuka */}
              <span
                className={`text-teks-abu transition-transform duration-300 flex-shrink-0 ml-4 ${
                  sedangTerbuka ? 'rotate-180' : ''
                }`}
              >
                ▾
              </span>
            </button>

            {/* Panel konten — animasi max-height */}
            <div
              className="overflow-hidden transition-all duration-400 ease-in-out"
              style={{
                maxHeight: sedangTerbuka ? '1000px' : '0px',
              }}
            >
              <div className="px-5 pb-5 pt-2">
                {/* Konten bisa berupa string atau JSX */}
                {typeof item.konten === 'string' ? (
                  <p className="text-sm text-teks-abu leading-relaxed">
                    {item.konten}
                  </p>
                ) : (
                  item.konten
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
