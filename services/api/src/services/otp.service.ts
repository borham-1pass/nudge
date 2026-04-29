import axios from 'axios'

export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function sendWhatsAppOtp(phone: string, code: string): Promise<void> {
  const waToken  = process.env.WHATSAPP_TOKEN
  const phoneId  = process.env.WHATSAPP_PHONE_ID

  if (!waToken || !phoneId) {
    console.log(`[DEV] OTP for ${phone}: ${code}`)
    return
  }

  await axios.post(
    `https://graph.facebook.com/v20.0/${phoneId}/messages`,
    {
      messaging_product: 'whatsapp',
      to:   phone,
      type: 'template',
      template: {
        name:     'nudge_otp',
        language: { code: 'ar' },
        components: [{
          type:       'body',
          parameters: [{ type: 'text', text: code }],
        }],
      },
    },
    { headers: { Authorization: `Bearer ${waToken}`, 'Content-Type': 'application/json' } },
  )
}

export async function sendSmsOtp(phone: string, code: string): Promise<void> {
  // TODO: integrate SMS provider (Unifonic / Taqnyat)
  console.log(`[SMS] OTP for ${phone}: ${code}`)
}
