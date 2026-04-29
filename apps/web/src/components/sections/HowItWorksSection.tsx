'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    num: '01',
    icon: '⚡',
    title: 'سجّل وخصّص موقعك',
    desc: 'أنشئ حسابك وصمّم موقع الحجز الخاص بك — شعارك، ألوانك، خدماتك. جاهز خلال 3 دقائق.',
    color: '#6366F1',
  },
  {
    num: '02',
    icon: '🔗',
    title: 'شارك رابط الحجز',
    desc: 'أرسل الرابط لعملائك عبر واتساب أو انستقرام. يحجزون ويدفعون مباشرة من جوالهم.',
    color: '#A3E635',
  },
  {
    num: '03',
    icon: '🤖',
    title: 'الأوتوماتيك يشتغل',
    desc: 'nudge يرسل التأكيدات والتذكيرات والفواتير تلقائياً. أنت تركّز على تقديم الخدمة.',
    color: '#A78BFA',
  },
  {
    num: '04',
    icon: '📊',
    title: 'راقب أداء مشروعك',
    desc: 'تقارير لحظية تعرف فيها مبيعاتك، أفضل خدماتك، ومعدل عودة عملائك.',
    color: '#F59E0B',
  },
]

export default function HowItWorksSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="how-it-works" className="py-28 relative" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 right-0 opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">بسيط وسريع</span>
          <h2 className="section-title-lg mb-4">
            موقعك في <span className="gradient-text">3 دقائق</span>
          </h2>
          <p className="text-neutral-400 text-lg">لا تحتاج خبرة تقنية. كل شيء جاهز بخطوات بسيطة.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-0 w-full h-px"
                  style={{ background: `linear-gradient(to left, ${steps[i+1].color}40, ${step.color}40)` }}
                />
              )}

              <div className="card-dark rounded-2xl p-6 hover:card-glow transition-all duration-300 text-right relative z-10">
                {/* Number */}
                <div className="text-xs font-black mb-4 font-mono" style={{ color: step.color }}>
                  {step.num}
                </div>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}
                >
                  {step.icon}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
