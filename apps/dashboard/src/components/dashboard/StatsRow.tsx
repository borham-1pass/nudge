'use client'

import { Calendar, TrendingUp, Users, CreditCard } from 'lucide-react'
import { formatSAR } from '@/lib/utils'
import { Spinner } from '@/components/ui/Spinner'

interface Stat {
  label:   string
  value:   string | number
  sub?:    string
  icon:    React.ReactNode
  trend?:  { value: string; up: boolean }
  color:   string
}

interface StatsRowProps {
  bookingsToday:    number
  revenueToday:     number
  activeMemberships: number
  newClientsMonth:  number
  loading?:         boolean
}

export function StatsRow({
  bookingsToday, revenueToday, activeMemberships, newClientsMonth, loading,
}: StatsRowProps) {
  const stats: Stat[] = [
    {
      label: 'حجوزات اليوم',
      value: bookingsToday,
      icon:  <Calendar size={20} />,
      color: 'text-brand-400 bg-brand-500/10',
    },
    {
      label: 'إيرادات اليوم',
      value: formatSAR(revenueToday),
      icon:  <TrendingUp size={20} />,
      color: 'text-accent-400 bg-accent-500/10',
    },
    {
      label: 'اشتراكات نشطة',
      value: activeMemberships,
      icon:  <CreditCard size={20} />,
      color: 'text-purple-400 bg-purple-500/10',
    },
    {
      label: 'عملاء جدد هذا الشهر',
      value: newClientsMonth,
      icon:  <Users size={20} />,
      color: 'text-amber-400 bg-amber-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <div key={i} className="stat-card">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">{s.label}</p>
            <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.color}`}>
              {s.icon}
            </span>
          </div>
          {loading ? (
            <Spinner size={20} />
          ) : (
            <p className="text-2xl font-black text-white">{s.value}</p>
          )}
        </div>
      ))}
    </div>
  )
}
