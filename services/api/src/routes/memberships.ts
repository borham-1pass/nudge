import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'
import { prisma } from '../server'

export default async function membershipsRoutes(app: FastifyInstance) {
  // TODO: implement memberships CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'memberships routes — coming soon', tenantId: req.tenantId }
  })
}
