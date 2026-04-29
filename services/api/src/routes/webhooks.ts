import type { FastifyInstance } from 'fastify'
import { authMiddleware } from '../middleware/auth'
import { prisma } from '../server'

export default async function webhooksRoutes(app: FastifyInstance) {
  // TODO: implement webhooks CRUD
  app.get('/', { preHandler: [authMiddleware] }, async (req: any) => {
    return { message: 'webhooks routes — coming soon', tenantId: req.tenantId }
  })
}
