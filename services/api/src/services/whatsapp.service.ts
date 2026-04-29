import axios from 'axios'
import { Queue } from 'bullmq'
import { redis } from '../server'
import { prisma } from '../server'

// BullMQ queue for scheduled messages
const waQueue = new Queue('whatsapp', { connection: redis })

const WA_TOKEN   = process.env.WHATSAPP_TOKEN
const WA_PHONE_ID = process.env.WHATSAPP_PHONE_ID

async function sendMessage(phone: string, body: string): Promise<void> {
  if (!WA_TOKEN || !WA_PHONE_ID) {
    console.log(`[WA-DEV] → ${phone}: ${body}`)
    return
  }
  await axios.post(
    `https://graph.facebook.com/v20.0/${WA_PHONE_ID}/messages`,
    {
      messaging_product: 'whatsapp',
      to:   phone,
      type: 'text',
      text: { body },
    },
    { headers: { Authorization: `Bearer ${WA_TOKEN}` } },
  )
}

export async function sendBookingConfirmation(booking: any): Promise<void> {
  const phone   = booking.client.user.phone
  const name    = booking.client.user.name || 'العميل'
  const service = booking.service.nameAr || booking.service.name
  const date    = new Intl.DateTimeFormat('ar-SA', {
    weekday: 'long', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
    timeZone: 'Asia/Riyadh',
  }).format(new Date(booking.startTime))

  const message = `✅ تم تأكيد حجزك يا ${name}\n\n` +
    `📋 الخدمة: ${service}\n` +
    `📅 الموعد: ${date}\n\n` +
    `شكراً لاختيارك nudge 💜`

  await sendMessage(phone, message)

  // Log to DB
  await prisma.whatsAppMessage.create({
    data: {
      tenantId: booking.tenantId,
      clientId: booking.clientId,
      type:     'BOOKING_CONFIRMATION',
      phone,
      body:     message,
      status:   'SENT',
      sentAt:   new Date(),
    },
  }).catch(console.error)
}

export async function scheduleReminders(booking: any): Promise<void> {
  const startTime = new Date(booking.startTime)

  // 24h reminder
  const delay24h = startTime.getTime() - Date.now() - 24 * 60 * 60 * 1000
  if (delay24h > 0) {
    await waQueue.add('reminder-24h', { bookingId: booking.id }, { delay: delay24h })
  }

  // 1h reminder
  const delay1h = startTime.getTime() - Date.now() - 60 * 60 * 1000
  if (delay1h > 0) {
    await waQueue.add('reminder-1h', { bookingId: booking.id }, { delay: delay1h })
  }
}
