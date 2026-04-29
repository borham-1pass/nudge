'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Player } from '@lottiefiles/react-lottie-player'
import { useInView } from 'react-intersection-observer'
import {
  Calendar, CreditCard, MessageCircle, BarChart3,
  Smartphone, Globe, Users, Zap
} from 'lucide-react'

const features = [
  {
    id: 'booking',
    icon: Calendar,
    color: 'brand',
    title: 'حجوزات منظمة بدون فوضى',
    titleShort: 'الحجوزات',
    desc: 'تجربة حجز متكاملة من الطلب الأول إلى التذكير والوصول. سير عمل جاهز لكل فريق مع تحكم كامل في الطاقة الاستيعابية وقوائم الانتظار.',
    lottie: '/animations/feat-booking.json',
    points: ['تقويم ذكي مع تعيين الموظفين', 'قوائم انتظار أوتوماتيكية', 'إلغاء وإعادة جدولة بضغطة', 'وقت تجهيز بين الجلسات'],
    mockupBg: 'from-brand-950 to-dark-surface1',
    accentColor: '#6366F1',
  },
  {
    id: 'payments',
    icon: CreditCard,
    color: 'green',
    title: 'دفع اونلاين بكل الطرق',
    titleShort: 'المدفوعات',
    desc: 'مدى، فيزا، آبل باي، STC Pay، تمارا وتابي. فواتير ضريبية تلقائية متوافقة مع زاتكا مع QR Code.',
    lottie: '/animations/feat-payment.json',
    points: ['مدى وآبل باي وSTC Pay', 'تقسيط بتمارا وتابي', 'فواتير ضريبية (VAT 15%)', 'استرداد وإشعارات دفع'],
    mockupBg: 'from-green-950 to-dark-surface1',
    accentColor: '#10B981',
  },
  {
    id: 'whatsapp',
    icon: MessageCircle,
    color: 'lime',
    title: 'ربط مع الواتساب أوتوماتيك',
    titleShort: 'واتساب',
    desc: 'أرسل للعميل تأكيد بالحجز، تذكير، وتقييم للخدمة تلقائياً. رسائل مخصصة لكل نوع من التفاعلات.',
    lottie: '/animations/hero-whatsapp.json',
    points: ['تأكيد الحجز فوراً', 'تذكير قبل 24 ساعة وساعة', 'طلب تقييم بعد الخدمة', 'تذكير تجديد الاشتراك'],
    mockupBg: 'from-lime-950 to-dark-surface1',
    accentColor: '#A3E635',
  },
  {
    id: 'analytics',
    icon: BarChart3,
    color: 'purple',
    title: 'تقارير تشرح أداء مشروعك',
    titleShort: 'التقارير',
    desc: 'اعرف مبيعاتك، مشتركاتك، وحتى أفضل موظف عندك. أكثر من 12 تقرير يشرح لك كل شيء.',
    lottie: '/animations/feat-analytics.json',
    points: ['إيرادات يومية وشهرية', 'معدل الاحتفاظ بالعملاء', 'أداء كل موظف', 'تصدير Excel و PDF'],
    mockupBg: 'from-purple-950 to-dark-surface1',
    accentColor: '#A78BFA',
  },
  {
    id: 'memberships',
    icon: Users,
    color: 'amber',
    title: 'إدارة الاشتراكات بسهولة',
    titleShort: 'الاشتراكات',
    desc: 'خطط مرنة، تجديد تلقائي، تجميد، وتتبع الحضور لكل مشترك. كل شيء في مكان واحد.',
    lottie: '/animations/feat-membership.json',
    points: ['خطط مخصصة لمشروعك', 'تجديد تلقائي مع إشعار', 'تجميد وإيقاف مؤقت', 'تتبع جلسات كل مشترك'],
    mockupBg: 'from-amber-950 to-dark-surface1',
    accentColor: '#F59E0B',
  },
  {
    id: 'app',
    icon: Smartphone,
    color: 'blue',
    title: 'تطبيق موظف متكامل',
    titleShort: 'التطبيق',
    desc: 'كاشير مشروعك في جوالك. حق موظفيك يديروا الحجوزات والمدفوعات من أي مكان.',
    lottie: '/animations/feat-app.json',
    points: ['iOS و Android', 'تسجيل دخول سريع', 'قبول المدفوعات النقدية', 'تقرير نهاية اليوم'],
    mockupBg: 'from-blue-950 to-dark-surface1',
    accentColor: '#3B82F6',
  },
]

const colorMap: Record<string, string> = {
  brand:  'text-brand-400 bg-brand-500/10 border-brand-500/20',
  green:  'text-green-400 bg-green-500/10 border-green-500/20',
  lime:   'text-accent-400 bg-accent-400/10 border-accent-400/20',
  purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  amber:  'text-amber-400 bg-amber-500/10 border-amber-500/20',
  blue:   'text-blue-400 bg-blue-500/10 border-blue-500/20',
}

