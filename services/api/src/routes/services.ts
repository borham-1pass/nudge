import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'
import { prisma } from '../server'

export default async function servicesRoutes(app: FastifyInstance) {
  // TODO: implement services CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'services routes — coming soon', tenantId: req.tenantId }
  })
}
