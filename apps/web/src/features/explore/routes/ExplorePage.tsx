import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { CORE_DOMAINS } from '../data/domains'

export function ExplorePage() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <Badge tone="accent" mono>
          10 core domains
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Knowledge Explorer
        </h1>
        <p className="max-w-2xl text-sm text-ink-muted">
          Core computer science and software engineering domains in Foundry.
          Each domain connects concepts, interactive experiments, and real-world
          systems.
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {CORE_DOMAINS.map((domain) => {
          const isActiveSlice = domain.status === 'active-slice'

          return (
            <li key={domain.id}>
              <Card className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="neutral" mono>
                      {String(domain.order).padStart(2, '0')}
                    </Badge>
                    <Badge tone={isActiveSlice ? 'accent' : 'neutral'}>
                      {isActiveSlice ? 'Phase 1 slice' : 'Planned'}
                    </Badge>
                  </div>

                  <h2 className="text-base font-semibold text-ink">
                    {domain.title}
                  </h2>
                  <p className="text-sm text-ink-muted">
                    {domain.shortSummary}
                  </p>
                </div>

                <p className="font-mono text-xs text-ink-muted">
                  /explore/{domain.id}
                </p>
              </Card>
            </li>
          )
        })}
      </ul>
    </section>
  )
}