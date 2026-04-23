// File: vite.config.js
// Fungsi: Konfigurasi Vite — mengaktifkan plugin React dan Tailwind CSS v4

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
