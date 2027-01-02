import { Hono } from 'hono'
import { createHealthRoutes } from './routes/health'
import type { HealthServiceOptions } from './services/health'

export type ApiAppOptions = HealthServiceOptions

export function createApiApp(options: ApiAppOptions = {}): Hono {
  const app = new Hono()

  app.route('/api/v1/health', createHealthRoutes(options))

  return app
}