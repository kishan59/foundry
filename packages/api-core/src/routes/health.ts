import { Hono } from 'hono'
import { getHealthStatus } from '../services/health'
import type { HealthServiceOptions } from '../services/health'

export function createHealthRoutes(options: HealthServiceOptions = {}): Hono {
  const routes = new Hono()

  routes.get('/', (c) => {
    return c.json(getHealthStatus(options), 200)
  })

  return routes
}