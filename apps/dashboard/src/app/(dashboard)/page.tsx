'use client'

import { Plus, Calendar, Users } from 'lucide-react'
import Link from 'next/link'
import { StatsRow } from '@/components/dashboard/StatsRow'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { TodayBookings } from '@/components/dashboard/TodayBookings'
import { useAuth } from '@/hooks/useAuth'

export default function OverviewPage() {
  const { session } = useAuth(true)

  const businessName = session?.business?.nameAr ?? session?.business?.name ?? 'مشروعك'

  return (
    <div className="space-y-6 max-w-7xl">

      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            أهلاً، {session?.user?.name?.split(' ')[0] ?? 'مرحباً'} 👋
          </h2>
          <p className="text-sm text-neutral-400 mt-0.5">{businessName} — اليوم {new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/bookings" className="btn-ghost text-sm gap-2">
            <Calendar size={16} />
            <span className="hidden sm:inline">الحجوزات</span>
          </Link>
          <Link href="/clients" className="btn-primary text-sm gap-2">
            <Plus size={16} />
            <span className="hidden sm:inline">حجز جديد</span>
          </Link>
        </div>
      </div>

      {/* Stats row — placeholder data until reports API is built */}
      <StatsRow
        bookingsToday={12}
        revenueToday={3240}
        activeMemberships={187}
        newClientsMonth={34}
      />

      {/* Charts + today */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <TodayBookings />
        </div>
      </div>

      {/* Quick actions */}
      <div className="card p-5">
        <h3 className="text-sm font-bold text-neutral-400 mb-4 uppercase tracking-wider">إجراءات سريعة</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: '/bookings',    icon: '📅', label: 'حجز جديد'       },
            { href: '/clients',     icon: '👤', label: 'إضافة عميل'      },
            { href: '/services',    icon: '🛎️', label: 'إضافة خدمة'      },
            { href: '/memberships', icon: '🎫', label: 'إنشاء اشتراك'    },
          ].map(a => (
            <Link
              key={a.href}
              href={a.href}
              className="flex flex-col items-center gap-2 p-4 bg-dark-surface2 hover:bg-white/5 rounded-xl border border-dark-border hover:border-brand-500/30 transition-all group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{a.icon}</span>
              <span className="text-xs font-medium text-neutral-300 text-center">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
