import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// HashRouter keeps the route after a "#" (e.g. .../personal-portfolio/#/projects).
// GitHub Pages only serves real files, so a normal router would show a 404
// if someone refreshed on /projects. With HashRouter, refresh always works.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
