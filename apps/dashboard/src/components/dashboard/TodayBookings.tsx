'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { Spinner } from '@/components/ui/Spinner'
import { formatTime, formatSAR, BOOKING_STATUS_LABELS } from '@/lib/utils'
import { useBookings } from '@/hooks/useBookings'

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'neutral'> = {
  CONFIRMED:  'success',
  PENDING:    'warning',
  CANCELLED:  'danger',
  CHECKED_IN: 'info',
  COMPLETED:  'neutral',
  NO_SHOW:    'danger',
}

export function TodayBookings() {
  const today = new Date().toISOString().split('T')[0]
  const { data, isLoading } = useBookings({ date: today, limit: 8 })

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-white">حجوزات اليوم</h3>
          <p className="text-sm text-neutral-500">
            {data?.total ?? 0} حجز
          </p>
        </div>
        <Link href="/bookings" className="btn-ghost text-xs px-3 py-1.5 gap-1">
          عرض الكل
          <ArrowLeft size={14} />
        </Link>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : !data?.bookings?.length ? (
        <EmptyState icon="📅" title="لا توجد حجوزات اليوم" />
      ) : (
        <div className="space-y-2">
          {data.bookings.map(b => (
            <Link
              key={b.id}
              href={`/bookings/${b.id}`}
              className="flex items-center gap-3 bg-dark-surface2 hover:bg-white/5 rounded-xl px-3 py-2.5 transition-colors group"
            >
              {/* Time */}
              <div className="w-14 shrink-0 text-right">
                <p className="text-xs font-bold text-white">{formatTime(b.startTime)}</p>
              </div>

              {/* Divider */}
              <div className="w-px h-8 bg-dark-border shrink-0" />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {b.client?.user?.name ?? 'عميل'}
                </p>
                <p className="text-xs text-neutral-500 truncate">
                  {b.service?.nameAr ?? b.service?.name}
                  {b.staff && ` • ${b.staff.user.name}`}
                </p>
              </div>

              {/* Status + amount */}
              <div className="flex flex-col items-end gap-1 shrink-0">
                <Badge variant={statusVariant[b.status] ?? 'neutral'}>
                  {BOOKING_STATUS_LABELS[b.status] ?? b.status}
                </Badge>
                <span className="text-xs text-neutral-400">
                  {formatSAR(b.totalAmount)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
