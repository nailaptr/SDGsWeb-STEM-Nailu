// File: tailwind.config.js
// Fungsi: Mendefinisikan warna, font, dan ukuran khusus untuk proyek ini

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warna utama website - biru navy gelap
        'biru-navy': {
          50:  '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          600: '#2d5282',
          700: '#1e3a5f',   // ← WARNA UTAMA (primary)
          800: '#162d47',
          900: '#0f1e30',
        },
        // Warna SDG 3 - hijau
        'sdg3-hijau': '#4c9f38',
        // Warna SDG 4 - merah
        'sdg4-merah': '#c5192d',
        // Background section selang-seling
        'permukaan': '#F8FAFC',
        // Warna teks sekunder / abu
        'teks-abu':  '#64748b',
      },
      fontFamily: {
        // Font utama seluruh website
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
}
