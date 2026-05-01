import type { FastifyRequest, FastifyReply } from 'fastify'
import { prisma } from '../server'

// Resolves tenant from:
// 1. x-tenant-id header (staff app)
// 2. host subdomain (nudge.app booking site)
// 3. custom domain
export async function tenantMiddleware(
  req:   FastifyRequest,
  reply: FastifyReply,
) {
  // Skip for public routes
  const publicPaths = ['/health', '/docs', '/api/v1/auth', '/api/v1/webhooks']
  if (publicPaths.some((p) => req.url.startsWith(p))) return

  const tenantHeader = req.headers['x-tenant-id'] as string | undefined
  const host = req.headers['host'] || ''

  let tenantId: string | null = null

  if (tenantHeader) {
    tenantId = tenantHeader
  } else {
    // Try subdomain: mygym.nudge.app → slug = mygym
    const subdomain = host.split('.')[0]
    if (subdomain && subdomain !== 'api' && subdomain !== 'www') {
      const tenant = await prisma.tenant.findUnique({
        where:  { slug: subdomain },
        select: { id: true, status: true },
      })
      if (tenant?.status === 'ACTIVE') tenantId = tenant.id
    }

    // Try custom domain
    if (!tenantId) {
      const tenant = await prisma.tenant.findUnique({
        where:  { customDomain: host },
        select: { id: true, status: true },
      })
      if (tenant?.status === 'ACTIVE') tenantId = tenant.id
    }
  }

  if (!tenantId) {
    return reply.status(400).send({ error: 'لم يتم التعرف على المشروع' })
  }

  // Attach to request
  ;(req as any).tenantId = tenantId
}
