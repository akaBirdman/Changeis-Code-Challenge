import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

createRoot(document.getElementById('faker_table')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
