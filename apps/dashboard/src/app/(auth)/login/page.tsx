'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react'
import { api, ApiError } from '@/lib/api'
import { saveSession } from '@/lib/auth'

type Step = 'phone' | 'otp'

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep]     = useState<Step>('phone')
  const [phone, setPhone]   = useState('')
  const [otp, setOtp]       = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const [countdown, setCountdown] = useState(0)

  // ── Step 1: Send OTP ──────────────────────────────────────────
  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    const digits = phone.replace(/\D/g, '')
    if (digits.length !== 9 || !digits.startsWith('5')) {
      setError('أدخل رقم جوال سعودي صحيح (يبدأ بـ 5)')
      return
    }

    setLoading(true)
    try {
      await api.post('/auth/otp/send', { phone: `+966${digits}` })
      setStep('otp')
      startCountdown()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'حدث خطأ، حاول مرة أخرى')
    } finally {
      setLoading(false)
    }
  }

  // ── Step 2: Verify OTP ────────────────────────────────────────
  async function handleVerifyOtp(code: string) {
    setError('')
    setLoading(true)
    try {
      const res = await api.post<{
        token: string
        tenantId: string
        user: { id: string; name: string; phone: string; role: string }
        tenant?: { name: string; nameAr: string; logo?: string; plan: string }
      }>('/auth/otp/verify', {
        phone: `+966${phone.replace(/\D/g, '')}`,
        code,
      })

      saveSession({
        token:    res.token,
        tenantId: res.tenantId,
        user:     res.user,
        business: res.tenant
          ? { name: res.tenant.name, nameAr: res.tenant.nameAr, logo: res.tenant.logo, plan: res.tenant.plan }
          : undefined,
      })

      router.push('/')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'رمز التحقق غير صحيح')
      setOtp(['', '', '', '', '', ''])
    } finally {
      setLoading(false)
    }
  }

  // ── OTP input handlers ────────────────────────────────────────
  function handleOtpChange(index: number, value: string) {
    if (!/^\d?$/.test(value)) return

    const next = [...otp]
    next[index] = value
    setOtp(next)

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus()
    }

    if (next.every(d => d !== '')) {
      handleVerifyOtp(next.join(''))
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus()
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent) {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      const digits = pasted.split('')
      setOtp(digits)
      handleVerifyOtp(pasted)
    }
  }

  function startCountdown() {
    setCountdown(60)
    const interval = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) { clearInterval(interval); return 0 }
        return c - 1
      })
    }, 1000)
  }

  return (
    <AnimatePresence mode="wait">
      {step === 'phone' ? (
        <motion.div
          key="phone"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="card p-8"
        >
          <h1 className="text-2xl font-bold text-white mb-1">أهلاً بك 👋</h1>
          <p className="text-neutral-400 text-sm mb-8">أدخل رقم جوالك للدخول إلى لوحة التحكم</p>

          <form onSubmit={handleSendOtp} className="space-y-5">
            <div>
              <label className="label">رقم الجوال</label>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 bg-dark-surface2 border border-dark-border rounded-xl px-3 py-2.5 text-sm font-medium text-white shrink-0">
                  🇸🇦 <span className="text-neutral-400">+966</span>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="5xxxxxxxx"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                  className="input flex-1 text-left tracking-widest"
                  dir="ltr"
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Phone size={18} />}
              {loading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
            </button>
          </form>
        </motion.div>
      ) : (
        <motion.div
          key="otp"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="card p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setStep('phone')} className="text-neutral-400 hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-400" />
                رمز التحقق
              </h1>
              <p className="text-sm text-neutral-400 mt-0.5">
                أُرسل إلى +966{phone}
              </p>
            </div>
          </div>

          <div className="flex gap-2 justify-center mb-6" dir="ltr">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleOtpChange(i, e.target.value)}
                onKeyDown={e => handleOtpKeyDown(i, e)}
                onPaste={handleOtpPaste}
                className={`w-12 h-14 text-center text-xl font-bold rounded-xl border bg-dark-surface2 text-white outline-none transition-all duration-200
                  ${digit ? 'border-brand-500 bg-brand-500/10' : 'border-dark-border'}
                  focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20`}
                disabled={loading}
              />
            ))}
          </div>

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-4 text-center">
              {error}
            </p>
          )}

          {loading && (
            <div className="flex justify-center mb-4">
              <Loader2 size={24} className="animate-spin text-brand-400" />
            </div>
          )}

          <p className="text-sm text-center text-neutral-500">
            {countdown > 0 ? (
              <>إعادة الإرسال بعد <span className="text-white font-bold">{countdown}</span> ثانية</>
            ) : (
              <button
                onClick={() => { handleSendOtp(new Event('') as any) }}
                className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
              >
                إعادة إرسال الرمز
              </button>
            )}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
