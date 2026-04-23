// File: KartuStatistik.jsx
// Fungsi: Menampilkan satu data statistik penting.
// Angka besar di atas, label di bawah, sumber di paling bawah.
// Terinspirasi dari tampilan statistik di sustainability.unj.ac.id

export default function KartuStatistik({
  angka,          // string — misal "54 Juta", "24.4%"
  label,          // string — deskripsi angka
  sumber,         // string — nama sumber data
  warnaAksen,     // string — hex color untuk warna angka
}) {
  return (
    <div className="card-standar p-6 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
      {/* Angka statistik — besar dan mencolok */}
      <p
        className="text-4xl md:text-5xl font-black leading-none"
        style={{ color: warnaAksen }}
      >
        {angka}
      </p>

      {/* Label — penjelasan singkat angka */}
      <p className="text-sm md:text-base font-medium text-biru-navy-700 mt-3">
        {label}
      </p>

      {/* Pemisah + sumber data */}
      <div className="border-t border-gray-100 mt-4 pt-3">
        <p className="text-xs text-teks-abu italic">
          {sumber}
        </p>
      </div>
    </div>
  )
}
