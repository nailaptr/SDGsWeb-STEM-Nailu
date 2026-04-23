// File: router/index.jsx
// Fungsi: Konfigurasi routing aplikasi menggunakan React Router v6 (createBrowserRouter)
//         Semua halaman di-lazy load dan dibungkus oleh Layout

import { lazy, Suspense } from 'react'
import { createBrowserRouter, Outlet } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import ScrollKeAtas from '../components/layout/ScrollKeAtas'

// Lazy loading: halaman hanya dimuat saat diakses (hemat bandwidth)
const Home = lazy(() => import('../pages/Home'))
const Empathy = lazy(() => import('../pages/Empathy'))
const Ideation = lazy(() => import('../pages/Ideation'))
const Prototype = lazy(() => import('../pages/Prototype'))
const Testing = lazy(() => import('../pages/Testing'))
const Reflection = lazy(() => import('../pages/Reflection'))

// Komponen pembungkus: Layout + ScrollKeAtas + Suspense
// Outlet = tempat halaman anak dirender oleh React Router
function TataLetakUtama() {
  return (
    <Layout>
      <ScrollKeAtas />
      <Suspense
        fallback={
          <div className="flex items-center justify-center py-32">
            <p className="text-teks-abu text-sm">Memuat halaman...</p>
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </Layout>
  )
}

// Daftar semua route yang tersedia di aplikasi
const router = createBrowserRouter([
  {
    // Route induk: semua halaman dibungkus TataLetakUtama
    element: <TataLetakUtama />,
    children: [
      { path: '/',           element: <Home /> },
      { path: '/empathy',    element: <Empathy /> },
      { path: '/ideation',   element: <Ideation /> },
      { path: '/prototype',  element: <Prototype /> },
      { path: '/testing',    element: <Testing /> },
      { path: '/reflection', element: <Reflection /> },
    ],
  },
])

export default router
