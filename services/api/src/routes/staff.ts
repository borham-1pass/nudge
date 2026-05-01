import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'

export default async function staffRoutes(app: FastifyInstance) {
  // TODO: implement staff CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'staff routes — coming soon', tenantId: req.tenantId }
  })
}
