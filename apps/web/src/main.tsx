import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <main className="min-h-screen bg-canvas p-8 text-ink">
      <section className="mx-auto max-w-xl rounded-lg border border-border bg-surface p-6">
        <span className="inline-block rounded-sm bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">
          tokens.css active
        </span>
        <h1 className="mt-3 text-2xl font-semibold">Foundry</h1>
        <p className="mt-2 text-ink-muted">
          Web shell is running with Tailwind v4 semantic design tokens.
        </p>
      </section>
    </main>
  </StrictMode>,
) 