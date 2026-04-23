// File: App.jsx
// Fungsi: Komponen utama aplikasi yang memanggil router menggunakan RouterProvider

import { RouterProvider } from 'react-router-dom'
import router from './router'

export default function App() {
  return <RouterProvider router={router} />
}
