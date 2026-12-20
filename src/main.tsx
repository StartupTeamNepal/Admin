import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {
  preconnectImageOrigins,
  registerMenuImageServiceWorker,
} from './features/Menu/utils/imageOptimization'

registerMenuImageServiceWorker()
preconnectImageOrigins([import.meta.env.VITE_API_URL])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
