import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppRedesign from './AppRedesign.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRedesign />
  </StrictMode>,
)
