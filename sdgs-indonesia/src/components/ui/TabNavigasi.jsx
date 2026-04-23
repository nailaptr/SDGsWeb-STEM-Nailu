// File: TabNavigasi.jsx
// Fungsi: Navigasi tab untuk menampilkan konten berbeda tanpa pindah halaman.
// Dipakai di halaman Empathy untuk navigasi 4W1H.

export default function TabNavigasi({
  tab,          // array of { id, label, ikon (opsional) }
  tabAktif,     // string — id tab yang aktif
  onGantiTab,   // function — dipanggil saat tab diklik, menerima id tab
}) {
  return (
    <div className="flex gap-1 bg-permukaan p-1 rounded-xl border border-gray-200 overflow-x-auto">
      {tab.map((item) => {
        const aktif = item.id === tabAktif

        return (
          <button
            key={item.id}
            onClick={() => onGantiTab(item.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap flex items-center gap-2
              ${aktif
                ? 'bg-white text-biru-navy-700 font-semibold shadow-sm'
                : 'text-teks-abu hover:text-biru-navy-700'
              }`}
          >
            {/* Ikon tab (opsional) */}
            {item.ikon && <span>{item.ikon}</span>}
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
