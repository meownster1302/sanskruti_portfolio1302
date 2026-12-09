import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// `vite build --mode preview` targets a sandboxed preview frame that can't use
// real URL paths, so it routes in memory. Production (Netlify, GitHub Pages) uses
// real URLs, under the build's base path (/ on Netlify, /<repo>/ on GitHub Pages).
const Router = import.meta.env.MODE === 'preview' ? MemoryRouter : BrowserRouter
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router basename={basename}>
      <App />
    </Router>
  </StrictMode>,
)
