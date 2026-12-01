import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { initPixel } from './lib/pixel'
import './index.css'
import App from './App.tsx'

initPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
