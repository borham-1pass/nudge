'use client'

import { use } from 'react'
import Link from 'next/link'
import { ArrowRight, User, Clock, CheckCircle2, XCircle, Loader2 } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Badge } from '@/components/ui/Badge'
import { PageSpinner } from '@/components/ui/Spinner'
import { useUpdateBookingStatus } from '@/hooks/useBookings'
import { formatDatetime, formatSAR, BOOKING_STATUS_LABELS } from '@/lib/utils'

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'neutral'> = {
  CONFIRMED: 'success', PENDING: 'warning', CANCELLED: 'danger',
  CHECKED_IN: 'info', COMPLETED: 'neutral', NO_SHOW: 'danger',
}

export default function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data, isLoading } = useQuery({
    queryKey: ['booking', id],
    queryFn: () => api.get<{ booking: any }>(`/bookings/${id}`),
  })
  const updateStatus = useUpdateBookingStatus()

  if (isLoading) return <PageSpinner />

  const b = data?.booking
  if (!b) return <div className="text-neutral-400">لم يتم العثور على الحجز</div>

  return (
    <div className="max-w-2xl space-y-5">
      {/* Back */}
      <Link href="/bookings" className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors w-fit">
        <ArrowRight size={16} /> العودة للحجوزات
      </Link>

      {/* Header card */}
      <div className="card p-6">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">
              {b.service?.nameAr ?? b.service?.name}
            </h2>
            <p className="text-sm text-neutral-400">{formatDatetime(b.startTime)}</p>
          </div>
          <Badge variant={statusVariant[b.status] ?? 'neutral'} className="text-sm px-3 py-1">
            {BOOKING_STATUS_LABELS[b.status] ?? b.status}
          </Badge>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-dark-surface2 rounded-xl p-4">
            <p className="text-xs text-neutral-500 mb-1">العميل</p>
            <p className="text-sm font-semibold text-white">{b.client?.user?.name}</p>
            <p className="text-xs text-neutral-400">{b.client?.user?.phone}</p>
          </div>
          <div className="bg-dark-surface2 rounded-xl p-4">
            <p className="text-xs text-neutral-500 mb-1">الموظف</p>
            <p className="text-sm font-semibold text-white">{b.staff?.user?.name ?? 'غير محدد'}</p>
          </div>
          <div className="bg-dark-surface2 rounded-xl p-4">
            <p className="text-xs text-neutral-500 mb-1">المبلغ الإجمالي</p>
            <p className="text-lg font-black text-white">{formatSAR(b.totalAmount)}</p>
            <p className="text-xs text-neutral-400">شاملاً VAT %15</p>
          </div>
          <div className="bg-dark-surface2 rounded-xl p-4">
            <p className="text-xs text-neutral-500 mb-1">المصدر</p>
            <p className="text-sm font-semibold text-white capitalize">{b.source?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      {['PENDING', 'CONFIRMED', 'CHECKED_IN'].includes(b.status) && (
        <div className="card p-5">
          <h3 className="text-sm font-bold text-neutral-400 mb-3 uppercase tracking-wider">الإجراءات</h3>
          <div className="flex flex-wrap gap-2">
            {b.status === 'CONFIRMED' && (
              <button
                onClick={() => updateStatus.mutate({ id, status: 'CHECKED_IN' })}
                disabled={updateStatus.isPending}
                className="btn-ghost gap-2"
              >
                <CheckCircle2 size={16} className="text-blue-400" />
                تسجيل الوصول
              </button>
            )}
            {b.status === 'CHECKED_IN' && (
              <button
                onClick={() => updateStatus.mutate({ id, status: 'COMPLETED' })}
                disabled={updateStatus.isPending}
                className="btn-ghost gap-2"
              >
                <CheckCircle2 size={16} className="text-accent-400" />
                إتمام الحجز
              </button>
            )}
            {['PENDING', 'CONFIRMED'].includes(b.status) && (
              <button
                onClick={() => updateStatus.mutate({ id, status: 'CANCELLED' })}
                disabled={updateStatus.isPending}
                className="btn-danger gap-2"
              >
                {updateStatus.isPending
                  ? <Loader2 size={16} className="animate-spin" />
                  : <XCircle size={16} />}
                إلغاء الحجز
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
