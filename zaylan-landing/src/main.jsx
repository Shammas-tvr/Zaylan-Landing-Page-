// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Figtree is bundled locally for fast, consistent typography without external font requests.
import '@fontsource-variable/figtree/index.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
