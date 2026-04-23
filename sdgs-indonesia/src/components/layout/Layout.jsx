// File: Layout.jsx
// Fungsi: Membungkus setiap halaman dengan Navbar dan Footer
//         Semua halaman otomatis punya navigasi yang sama

import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* flex-1 agar main mengisi sisa ruang, mendorong Footer ke bawah */}
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
