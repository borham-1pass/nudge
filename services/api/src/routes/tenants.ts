import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'

export default async function tenantsRoutes(app: FastifyInstance) {
  // TODO: implement tenants CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'tenants routes — coming soon', tenantId: req.tenantId }
  })
}
