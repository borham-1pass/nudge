import { prisma } from '../server'
import { createHash } from 'crypto'

function encodeZatcaTlv(data: {
  sellerName: string
  vatNumber:  string
  timestamp:  string
  vatTotal:   string
  lineTotal:  string
}): string {
  const encodeField = (tag: number, value: string): Buffer => {
    const valueBuf = Buffer.from(value, 'utf8')
    return Buffer.concat([
      Buffer.from([tag]),
      Buffer.from([valueBuf.length]),
      valueBuf,
    ])
  }
  const tlv = Buffer.concat([
    encodeField(1, data.sellerName),
    encodeField(2, data.vatNumber),
    encodeField(3, data.timestamp),
    encodeField(4, data.vatTotal),
    encodeField(5, data.lineTotal),
  ])
  return tlv.toString('base64')
}

export async function generateInvoice(paymentId: string): Promise<void> {
  const payment = await prisma.payment.findUnique({
    where:   { id: paymentId },
    include: { tenant: true },
  })
  if (!payment) return

  // Invoice number
  const count = await prisma.invoice.count({
    where: { tenantId: payment.tenantId },
  })
  const invoiceNumber = `INV-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`

  // ZATCA QR
  const qrCode = encodeZatcaTlv({
    sellerName: payment.tenant.name,
    vatNumber:  payment.tenant.vatNumber || '000000000000000',
    timestamp:  new Date().toISOString(),
    vatTotal:   payment.vatAmount.toFixed(2),
    lineTotal:  payment.totalAmount.toFixed(2),
  })

  // Hash
  const zatcaHash = createHash('sha256')
    .update(`${invoiceNumber}${payment.totalAmount}${payment.vatAmount}`)
    .digest('hex')

  await prisma.invoice.create({
    data: {
      tenantId:      payment.tenantId,
      paymentId,
      invoiceNumber,
      issueDate:     new Date(),
      qrCode,
      zatcaHash,
    },
  })
}
