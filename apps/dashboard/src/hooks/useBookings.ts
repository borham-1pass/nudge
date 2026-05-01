'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'

export interface Booking {
  id:          string
  startTime:   string
  endTime:     string
  status:      string
  totalAmount: number
  source:      string
  client: {
    user: { name: string; phone: string }
  }
  service: {
    name:         string
    nameAr:       string
    durationMins: number
  }
  staff?: {
    user: { name: string }
  }
}

interface BookingsResponse {
  bookings: Booking[]
  total:    number
  page:     number
  pages:    number
}

interface BookingFilters {
  date?:    string
  status?:  string
  staffId?: string
  page?:    number
  limit?:   number
}

export function useBookings(filters: BookingFilters = {}) {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([k, v]) => v && params.set(k, String(v)))

  return useQuery({
    queryKey: ['bookings', filters],
    queryFn:  () => api.get<BookingsResponse>(`/bookings?${params}`),
  })
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status, reason }: { id: string; status: string; reason?: string }) =>
      api.patch(`/bookings/${id}/status`, { status, reason }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  })
}

export function useCreateBooking() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Record<string, unknown>) => api.post('/bookings', data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  })
}
