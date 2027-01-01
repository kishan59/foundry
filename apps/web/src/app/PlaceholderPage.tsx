import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'

export interface PlaceholderPageProps {
  title: string
  description: string
  phaseLabel: string
}

export function PlaceholderPage({
  title,
  description,
  phaseLabel,
}: PlaceholderPageProps) {
  return (
    <section className="space-y-4">
      <Card className="max-w-2xl space-y-3">
        <Badge tone="neutral" mono>
          {phaseLabel}
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          {title}
        </h1>
        <p className="text-sm text-ink-muted">{description}</p>
      </Card>
    </section>
  )
}