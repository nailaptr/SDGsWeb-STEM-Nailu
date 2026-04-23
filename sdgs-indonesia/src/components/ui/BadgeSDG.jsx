// File: BadgeSDG.jsx
// Fungsi: Badge visual untuk menampilkan nomor dan nama SDG.
// Warna mengikuti warna resmi masing-masing SDG.

export default function BadgeSDG({
  nomor,                  // number — 1 sampai 17
  nama,                   // string — nama SDG
  warna,                  // string — hex warna resmi SDG
  ukuran = 'sedang',     // 'kecil' | 'sedang' | 'besar'
}) {
  // Kelas ukuran berdasarkan prop 'ukuran'
  const kelasUkuran = {
    kecil: 'w-10 h-10 rounded-lg',
    sedang: 'px-3 py-2 rounded-lg',
    besar: 'px-4 py-3 rounded-xl',
  }

  return (
    <div
      className={`inline-flex flex-col items-center justify-center text-white ${kelasUkuran[ukuran]}`}
      style={{ backgroundColor: warna }}
    >
      {/* Ukuran kecil: hanya nomor */}
      {ukuran === 'kecil' && (
        <span className="text-lg font-black">{nomor}</span>
      )}

      {/* Ukuran sedang: "SDG {nomor}" + nama */}
      {ukuran === 'sedang' && (
        <>
          <span className="text-xs font-bold leading-tight">SDG {nomor}</span>
          <span className="text-[10px] leading-tight opacity-90">{nama}</span>
        </>
      )}

      {/* Ukuran besar: "SDG {nomor}" lebih besar + nama */}
      {ukuran === 'besar' && (
        <>
          <span className="text-sm font-bold leading-tight">SDG {nomor}</span>
          <span className="text-xs leading-tight opacity-90">{nama}</span>
        </>
      )}
    </div>
  )
}
