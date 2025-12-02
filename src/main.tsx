import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './old-version/App-V0.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
