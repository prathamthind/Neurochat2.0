import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

if (import.meta.env.DEV) {
  console.log('API Key defined:', !!import.meta.env.VITE_GROK_API_KEY);
  console.log('Environment variables:', import.meta.env);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
