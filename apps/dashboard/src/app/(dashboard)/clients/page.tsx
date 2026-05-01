'use client'

import { useState } from 'react'
import { Search, Plus, User } from 'lucide-react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Spinner } from '@/components/ui/Spinner'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatDate, formatSAR, timeAgo } from '@/lib/utils'

interface Client {
  id:            string
  user:          { name: string; phone: string; email?: string }
  totalBookings: number
  totalSpent:    number
  lastVisitAt?:  string
  createdAt:     string
}

export default function ClientsPage() {
  const [search, setSearch] = useState('')
  const [page, setPage]     = useState(1)

  const { data, isLoading } = useQuery({
    queryKey: ['clients', search, page],
    queryFn: () => {
      const params = new URLSearchParams({ page: String(page), limit: '20' })
      if (search) params.set('search', search)
      return api.get<{ clients: Client[]; total: number; pages: number }>(`/clients?${params}`)
    },
    placeholderData: prev => prev,
  })

  return (
    <div className="space-y-5 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">العملاء</h2>
          <p className="text-sm text-neutral-400">{data?.total ?? 0} عميل</p>
        </div>
        <button className="btn-primary text-sm gap-2">
          <Plus size={16} /> إضافة عميل
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500" />
        <input
          type="text"
          placeholder="ابحث بالاسم أو الجوال..."
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1) }}
          className="input pr-9 text-sm"
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-16"><Spinner size={28} /></div>
        ) : !data?.clients?.length ? (
          <EmptyState icon="👤" title="لا يوجد عملاء" description="ابدأ بإضافة عملائك لمتابعة حجوزاتهم" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  {['العميل', 'رقم الجوال', 'الحجوزات', 'إجمالي الإنفاق', 'آخر زيارة', ''].map(h => (
                    <th key={h} className="text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {data.clients.map(c => (
                  <tr key={c.id} className="hover:bg-white/3 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-sm font-bold text-brand-400 shrink-0">
                          {c.user.name[0]}
                        </div>
                        <p className="text-sm font-medium text-white">{c.user.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-300 font-mono" dir="ltr">
                      {c.user.phone}
                    </td>
                    <td className="px-4 py-3 text-sm text-white font-semibold">
                      {c.totalBookings}
                    </td>
                    <td className="px-4 py-3 text-sm text-white">
                      {formatSAR(c.totalSpent)}
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-400">
                      {c.lastVisitAt ? timeAgo(c.lastVisitAt) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/clients/${c.id}`}
                        className="text-xs px-3 py-1.5 rounded-lg bg-dark-surface2 text-neutral-400 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
                      >
                        عرض
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {data && data.pages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-dark-border">
            <p className="text-xs text-neutral-500">صفحة {page} من {data.pages}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30">السابق</button>
              <button onClick={() => setPage(p => Math.min(data.pages, p + 1))} disabled={page === data.pages} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30">التالي</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
