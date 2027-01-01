export type DomainStatus = 'active-slice' | 'planned'

export interface DomainSummary {
  readonly id: string
  readonly order: number
  readonly title: string
  readonly shortSummary: string
  readonly status: DomainStatus
}