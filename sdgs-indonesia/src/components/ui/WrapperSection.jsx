// File: WrapperSection.jsx
// Fungsi: Pembungkus standar untuk setiap section di halaman.
// Memastikan padding, container, dan judul konsisten di seluruh website.

export default function WrapperSection({
  judul,              // string — judul section
  subjudul,           // string, opsional — deskripsi di bawah judul
  eyebrow,            // string, opsional — label kecil di atas judul
  altBackground = false, // boolean — jika true: bg abu terang
  id,                 // string, opsional — untuk anchor link
  children,           // konten section
}) {
  return (
    <section
      id={id}
      className={altBackground ? 'bg-permukaan' : 'bg-white'}
    >
      <div className="container-standar section-padding">

        {/* Header section: eyebrow + judul + garis aksen + subjudul */}
        {judul && (
          <div className="mb-10 md:mb-14">
            {/* Eyebrow — label kecil di atas judul */}
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-widest text-teks-abu mb-2">
                {eyebrow}
              </p>
            )}

            {/* Judul section */}
            <h2 className="text-2xl md:text-3xl font-bold text-biru-navy-700">
              {judul}
            </h2>

            {/* Garis aksen pendek di bawah judul */}
            <span className="garis-aksen" />

            {/* Subjudul — deskripsi singkat */}
            {subjudul && (
              <p className="text-base text-teks-abu max-w-2xl leading-relaxed">
                {subjudul}
              </p>
            )}
          </div>
        )}

        {/* Konten section */}
        {children}
      </div>
    </section>
  )
}
