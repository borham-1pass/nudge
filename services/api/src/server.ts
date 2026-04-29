import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import jwt from '@fastify/jwt'
import swagger from '@fastify/swagger'
import swaggerUI from '@fastify/swagger-ui'
import { PrismaClient } from '@prisma/client'
import Redis from 'ioredis'

// Routes
import authRoutes from './routes/auth'
import bookingRoutes from './routes/bookings'
import clientRoutes from './routes/clients'
import membershipRoutes from './routes/memberships'
import paymentRoutes from './routes/payments'
import serviceRoutes from './routes/services'
import staffRoutes from './routes/staff'
import reportRoutes from './routes/reports'
import tenantRoutes from './routes/tenants'
import webhookRoutes from './routes/webhooks'

// Middleware
import { tenantMiddleware } from './middleware/tenant'
import { authMiddleware } from './middleware/auth'

// ────────────────────────────────────────────────────
const app = Fastify({
  logger: {
    level:     process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    transport: process.env.NODE_ENV !== 'production'
      ? { target: 'pino-pretty', options: { colorize: true, translateTime: 'HH:MM:ss' } }
      : undefined,
  },
})

// Prisma
export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
})

// Redis
export const redis = new Redis({
  host:      process.env.REDIS_HOST || 'localhost',
  port:      Number(process.env.REDIS_PORT) || 6379,
  password:  process.env.REDIS_PASSWORD,
  tls:       process.env.NODE_ENV === 'production' ? {} : undefined,
  lazyConnect: true,
})

async function buildServer() {

  // ── Plugins ──────────────────────────────────────────
  await app.register(helmet, {
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })

  await app.register(cors, {
    origin:      process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
    methods:     ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })

  await app.register(rateLimit, {
    max:       100,
    timeWindow:'1 minute',
    redis,
    keyGenerator: (req) => `${req.headers['x-tenant-id'] || 'global'}:${req.ip}`,
  })

  await app.register(jwt, {
    secret: process.env.JWT_SECRET || 'nudge-secret-change-in-production',
    sign:   { expiresIn: '7d' },
  })

  // ── Swagger ───────────────────────────────────────────
  if (process.env.NODE_ENV !== 'production') {
    await app.register(swagger, {
      openapi: {
        info: { title: 'Nudge API', description: 'Nudge Booking & Membership Platform API', version: '1.0.0' },
        tags: [
          { name: 'auth', description: 'Authentication' },
          { name: 'bookings', description: 'Booking management' },
          { name: 'clients', description: 'Client management' },
          { name: 'memberships', description: 'Membership management' },
          { name: 'payments', description: 'Payment processing' },
          { name: 'reports', description: 'Analytics & reports' },
        ],
      },
    })
    await app.register(swaggerUI, { routePrefix: '/docs' })
  }

  // ── Decorators ────────────────────────────────────────
  app.decorate('prisma', prisma)
  app.decorate('redis', redis)

  // ── Hooks ─────────────────────────────────────────────
  app.addHook('onRequest', tenantMiddleware)

  // ── Health ────────────────────────────────────────────
  app.get('/health', async () => ({
    status:    'ok',
    timestamp: new Date().toISOString(),
    version:   '1.0.0',
  }))

  // ── Routes ────────────────────────────────────────────
  const v1 = { prefix: '/api/v1' }
  await app.register(authRoutes,       { prefix: '/api/v1/auth' })
  await app.register(tenantRoutes,     { prefix: '/api/v1/tenants' })
  await app.register(bookingRoutes,    { prefix: '/api/v1/bookings' })
  await app.register(clientRoutes,     { prefix: '/api/v1/clients' })
  await app.register(membershipRoutes, { prefix: '/api/v1/memberships' })
  await app.register(paymentRoutes,    { prefix: '/api/v1/payments' })
  await app.register(serviceRoutes,    { prefix: '/api/v1/services' })
  await app.register(staffRoutes,      { prefix: '/api/v1/staff' })
  await app.register(reportRoutes,     { prefix: '/api/v1/reports' })
  await app.register(webhookRoutes,    { prefix: '/api/v1/webhooks' })

  return app
}

async function start() {
  try {
    await redis.connect()
    await prisma.$connect()
    app.log.info('✅ Database connected')
    app.log.info('✅ Redis connected')

    const server = await buildServer()
    const port   = Number(process.env.PORT) || 4000
    const host   = process.env.HOST || '0.0.0.0'

    await server.listen({ port, host })
    server.log.info(`🚀 Nudge API running at http://${host}:${port}`)
    server.log.info(`📖 Swagger docs at http://${host}:${port}/docs`)

  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

// Graceful shutdown
const shutdown = async (signal: string) => {
  app.log.info(`Received ${signal}, shutting down...`)
  await app.close()
  await prisma.$disconnect()
  redis.disconnect()
  process.exit(0)
}
process.on('SIGINT',  () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

start()
