// File: main.jsx
// Fungsi: Entry point aplikasi React — merender App ke dalam DOM

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/main.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
