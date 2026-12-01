import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { initPixel } from '../lib/pixel'
import CaseStudyView from '../pages/CaseStudyView'

initPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CaseStudyView slug="plumbing-electrical-website" />
  </StrictMode>,
)
