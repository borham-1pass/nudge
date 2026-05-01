'use client'

import { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { useBookings, useUpdateBookingStatus } from '@/hooks/useBookings'
import { formatTime, formatDate, formatSAR, BOOKING_STATUS_LABELS } from '@/lib/utils'
import Link from 'next/link'

const STATUS_OPTS = [
  { value: '', label: 'الكل' },
  { value: 'CONFIRMED',  label: 'مؤكد'    },
  { value: 'PENDING',    label: 'معلق'    },
  { value: 'CHECKED_IN', label: 'وصل'     },
  { value: 'COMPLETED',  label: 'مكتمل'   },
  { value: 'CANCELLED',  label: 'ملغي'    },
]

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'neutral'> = {
  CONFIRMED: 'success', PENDING: 'warning', CANCELLED: 'danger',
  CHECKED_IN: 'info', COMPLETED: 'neutral', NO_SHOW: 'danger',
}

export default function BookingsPage() {
  const [status, setStatus] = useState('')
  const [date,   setDate]   = useState('')
  const [page,   setPage]   = useState(1)

  const { data, isLoading } = useBookings({ status: status || undefined, date: date || undefined, page })
  const updateStatus = useUpdateBookingStatus()

  return (
    <div className="space-y-5 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">الحجوزات</h2>
          <p className="text-sm text-neutral-400">{data?.total ?? 0} حجز إجمالي</p>
        </div>
        <button className="btn-primary text-sm gap-2">
          <Plus size={16} /> حجز جديد
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        {/* Date */}
        <input
          type="date"
          value={date}
          onChange={e => { setDate(e.target.value); setPage(1) }}
          className="input w-auto text-sm py-2"
          dir="ltr"
        />

        {/* Status tabs */}
        <div className="flex gap-1 bg-dark-surface1 border border-dark-border rounded-xl p-1">
          {STATUS_OPTS.map(o => (
            <button
              key={o.value}
              onClick={() => { setStatus(o.value); setPage(1) }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                status === o.value
                  ? 'bg-brand-500 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-16"><Spinner size={28} /></div>
        ) : !data?.bookings?.length ? (
          <EmptyState icon="📅" title="لا توجد حجوزات" description="لم يتم العثور على أي حجوزات بهذه الفلاتر" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  {['الوقت', 'العميل', 'الخدمة', 'الموظف', 'الحالة', 'المبلغ', 'إجراءات'].map(h => (
                    <th key={h} className="text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {data.bookings.map(b => (
                  <tr key={b.id} className="hover:bg-white/3 transition-colors group">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="text-sm font-medium text-white">{formatTime(b.startTime)}</p>
                      <p className="text-xs text-neutral-500">{formatDate(b.startTime)}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-white">{b.client?.user?.name}</p>
                      <p className="text-xs text-neutral-500">{b.client?.user?.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-white">{b.service?.nameAr ?? b.service?.name}</p>
                      <p className="text-xs text-neutral-500">{b.service?.durationMins} دقيقة</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-300">
                      {b.staff?.user?.name ?? '—'}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusVariant[b.status] ?? 'neutral'}>
                        {BOOKING_STATUS_LABELS[b.status] ?? b.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-white">
                      {formatSAR(b.totalAmount)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {b.status === 'CONFIRMED' && (
                          <button
                            onClick={() => updateStatus.mutate({ id: b.id, status: 'CHECKED_IN' })}
                            className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                          >
                            وصل
                          </button>
                        )}
                        {b.status === 'CHECKED_IN' && (
                          <button
                            onClick={() => updateStatus.mutate({ id: b.id, status: 'COMPLETED' })}
                            className="text-xs px-2.5 py-1 rounded-lg bg-accent-500/10 text-accent-400 hover:bg-accent-500/20 transition-colors"
                          >
                            أكمل
                          </button>
                        )}
                        {['PENDING', 'CONFIRMED'].includes(b.status) && (
                          <button
                            onClick={() => updateStatus.mutate({ id: b.id, status: 'CANCELLED' })}
                            className="text-xs px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                          >
                            إلغاء
                          </button>
                        )}
                        <Link
                          href={`/bookings/${b.id}`}
                          className="text-xs px-2.5 py-1 rounded-lg bg-dark-surface2 text-neutral-400 hover:text-white transition-colors"
                        >
                          تفاصيل
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {data && data.pages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-dark-border">
            <p className="text-xs text-neutral-500">صفحة {page} من {data.pages}</p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
              >
                السابق
              </button>
              <button
                onClick={() => setPage(p => Math.min(data.pages, p + 1))}
                disabled={page === data.pages}
                className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
