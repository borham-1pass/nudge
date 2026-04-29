import type { FastifyRequest, FastifyReply, HookHandlerDoneFunction } from 'fastify'

export async function authMiddleware(
  req:   FastifyRequest,
  reply: FastifyReply,
) {
  try {
    await req.jwtVerify()
  } catch {
    return reply.status(401).send({ error: 'غير مصرح. يرجى تسجيل الدخول.' })
  }
}
