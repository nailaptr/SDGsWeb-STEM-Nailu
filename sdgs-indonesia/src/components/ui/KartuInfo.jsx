// File: KartuInfo.jsx
// Fungsi: Kartu informasi serbaguna yang dipakai di banyak section.
// Bisa diklik (jika ada prop onClick) atau statis.

export default function KartuInfo({
  judul,                        // string — judul kartu
  deskripsi,                    // string — isi deskripsi
  ikon,                         // string — emoji atau karakter
  warnaAksen = '#1e3a5f',      // string — hex color untuk aksen
  tag,                          // string, opsional — label kecil di atas judul
  warnaTag,                     // string, opsional — warna background tag
  onClick,                      // function, opsional — handler klik
  children,                     // opsional — konten tambahan
  className = '',               // string, opsional — class tambahan
}) {
  // Komponen dasar: div biasa, atau div yang bisa diklik
  const Component = onClick ? 'button' : 'div'

  return (
    <Component
      onClick={onClick}
      className={`card-standar p-6 text-left transition-all duration-300
        ${onClick ? 'hover:shadow-md hover:-translate-y-0.5 cursor-pointer' : ''}
        ${className}`}
      // Border kiri berwarna — menggunakan inline style karena warnanya dinamis
      style={{ borderLeft: `4px solid ${warnaAksen}` }}
    >
      {/* Ikon dalam kotak bulat dengan warna aksen transparan */}
      {ikon && (
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-lg"
          style={{ backgroundColor: `${warnaAksen}20` }}
        >
          {ikon}
        </div>
      )}

      {/* Tag — label kecil opsional (misal: "SDG 3", "Prioritas") */}
      {tag && (
        <span
          className="rounded-full px-2 py-0.5 text-xs font-medium mb-3 inline-block text-white"
          style={{ backgroundColor: warnaTag || warnaAksen }}
        >
          {tag}
        </span>
      )}

      {/* Judul kartu */}
      <h3 className="text-base font-semibold text-biru-navy-700 mb-2">
        {judul}
      </h3>

      {/* Deskripsi */}
      <p className="text-sm text-teks-abu leading-relaxed">
        {deskripsi}
      </p>

      {/* Konten tambahan (opsional) */}
      {children}
    </Component>
  )
}
