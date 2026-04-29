import type { FastifyInstance } from 'fastify'

interface JwtPayload {
  userId:   string
  tenantId: string | null
  role:     string
}

export function createJwt(app: FastifyInstance, payload: JwtPayload): string {
  return app.jwt.sign(payload)
}
