import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { initPixel } from '../lib/pixel'
import SectionPageView from '../pages/SectionPageView'

initPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SectionPageView slug="how-it-works" />
  </StrictMode>,
)
