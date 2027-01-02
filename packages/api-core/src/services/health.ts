export interface HealthStatus {
  readonly status: 'ok'
  readonly service: 'foundry-api'
  readonly version: string
  readonly timestamp: string
}

export interface HealthServiceOptions {
  readonly version?: string
  readonly now?: () => Date
}

/**
 * Returns non-sensitive service reachability metadata (Doc 03 §9.11).
 * Never include database hostnames, connection strings, secrets, or internal topology.
 */
export function getHealthStatus(
  options: HealthServiceOptions = {},
): HealthStatus {
  const version = options.version ?? '0.0.0'
  const now = options.now ?? (() => new Date())

  return {
    status: 'ok',
    service: 'foundry-api',
    version,
    timestamp: now().toISOString(),
  }
}