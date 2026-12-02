import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BeyondPage from './pages/BeyondPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BeyondPage />
  </StrictMode>,
)
