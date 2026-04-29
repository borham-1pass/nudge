import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { prisma } from '../server'
import { authMiddleware } from '../middleware/auth'
import { sendBookingConfirmation, scheduleReminders } from '../services/whatsapp.service'
import { generateInvoice } from '../services/invoice.service'

const createBookingSchema = z.object({
  clientId:   z.string().cuid(),
  serviceId:  z.string().cuid(),
  staffId:    z.string().cuid().optional(),
  scheduleId: z.string().cuid().optional(),
  startTime:  z.string().datetime(),
  membershipId: z.string().cuid().optional(),
  discountCode: z.string().optional(),
  notes:      z.string().optional(),
  source:     z.enum(['website', 'staff_app', 'walk_in']).default('website'),
})

export default async function bookingRoutes(app: FastifyInstance) {

  // GET /bookings — list with filters
  app.get('/', {
    preHandler: [authMiddleware],
    schema: {
      tags: ['bookings'],
      querystring: {
        type: 'object',
        properties: {
          date:     { type: 'string' },
          status:   { type: 'string' },
          staffId:  { type: 'string' },
          clientId: { type: 'string' },
          page:     { type: 'number', default: 1 },
          limit:    { type: 'number', default: 20 },
        },
      },
    },
  }, async (req: any, reply) => {
    const { date, status, staffId, clientId, page = 1, limit = 20 } = req.query
    const tenantId = req.tenantId

    const where: any = { tenantId }
    if (status)   where.status   = status
    if (staffId)  where.staffId  = staffId
    if (clientId) where.clientId = clientId
    if (date) {
      const d = new Date(date)
      const nextDay = new Date(d)
      nextDay.setDate(nextDay.getDate() + 1)
      where.startTime = { gte: d, lt: nextDay }
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          client:  { include: { user: { select: { name: true, phone: true } } } },
          service: { select: { name: true, nameAr: true, durationMins: true } },
          staff:   { include: { user: { select: { name: true } } } },
        },
        orderBy: { startTime: 'asc' },
        skip:    (page - 1) * limit,
        take:    limit,
      }),
      prisma.booking.count({ where }),
    ])

    return reply.send({ bookings, total, page, pages: Math.ceil(total / limit) })
  })

  // POST /bookings — create new booking
  app.post('/', {
    preHandler: [authMiddleware],
    schema: { tags: ['bookings'] },
  }, async (req: any, reply) => {
    const body     = createBookingSchema.parse(req.body)
    const tenantId = req.tenantId

    // Get service details
    const service = await prisma.service.findUnique({ where: { id: body.serviceId } })
    if (!service) return reply.status(404).send({ error: 'الخدمة غير موجودة' })

    // Calculate end time
    const startTime = new Date(body.startTime)
    const endTime   = new Date(startTime.getTime() + service.durationMins * 60 * 1000)

    // Check capacity
    const existing = await prisma.booking.count({
      where: {
        tenantId,
        serviceId:  body.serviceId,
        startTime:  { lt: endTime },
        endTime:    { gt: startTime },
        status:     { in: ['PENDING', 'CONFIRMED'] },
      },
    })
    if (existing >= service.capacity) {
      return reply.status(409).send({ error: 'الطاقة الاستيعابية ممتلئة' })
    }

    // Discount code
    let discountAmount = 0
    if (body.discountCode) {
      const discount = await prisma.discountCode.findUnique({
        where: { tenantId_code: { tenantId, code: body.discountCode } },
      })
      if (discount?.isActive) {
        discountAmount = discount.discountType === 'percentage'
          ? service.price * (discount.discountValue / 100)
          : discount.discountValue
      }
    }

    // VAT
    const subtotal   = service.price - discountAmount
    const vatAmount  = subtotal * 0.15
    const totalAmount = subtotal + vatAmount

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        tenantId,
        clientId:     body.clientId,
        serviceId:    body.serviceId,
        staffId:      body.staffId,
        scheduleId:   body.scheduleId,
        membershipId: body.membershipId,
        startTime,
        endTime,
        status:        'CONFIRMED',
        price:         service.price,
        discountAmount,
        vatAmount,
        totalAmount,
        clientNotes:   body.notes,
        source:        body.source,
      },
      include: {
        client:  { include: { user: true } },
        service: true,
        staff:   { include: { user: true } },
      },
    })

    // Update client stats
    await prisma.client.update({
      where: { id: body.clientId },
      data:  {
        totalBookings: { increment: 1 },
        totalSpent:    { increment: totalAmount },
        lastVisitAt:   startTime,
      },
    })

    // Async: send WhatsApp + schedule reminders
    sendBookingConfirmation(booking).catch(console.error)
    scheduleReminders(booking).catch(console.error)

    return reply.status(201).send({ booking })
  })

  // PATCH /bookings/:id/status — check-in, complete, cancel
  app.patch('/:id/status', {
    preHandler: [authMiddleware],
    schema: { tags: ['bookings'] },
  }, async (req: any, reply) => {
    const { id }     = req.params as { id: string }
    const { status } = req.body   as { status: string; reason?: string }

    const booking = await prisma.booking.findFirst({
      where: { id, tenantId: req.tenantId },
    })
    if (!booking) return reply.status(404).send({ error: 'الحجز غير موجود' })

    const update: any = { status }
    if (status === 'CHECKED_IN')  update.checkedInAt  = new Date()
    if (status === 'COMPLETED')   update.completedAt  = new Date()
    if (status === 'CANCELLED') {
      update.cancelledAt = new Date()
      update.cancelReason = (req.body as any).reason
    }

    const updated = await prisma.booking.update({ where: { id }, data: update })
    return reply.send({ booking: updated })
  })
}