export default function FeaturesSection() {
  const [active, setActive] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const current = features[active]

  return (
    <section id="features" className="py-28 relative" ref={ref}>
      {/* bg glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-brand w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">وش يقدم لك nudge؟</span>
          <h2 className="section-title-lg mb-4">
            كل أدوات مشروعك{' '}
            <span className="gradient-text">في مكان واحد</span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            من الحجز الأول حتى التقرير الأخير — nudge يغطي كل احتياجات مشروعك الخدمي
          </p>
        </motion.div>

        {/* Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <button
                key={f.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  active === i
                    ? `${colorMap[f.color]} shadow-lg`
                    : 'text-neutral-400 bg-transparent border-transparent hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={15} />
                {f.titleShort}
              </button>
            )
          })}
        </div>

        {/* Feature panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          >
            {/* Content */}
            <div className="space-y-6 text-right">
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl border ${colorMap[current.color]}`}>
                <current.icon size={24} />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white mb-3">{current.title}</h3>
                <p className="text-neutral-400 text-lg leading-relaxed">{current.desc}</p>
              </div>

              <ul className="space-y-3">
                {current.points.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-3 text-neutral-300"
                  >
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${current.accentColor}20`, color: current.accentColor }}>
                      ✓
                    </span>
                    {point}
                  </motion.li>
                ))}
              </ul>

              <button className="btn-primary mt-2">
                ابدأ مجاناً →
              </button>
            </div>

            {/* Lottie / Visual */}
            <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${current.mockupBg} border border-dark-border p-8 flex items-center justify-center min-h-[360px]`}>
              {/* Glow dot */}
              <div
                className="absolute top-6 left-6 w-3 h-3 rounded-full animate-glow-pulse"
                style={{ background: current.accentColor, boxShadow: `0 0 20px ${current.accentColor}` }}
              />

              {/* Try to load lottie, fallback to feature illustration */}
              <FeatureIllustration feature={current} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function FeatureIllustration({ feature }: { feature: typeof features[0] }) {
  if (feature.id === 'analytics') {
    return (
      <div className="w-full space-y-3">
        <p className="text-xs text-neutral-500 mb-4">الإيرادات الشهرية</p>
        {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'].map((m, i) => {
          const widths = [55, 72, 61, 88, 76, 95]
          return (
            <div key={m} className="flex items-center gap-3">
              <span className="text-xs text-neutral-500 w-12 text-right">{m}</span>
              <div className="flex-1 bg-dark-surface2 rounded-full h-6 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${widths[i]}%` }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full"
                  style={{ background: feature.accentColor }}
                />
              </div>
              <span className="text-xs font-bold text-white w-16">{(widths[i] * 340).toLocaleString()} ر</span>
            </div>
          )
        })}
      </div>
    )
  }

  if (feature.id === 'whatsapp') {
    const messages = [
      { text: 'تم تأكيد حجزك ✅\nتدريب شخصي — الجمعة 10:00 ص\nمع المدرب أحمد', time: '9:45 ص', out: false },
      { text: 'شكراً 🙏', time: '9:46 ص', out: true },
      { text: '⏰ تذكير: حجزك بعد ساعة\nنادي القوة — قاعة A', time: '9:00 ص', out: false },
    ]
    return (
      <div className="w-full max-w-xs mx-auto space-y-3">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-dark-border">
          <div className="w-8 h-8 rounded-full bg-accent-400/20 flex items-center justify-center">💬</div>
          <div>
            <p className="text-xs font-bold text-white">nudge Bot</p>
            <p className="text-[10px] text-accent-400">● متصل</p>
          </div>
        </div>
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3, duration: 0.4 }}
            className={`flex ${msg.out ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
              msg.out
                ? 'bg-dark-surface3 text-neutral-300'
                : 'text-dark-bg font-medium'
            }`}
            style={!msg.out ? { background: feature.accentColor } : {}}
            >
              <p className="whitespace-pre-line">{msg.text}</p>
              <p className={`text-[9px] mt-1 ${msg.out ? 'text-neutral-500' : 'text-dark-bg/60'}`}>{msg.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  // Generic placeholder with icon
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <div
        className="w-24 h-24 rounded-3xl flex items-center justify-center"
        style={{ background: `${feature.accentColor}15`, border: `1px solid ${feature.accentColor}30` }}
      >
        <feature.icon size={40} style={{ color: feature.accentColor }} />
      </div>
      <p className="text-neutral-400 text-sm">{feature.title}</p>
    </div>
  )
}
