'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView, useAnimation } from 'framer-motion'
import { Player } from '@lottiefiles/react-lottie-player'
import { ArrowLeft, Play, Star, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import CountUp from 'react-countup'
import { useInView as useInViewIO } from 'react-intersection-observer'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
})

const stats = [
  { num: 10000, suffix: '+', label: 'مشروع يستخدم nudge' },
  { num: 800000, suffix: '+', label: 'اشتراك تم إدارته' },
  { num: 91, suffix: '%', label: 'من الفواتير اونلاين' },
]

const badges = [
  '✓ موقع احترافي جاهز',
  '✓ واتساب أوتوماتيك',
  '✓ دفع بالبطاقة والمدى',
]

export default function HeroSection() {
  const [ref, inView] = useInViewIO({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="relative min-h-screen flex items-center mesh-bg overflow-hidden pt-20">

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-brand w-[600px] h-[600px] -top-40 -right-40 opacity-40" />
        <div className="orb orb-accent w-[400px] h-[400px] bottom-0 left-0 opacity-25" style={{ animationDelay: '2s' }} />
        <div className="orb orb-purple w-[300px] h-[300px] top-1/2 left-1/3 opacity-20" style={{ animationDelay: '1s' }} />
        {/* Grid overlay */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(46,52,80,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(46,52,80,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Content */}
          <div className="text-center lg:text-right">

            {/* Badge */}
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 mb-6">
              <span className="section-label">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
                برنامج الكاشير الأول للخدمات في السعودية
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.1)}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
            >
              أكثر بدون{' '}
              <span className="gradient-text">قروشه</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              {...fadeUp(0.2)}
              className="text-lg sm:text-xl text-neutral-400 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
            >
              برنامج nudge لإدارة الحجوزات والاشتراكات. يوفر لك موقع إلكتروني، مدفوعات اونلاين، واتساب أوتوماتيك، وتقارير أداء مشروعك.
            </motion.p>

            {/* Feature badges */}
            <motion.div {...fadeUp(0.3)} className="flex flex-wrap gap-2 justify-center lg:justify-end mb-8">
              {badges.map((b) => (
                <span key={b} className="text-xs font-medium text-accent-400 bg-accent-400/10 border border-accent-400/20 px-3 py-1.5 rounded-full">
                  {b}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-end"
            >
              <Link href="/register" className="btn-primary text-base py-3.5 px-7 group">
                ابدأ مجاناً
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform duration-200" />
              </Link>
              <button className="btn-ghost text-base py-3.5 px-7 group">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 border border-brand-500/40 flex items-center justify-center group-hover:bg-brand-500/30 transition-all">
                  <Play size={12} className="text-brand-400 mr-0.5" fill="currentColor" />
                </div>
                شاهد كيف يعمل
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div {...fadeUp(0.5)} className="flex items-center gap-4 mt-8 justify-center lg:justify-end">
              <div className="flex -space-x-2 space-x-reverse">
                {['🧔‍♂️', '👩‍💼', '👨‍🦱', '👩‍🦰', '🧑‍💻'].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-dark-surface2 border-2 border-dark-bg flex items-center justify-center text-base"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-sm font-bold text-white mr-1">4.9</span>
                </div>
                <p className="text-xs text-neutral-500">+10,000 مشروع بدون عمولة</p>
              </div>
            </motion.div>
          </div>

          {/* Right — Lottie / Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden border-animated">
              <div className="card-dark rounded-3xl p-1">
                {/* Dashboard preview mockup */}
                <DashboardMockup />
              </div>
            </div>

            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-6 top-12 glass rounded-2xl px-4 py-3 shadow-card-dark animate-float"
            >
              <p className="text-xs text-neutral-400 mb-1">إيرادات اليوم</p>
              <p className="text-xl font-black text-white">SAR 3,240</p>
              <p className="text-xs text-accent-400">↑ 34% عن أمس</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -right-4 bottom-20 glass rounded-2xl px-4 py-3 shadow-card-dark animate-float"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={14} className="text-accent-400" />
                <p className="text-xs text-neutral-400">حجز جديد</p>
              </div>
              <p className="text-sm font-bold text-white">محمد العتيبي</p>
              <p className="text-xs text-neutral-500">تدريب شخصي — 10:00 ص</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 -translate-x-1/2 -bottom-6 glass rounded-2xl px-5 py-3 shadow-card-dark animate-float"
              style={{ animationDelay: '0.7s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <span className="text-lg">💬</span>
                </div>
                <div>
                  <p className="text-xs text-neutral-400">واتساب أُرسل</p>
                  <p className="text-sm font-bold text-white">تذكير الحجز ✓</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          {...fadeUp(0.6)}
          ref={ref}
          className="mt-24 grid grid-cols-3 gap-6 pt-12 border-t border-dark-border"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">
                {inView && (
                  <CountUp
                    end={stat.num}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ── Dashboard mockup ──────────────────────────────
function DashboardMockup() {
  return (
    <div className="bg-dark-surface1 rounded-[22px] overflow-hidden" style={{ aspectRatio: '4/3' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-dark-border">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-brand flex items-center justify-center">
            <span className="text-white text-xs font-black">N</span>
          </div>
          <span className="text-sm font-bold text-white">nudge</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
          <span className="text-xs text-neutral-500">مباشر</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/60" />
          <div className="w-2 h-2 rounded-full bg-amber-500/60" />
          <div className="w-2 h-2 rounded-full bg-green-500/60" />
        </div>
      </div>

      <div className="p-4 space-y-3">
        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'الحجوزات اليوم', val: '24', color: 'text-brand-400', bg: 'bg-brand-500/10' },
            { label: 'الإيرادات', val: '3,240', color: 'text-accent-400', bg: 'bg-accent-400/10' },
            { label: 'الاشتراكات', val: '187', color: 'text-purple-400', bg: 'bg-purple-500/10' },
          ].map((c) => (
            <div key={c.label} className={`${c.bg} rounded-xl p-2.5`}>
              <p className={`text-base font-black ${c.color}`}>{c.val}</p>
              <p className="text-[10px] text-neutral-500 mt-0.5">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Chart bars */}
        <div className="bg-dark-surface2 rounded-xl p-3">
          <p className="text-[11px] text-neutral-500 mb-2">الإيرادات — آخر 7 أيام</p>
          <div className="flex items-end gap-1.5 h-14">
            {[35, 58, 45, 72, 60, 88, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`flex-1 rounded-md ${i === 6 ? 'bg-brand-500' : 'bg-brand-500/30'}`}
              />
            ))}
          </div>
        </div>

        {/* Booking list */}
        <div className="space-y-1.5">
          {[
            { name: 'محمد العتيبي', service: 'تدريب شخصي', time: '10:00', status: 'confirmed' },
            { name: 'سارة الغامدي', service: 'كيراتين', time: '11:30', status: 'pending' },
            { name: 'فهد الحربي', service: 'تدليك رياضي', time: '02:00', status: 'confirmed' },
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex items-center justify-between bg-dark-surface2 rounded-lg px-2.5 py-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center text-xs">
                  {b.name[0]}
                </div>
                <div>
                  <p className="text-[11px] font-medium text-white">{b.name}</p>
                  <p className="text-[9px] text-neutral-500">{b.service}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-neutral-400">{b.time}</span>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                  b.status === 'confirmed'
                    ? 'bg-accent-400/15 text-accent-400'
                    : 'bg-amber-500/15 text-amber-400'
                }`}>
                  {b.status === 'confirmed' ? 'مؤكد' : 'معلق'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
