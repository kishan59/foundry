import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <main className="min-h-screen p-8 font-sans">
      <h1 className="text-2xl font-semibold">Foundry</h1>
      <p className="mt-2 text-neutral-600">Web shell is running.</p>
    </main>
  </StrictMode>,
)