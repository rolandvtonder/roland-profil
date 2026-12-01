import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { initPixel } from '../lib/pixel'
import ServicePageView from '../pages/ServicePageView'

initPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ServicePageView slug="trades-and-services" kind="industry" />
  </StrictMode>,
)
