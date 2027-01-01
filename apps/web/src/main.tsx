import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Badge } from './components/ui/Badge'
import { Button } from './components/ui/Button'
import { Card } from './components/ui/Card'
import './index.css'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <main className="min-h-screen bg-canvas p-8 text-ink">
      <Card className="mx-auto max-w-xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent" mono>
            tokens.css active
          </Badge>
          <Badge tone="neutral">Neutral</Badge>
          <Badge tone="success">Indexed</Badge>
          <Badge tone="warning">Table scan</Badge>
          <Badge tone="danger">Timeout</Badge>
        </div>

        <h1 className="mt-3 text-2xl font-semibold">Foundry</h1>
        <p className="mt-2 text-ink-muted">
          Base UI primitives verified with Tailwind v4 semantic design tokens.
        </p>

        <Card variant="subtle" padding="sm" className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Run experiment</Button>
            <Button variant="secondary">Inspect plan</Button>
            <Button variant="ghost">Reset</Button>
            <Button variant="danger">Clear data</Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm" variant="primary">
              Small primary
            </Button>
            <Button size="sm" variant="secondary" disabled>
              Disabled
            </Button>
          </div>
        </Card>
      </Card>
    </main>
  </StrictMode>,
)