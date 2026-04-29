import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'
import { prisma } from '../server'

export default async function paymentsRoutes(app: FastifyInstance) {
  // TODO: implement payments CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'payments routes — coming soon', tenantId: req.tenantId }
  })
}
