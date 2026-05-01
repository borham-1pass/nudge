'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import dynamic from 'next/dynamic'
const CountUp = dynamic(() => import('react-countup'), { ssr: false })
import { Star, Check, ArrowLeft, Zap } from 'lucide-react'
import Link from 'next/link'

// ── STATS ──────────────────────────────────────────────────────
export function StatsSection() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const stats = [
    { num: 10000, suffix: '+', label: 'عميل', sub: 'استفادوا من nudge' },
    { num: 91,    suffix: '%', label: 'من الفواتير', sub: 'تم دفعها عبر الموقع' },
    { num: 800000,suffix: '+', label: 'اشتراك', sub: 'حققها تجار nudge' },
    { num: 4.9,   suffix: '',  label: 'تقييم', sub: 'من أصحاب المشاريع', decimal: 1 },
  ]

  return (
    <section className="py-20 border-y border-dark-border bg-dark-surface1/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 1, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-1">
                {inView && (
                  <CountUp
                    end={s.num}
                    duration={2.2}
                    separator=","
                    suffix={s.suffix}
                    decimals={s.decimal || 0}
                  />
                )}
              </div>
              <p className="text-brand-400 font-bold text-lg">{s.label}</p>
              <p className="text-neutral-500 text-sm">{s.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── TESTIMONIALS ───────────────────────────────────────────────
export function TestimonialsSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const testimonials = [
    {
      name: 'فيصل العتيبي',
      role: 'صاحب نادي رياضي',
      emoji: '🧔‍♂️',
      text: 'خدمة العملاء مناحة 24/7. هذا ساعدني كثير، وتحديثاتهم المستمرة تحافظ على البرنامج محدث.',
      rating: 5,
      highlight: 'النادي الرياضي',
    },
    {
      name: 'نورة السهلي',
      role: 'مقدمة خدمات',
      emoji: '👩‍💼',
      text: 'nudge برنامج متكامل ساعدني من التخطيط والتنظيم للفواتير، الموقع الخاص، كل شي أحتاجه.',
      rating: 5,
      highlight: 'صالون تجميل',
    },
    {
      name: 'رغد المطيري',
      role: 'صاحبة عمل',
      emoji: '👩‍🦰',
      text: 'كنت أبحث عن برنامج لإدارة اشتراكاتي. nudge مثالي، يوفر الوقت والجهد، شكراً على هذا الابتكار.',
      rating: 5,
      highlight: 'أكاديمية رياضية',
    },
    {
      name: 'هاني القحطاني',
      role: 'مقدم خدمات',
      emoji: '👨‍🦱',
      text: 'أحب سهولة ووضوح النظام. كل شي مرتب وواضح ما يربكك.',
      rating: 5,
      highlight: 'خدمة تنظيف',
    },
    {
      name: 'عبدالله الشمري',
      role: 'صاحب عمل',
      emoji: '🧑‍💼',
      text: 'خيار ممتاز للشركات الناشئة. فريق الدعم رائج، سعر الاشتراك معقول، والخدمات جيدة جداً.',
      rating: 5,
      highlight: 'شركة ناشئة',
    },
    {
      name: 'ريما العسيري',
      role: 'مقدمة خدمات',
      emoji: '👩',
      text: 'بيانات الاشتراكات محفوظة في التطبيق. فما أحتاج أي رسائل أو أرقام أو تفاصيل لإتمام اشتراك.',
      rating: 5,
      highlight: 'مركز ليزر',
    },
  ]

  return (
    <section className="py-28" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">آراء عملائنا</span>
          <h2 className="section-title-lg">يقولون عن <span className="gradient-text">nudge</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 1, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="card-dark rounded-2xl p-6 hover:card-glow transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-3 border-t border-dark-border">
                <div className="w-10 h-10 rounded-full bg-brand-500/10 flex items-center justify-center text-xl">
                  {t.emoji}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-neutral-500 text-xs">{t.role} · {t.highlight}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── PRICING ───────────────────────────────────────────────────
export function PricingSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const plans = [
    {
      name: 'Starter',
      nameAr: 'البداية',
      price: 149,
      desc: 'للمشاريع الصغيرة والناشئة',
      features: ['موظف واحد', '50 حجز شهرياً', '100 رسالة واتساب', 'موقع حجز', 'تقارير أساسية', 'دعم عبر الإيميل'],
      cta: 'ابدأ مجاناً',
      featured: false,
    },
    {
      name: 'Growth',
      nameAr: 'النمو',
      price: 349,
      desc: 'الأكثر شيوعاً للمشاريع المتنامية',
      features: ['5 موظفين', 'حجوزات غير محدودة', 'واتساب أوتوماتيك كامل', 'جميع التقارير (12+)', 'مدفوعات اونلاين', 'اشتراكات العملاء', 'تطبيق موبايل'],
      cta: 'ابدأ مجاناً',
      featured: true,
    },
    {
      name: 'Pro',
      nameAr: 'المحترف',
      price: 699,
      desc: 'للمشاريع الكبيرة والنوادي',
      features: ['15 موظف', 'إدارة اشتراكات كاملة', 'BNPL تمارا وتابي', 'تطبيق كاشير متكامل', 'تقارير متقدمة', 'API Integration', 'دعم أولوية'],
      cta: 'ابدأ مجاناً',
      featured: false,
    },
    {
      name: 'Enterprise',
      nameAr: 'المؤسسات',
      price: null,
      desc: 'لسلاسل الفروع والشركات الكبيرة',
      features: ['موظفين غير محدود', 'متعدد الفروع', 'White-label كامل', 'API مفتوح', 'مدير نجاح مخصص', 'SLA مضمون', 'تدريب الفريق'],
      cta: 'تواصل معنا',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="py-28 relative" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-brand w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">الأسعار</span>
          <h2 className="section-title-lg mb-4">
            سعر <span className="gradient-text">واضح وشفاف</span>
          </h2>
          <p className="text-neutral-400 text-lg">جرّب مجاناً 14 يوم. بدون بطاقة. بدون التزام.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 1, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative rounded-2xl p-6 flex flex-col ${
                plan.featured
                  ? 'bg-gradient-brand border-2 border-brand-400 shadow-glow-brand'
                  : 'card-dark'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-accent-400 text-dark-bg text-xs font-black px-4 py-1 rounded-full">
                    الأكثر شيوعاً ⭐
                  </span>
                </div>
              )}

              <div className="mb-5">
                <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${plan.featured ? 'text-brand-200' : 'text-neutral-500'}`}>
                  {plan.name}
                </p>
                <p className={`text-sm mb-3 ${plan.featured ? 'text-brand-200' : 'text-neutral-400'}`}>{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  {plan.price ? (
                    <>
                      <span className={`text-4xl font-black ${plan.featured ? 'text-white' : 'text-white'}`}>
                        {plan.price}
                      </span>
                      <span className={`text-sm ${plan.featured ? 'text-brand-200' : 'text-neutral-400'}`}>ر.س / شهر</span>
                    </>
                  ) : (
                    <span className="text-2xl font-black text-white">تواصل معنا</span>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check size={14} className={plan.featured ? 'text-accent-400 flex-shrink-0' : 'text-brand-400 flex-shrink-0'} />
                    <span className={plan.featured ? 'text-white' : 'text-neutral-300'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                plan.featured
                  ? 'bg-white text-brand-700 hover:bg-brand-50 shadow-lg'
                  : 'btn-outline'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA ───────────────────────────────────────────────────────
export function CtaSection() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden text-center py-16 px-8"
          style={{
            background: 'linear-gradient(135deg, #312E81 0%, #1E1B4B 50%, #1C2035 100%)',
            border: '1px solid rgba(99,102,241,0.3)',
          }}
        >
          {/* BG orbs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="orb orb-brand w-64 h-64 -top-16 -right-16 opacity-50" />
            <div className="orb orb-accent w-48 h-48 -bottom-12 -left-12 opacity-30" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6">
              <Zap size={14} className="text-accent-400" />
              ابدأ اليوم — مجاناً 14 يوم
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              جاهز تطور مشروعك؟
            </h2>
            <p className="text-brand-200 text-lg mb-8 max-w-xl mx-auto">
              انضم لأكثر من 10,000 مشروع يستخدم nudge لإدارة حجوزاتهم واشتراكاتهم بدون قروشه.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/register" className="btn-accent text-base py-4 px-8 group">
                ابدأ مجاناً الآن
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link href="/demo" className="btn-ghost text-base py-4 px-8 border-white/20 text-white hover:bg-white/10">
                احجز عرض تجريبي
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── FOOTER ────────────────────────────────────────────────────
export function FooterComponent() {
  const links = {
    'nudge': [
      { label: 'عن nudge', href: '/about' },
      { label: 'الأسعار', href: '#pricing' },
      { label: 'المدونة', href: '/blog' },
      { label: 'الوظائف', href: '/careers' },
    ],
    'المجالات': [
      { label: 'برنامج إدارة الاشتراكات', href: '/use-case/memberships' },
      { label: 'برنامج إدارة الحجوزات', href: '/use-case/bookings' },
      { label: 'برنامج الصالونات', href: '/use-case/salon' },
      { label: 'برنامج إدارة النوادي', href: '/use-case/sports' },
      { label: 'برنامج إدارة الأكاديميات', href: '/use-case/academy' },
    ],
    'الدعم': [
      { label: 'الأسئلة الشائعة', href: '/faq' },
      { label: 'مركز المساعدة', href: '/help' },
      { label: 'تواصل معنا', href: '/contact' },
      { label: 'سياسة الخصوصية', href: '/privacy' },
      { label: 'شروط الاستخدام', href: '/terms' },
    ],
  }

  return (
    <footer className="border-t border-dark-border bg-dark-surface1/30 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-glow-brand">
                <span className="text-white font-black text-lg">N</span>
              </div>
              <span className="text-xl font-black text-white">nudge</span>
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed mb-4">
              برنامج الكاشير الأول للخدمات في السعودية والخليج. بدون عمولة.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', '📷', '▶'].map((s, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-dark-surface2 border border-dark-border text-neutral-400 hover:text-white hover:border-brand-500/40 transition-all text-sm">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-neutral-500 hover:text-white transition-colors duration-200">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            © 2026 nudge. جميع الحقوق محفوظة. المملكة العربية السعودية، الرياض.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-600">مسجل لدى</span>
            <div className="flex gap-2">
              {['CITC', 'ZATCA', 'SAMA'].map((b) => (
                <span key={b} className="text-xs px-2 py-1 rounded bg-dark-surface2 border border-dark-border text-neutral-500">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
