import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'
import { prisma } from '../server'

export default async function clientsRoutes(app: FastifyInstance) {
  // TODO: implement clients CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'clients routes — coming soon', tenantId: req.tenantId }
  })
}
