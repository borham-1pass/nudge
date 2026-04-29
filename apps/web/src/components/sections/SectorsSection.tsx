'use client'
// SectorsSection.tsx
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const sectors = [
  { icon: '🏋️', label: 'نادي رياضي', gradient: 'from-brand-600/20 to-brand-800/10' },
  { icon: '💈', label: 'صالون', gradient: 'from-pink-600/20 to-pink-900/10' },
  { icon: '🧘', label: 'يوغا وبيلاتس', gradient: 'from-purple-600/20 to-purple-900/10' },
  { icon: '📸', label: 'تصوير', gradient: 'from-amber-600/20 to-amber-900/10' },
  { icon: '🏥', label: 'عيادة', gradient: 'from-green-600/20 to-green-900/10' },
  { icon: '🚗', label: 'غسيل سيارات', gradient: 'from-blue-600/20 to-blue-900/10' },
  { icon: '👶', label: 'حضانة أطفال', gradient: 'from-rose-600/20 to-rose-900/10' },
  { icon: '✂️', label: 'خياطة', gradient: 'from-teal-600/20 to-teal-900/10' },
  { icon: '🏢', label: 'مساحات عمل', gradient: 'from-indigo-600/20 to-indigo-900/10' },
  { icon: '💆', label: 'عناية شخصية', gradient: 'from-fuchsia-600/20 to-fuchsia-900/10' },
  { icon: '💼', label: 'استشارات', gradient: 'from-cyan-600/20 to-cyan-900/10' },
  { icon: '🐾', label: 'عناية حيوانات', gradient: 'from-orange-600/20 to-orange-900/10' },
]

export default function SectorsSection() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="py-20 border-t border-dark-border" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span className="section-label mb-4 inline-flex">برنامج الكاشير الأول للخدمات</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            اختر نوع مشروعك للبدء سريعاً
          </h2>
          <p className="text-neutral-400">nudge يخدم أكثر من 12 قطاع خدمي في السعودية والخليج</p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {sectors.map((s, i) => (
            <motion.button
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.04, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ y: -4, scale: 1.05 }}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-br ${s.gradient}
                border border-dark-border hover:border-brand-500/40
                transition-all duration-200 cursor-pointer group`}
            >
              <span className="text-3xl group-hover:scale-110 transition-transform duration-200">{s.icon}</span>
              <span className="text-xs font-medium text-neutral-300 text-center">{s.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
