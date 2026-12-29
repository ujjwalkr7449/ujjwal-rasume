import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App, { AboutPage, ProjectPage } from './App.jsx'
import { projectFromPath } from './projects.js'

const project = projectFromPath(window.location.pathname)
const isAboutPage = /^\/about\/?$/.test(window.location.pathname)
const content = (
  <StrictMode>
    {project ? <ProjectPage project={project} /> : isAboutPage ? <AboutPage /> : <App />}
  </StrictMode>
)

const root = document.getElementById('root')
if (root.hasChildNodes()) hydrateRoot(root, content)
else createRoot(root).render(content)
