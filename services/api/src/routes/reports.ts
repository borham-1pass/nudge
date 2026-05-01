import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'

export default async function reportsRoutes(app: FastifyInstance) {
  // TODO: implement reports CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'reports routes — coming soon', tenantId: req.tenantId }
  })
}
