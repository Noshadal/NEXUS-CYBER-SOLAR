import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // CRITICAL: Yeh line check karen, iska hona lazmi hai!
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
