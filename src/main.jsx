import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import './index.css'
import App from './App.jsx'

const akar = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hasil build sudah berisi HTML (prerender), jadi cukup dihidupkan.
if (akar.firstElementChild) hydrateRoot(akar, app)
else createRoot(akar).render(app)
