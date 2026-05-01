import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { prisma } from '../server'
import { generateOtp, sendWhatsAppOtp, sendSmsOtp } from '../services/otp.service'
import { createJwt } from '../services/auth.service'

const sendOtpSchema = z.object({
  phone:   z.string().regex(/^\+9665\d{8}$/, 'رقم الجوال غير صحيح'),
  channel: z.enum(['whatsapp', 'sms']).default('whatsapp'),
})

const verifyOtpSchema = z.object({
  phone: z.string(),
  code:  z.string().length(6),
})

export default async function authRoutes(app: FastifyInstance) {

  // POST /api/v1/auth/otp/send
  app.post('/otp/send', {
    schema: {
      tags: ['auth'],
      description: 'إرسال رمز OTP عبر واتساب أو SMS',
      body: {
        type: 'object',
        required: ['phone'],
        properties: {
          phone:   { type: 'string', description: 'Saudi mobile e.g. +966501234567' },
          channel: { type: 'string', enum: ['whatsapp', 'sms'] },
        },
      },
    },
  }, async (req, reply) => {
    const body = sendOtpSchema.parse(req.body)

    // Check rate limit: 3 OTPs per 10 min per phone
    const rateLimitKey = `otp:rate:${body.phone}`
    const attempts     = await (req.server as any).redis.incr(rateLimitKey)
    if (attempts === 1) await (req.server as any).redis.expire(rateLimitKey, 600)
    if (attempts > 3) {
      return reply.status(429).send({ error: 'تم تجاوز حد الطلبات. حاول بعد 10 دقائق.' })
    }

    // Find or create user
    let user = await prisma.user.findUnique({ where: { phone: body.phone } })
    if (!user) {
      user = await prisma.user.create({
        data: { phone: body.phone, role: 'CLIENT' },
      })
    }

    // Generate OTP
    const code      = generateOtp()
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 min

    await prisma.otpSession.create({
      data: { userId: user.id, code, expiresAt },
    })

    // Send
    if (body.channel === 'whatsapp') {
      await sendWhatsAppOtp(body.phone, code)
    } else {
      await sendSmsOtp(body.phone, code)
    }

    return reply.send({ success: true, message: 'تم إرسال رمز التحقق' })
  })

  // POST /api/v1/auth/otp/verify
  app.post('/otp/verify', {
    schema: {
      tags: ['auth'],
      description: 'التحقق من رمز OTP وإرجاع JWT',
    },
  }, async (req, reply) => {
    const body = verifyOtpSchema.parse(req.body)

    const user = await prisma.user.findUnique({ where: { phone: body.phone } })
    if (!user) return reply.status(404).send({ error: 'المستخدم غير موجود' })

    const session = await prisma.otpSession.findFirst({
      where: {
        userId:    user.id,
        verified:  false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    })

    if (!session) return reply.status(400).send({ error: 'رمز التحقق منتهي الصلاحية' })

    if (session.attempts >= 5) {
      return reply.status(400).send({ error: 'تم تجاوز عدد المحاولات' })
    }

    if (session.code !== body.code) {
      await prisma.otpSession.update({
        where: { id: session.id },
        data:  { attempts: { increment: 1 } },
      })
      return reply.status(400).send({ error: 'رمز التحقق غير صحيح' })
    }

    // Mark verified
    await prisma.otpSession.update({
      where: { id: session.id },
      data:  { verified: true },
    })

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data:  { lastLoginAt: new Date() },
    })

    // Generate JWT
    const token = createJwt(app, {
      userId:   user.id,
      tenantId: user.tenantId,
      role:     user.role,
    })

    return reply.send({
      token,
      user: {
        id:       user.id,
        phone:    user.phone,
        name:     user.name,
        role:     user.role,
        tenantId: user.tenantId,
      },
    })
  })

  // GET /api/v1/auth/me
  app.get('/me', {
    preHandler: [(req: any) => req.jwtVerify()],
    schema:     { tags: ['auth'], description: 'بيانات المستخدم الحالي' },
  }, async (req: any, reply) => {
    const user = await prisma.user.findUnique({
      where:   { id: req.user.userId },
      include: { staff: true, client: true },
    })
    if (!user) return reply.status(404).send({ error: 'المستخدم غير موجود' })
    return reply.send({ user })
  })
}
