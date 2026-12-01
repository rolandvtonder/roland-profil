import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { initPixel } from '../lib/pixel'
import TestimonialPage from '../pages/TestimonialPage'

initPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TestimonialPage />
  </StrictMode>,
)
