import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/young-serif/400.css'
import '@fontsource/atkinson-hyperlegible-next/400.css'
import '@fontsource/atkinson-hyperlegible-next/700.css'
import './index.css'
import App from './App.jsx'

const wurzel = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Vorgerenderte Seiten (scripts/prerender.mjs) übernehmen, alle anderen (SPA-Fallback) neu aufbauen
if (wurzel.hasChildNodes()) hydrateRoot(wurzel, app)
else createRoot(wurzel).render(app)
